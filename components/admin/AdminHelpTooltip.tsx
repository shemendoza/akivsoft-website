
"use client";

import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { CircleHelp } from "lucide-react";

type AdminHelpTooltipProps = {
  text: string;
  label?: string;
};

type TooltipPosition = {
  top: number;
  left: number;
  arrowLeft: number;
  placement: "top" | "bottom";
};

export default function AdminHelpTooltip({
  text,
  label = "More information",
}: AdminHelpTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<TooltipPosition | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const tooltip = tooltipRef.current;

    if (!trigger || !tooltip) return;

    const triggerRect = trigger.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const margin = 12;
    const gap = 10;

    const tooltipWidth = Math.min(
      tooltipRect.width,
      viewportWidth - margin * 2
    );

    const tooltipHeight = tooltipRect.height;

    const centeredLeft =
      triggerRect.left + triggerRect.width / 2 - tooltipWidth / 2;

    const left = Math.max(
      margin,
      Math.min(centeredLeft, viewportWidth - tooltipWidth - margin)
    );

    const spaceAbove = triggerRect.top - margin;
    const spaceBelow = viewportHeight - triggerRect.bottom - margin;

    const placement =
      spaceAbove >= tooltipHeight + gap || spaceAbove >= spaceBelow
        ? "top"
        : "bottom";

    const top =
      placement === "top"
        ? Math.max(margin, triggerRect.top - tooltipHeight - gap)
        : Math.min(
            viewportHeight - tooltipHeight - margin,
            triggerRect.bottom + gap
          );

    const arrowLeft = Math.max(
      14,
      Math.min(
        triggerRect.left + triggerRect.width / 2 - left,
        tooltipWidth - 14
      )
    );

    setPosition({
      top,
      left,
      arrowLeft,
      placement,
    });
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) {
      setPosition(null);
      return;
    }

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isOpen, updatePosition]);

  return (
    <>
      <span
        className="relative inline-flex shrink-0 items-center"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <button
          ref={triggerRef}
          type="button"
          aria-label={label}
          aria-expanded={isOpen}
          title={label}
          onClick={() => setIsOpen((current) => !current)}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[#C5BFD0]/70 transition hover:bg-white/10 hover:text-[#F0CA77] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CA77]"
        >
          <CircleHelp size={15} />
        </button>
      </span>

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <span
            ref={tooltipRef}
            role="tooltip"
            style={{
              position: "fixed",
              top: position?.top ?? 0,
              left: position?.left ?? 0,
              width: "max-content",
              maxWidth: "min(256px, calc(100vw - 24px))",
              visibility: position ? "visible" : "hidden",
              zIndex: 99999,
            }}
            className="rounded-lg border border-white/15 bg-[#15162D] p-3 text-left text-xs font-normal leading-relaxed text-[#FFFDF8] shadow-xl"
          >
            {text}

            {position && (
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: position.arrowLeft,
                  transform: "translateX(-50%)",
                  ...(position.placement === "top"
                    ? {
                        top: "100%",
                        borderLeft: "7px solid transparent",
                        borderRight: "7px solid transparent",
                        borderTop: "7px solid #15162D",
                      }
                    : {
                        bottom: "100%",
                        borderLeft: "7px solid transparent",
                        borderRight: "7px solid transparent",
                        borderBottom: "7px solid #15162D",
                      }),
                }}
              />
            )}
          </span>,
          document.body
        )}
    </>
  );
}

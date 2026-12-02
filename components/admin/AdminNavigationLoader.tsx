
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function AdminNavigationLoader() {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(false);
  }, [pathname]);

  useEffect(() => {
    function handleNavigation(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;

      if (!(target instanceof Element)) return;

      const link = target.closest("a[href]");

      if (!(link instanceof HTMLAnchorElement)) return;

      if (
        link.target === "_blank" ||
        link.hasAttribute("download")
      ) {
        return;
      }

      const destination = new URL(link.href, window.location.href);

      if (destination.origin !== window.location.origin) return;

      if (!destination.pathname.startsWith("/akiv-base/admin")) return;

      if (
        destination.pathname === window.location.pathname &&
        destination.search === window.location.search
      ) {
        return;
      }

      setIsLoading(true);
    }

    document.addEventListener("click", handleNavigation, true);

    return () => {
      document.removeEventListener("click", handleNavigation, true);
    };
  }, []);

  if (!isLoading || !pathname.startsWith("/akiv-base/admin")) {
    return null;
  }

  return (
    <div
      role="status"
      aria-label="Loading admin page"
      aria-live="polite"
      className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center"
    >
      <span
        aria-hidden="true"
        className="h-12 w-12 animate-spin rounded-full border-[3px] border-[#F0CA77]/20 border-t-[#F0CA77] shadow-[0_0_18px_rgba(240,202,119,0.25)]"
      />
    </div>
  );
}

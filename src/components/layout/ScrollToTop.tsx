import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function ScrollToTop() {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    // If navigating to features with an anchor or module parameter, let the page/module-explorer handle scrolling
    if (
      pathname === "/features" &&
      (hash || search.includes("module=") || search.includes("mod="))
    ) {
      return;
    }

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const target = document.getElementById(id);
      if (target) {
        window.requestAnimationFrame(() => {
          const yOffset = -90;
          const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash, search]);

  return null;
}


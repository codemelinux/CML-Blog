"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    // Reset all fade-up elements so they animate in fresh on each navigation
    document.querySelectorAll(".fade-up:not(.visible-static)").forEach((el) => {
      el.classList.remove("visible");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll(".fade-up");
    elements.forEach((el) => observer.observe(el));

    // Nav scroll state. Theme-specific styling lives in globals.css.
    const nav = document.getElementById("site-nav");

    function applyNavState() {
      if (!nav) return;
      const scrolled = window.scrollY > 40;
      nav.classList.toggle("nav-scrolled", scrolled);
    }

    applyNavState();
    window.addEventListener("scroll", applyNavState, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", applyNavState);
    };
  }, [pathname]);

  return null;
}

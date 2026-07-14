document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header.nav");
  if (!header) return;

  const btn = document.createElement("button");
  btn.className = "mobile-menu-btn";
  btn.setAttribute("aria-label", "Toggle Mobile Menu");
  
  const svgHamburger = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg>`;
  const svgClose = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
  
  btn.innerHTML = svgHamburger;
  
  const links = document.getElementById("site-links");
  if (links) {
    header.insertBefore(btn, links);
  } else {
    header.appendChild(btn);
  }

  btn.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    // Swap icon and handle basic accessibility
    btn.innerHTML = isOpen ? svgClose : svgHamburger;
    
    // Prevent scrolling on the body when the full-screen menu is open
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  });
});

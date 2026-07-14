const fs = require('fs');
const css = `
/* --- Mobile Fixes --- */
.mobile-menu-btn {
  display: none;
  background: transparent;
  border: none;
  color: #fff;
  cursor: pointer;
  padding: 0.5rem;
  margin-left: auto;
}

@media (max-width: 900px) {
  .mobile-menu-btn {
    display: block;
  }
  
  header.nav {
    flex-wrap: wrap;
    align-items: flex-start;
  }
  
  header.nav .nav-actions {
    display: none; 
  }

  header.nav.menu-open {
    background: rgba(8, 11, 18, 0.98);
  }

  header.nav.menu-open .nav-actions {
    display: flex;
    flex-direction: column;
    width: 100%;
    order: 4;
    padding: 0 0 1rem 0;
    align-items: stretch;
  }
  
  header.nav.menu-open .nav-actions > div {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    width: 100%;
  }

  header.nav.menu-open .nav-actions .btn {
    width: 100%;
    text-align: center;
  }

  header.nav.menu-open nav.links {
    display: flex;
    flex-direction: column;
    width: 100%;
    order: 3;
    background: transparent;
    padding: 1rem 0;
    margin-top: 1rem;
    border-top: 1px solid rgba(255,255,255,0.1);
    animation: menuSlideDown 0.3s ease;
    align-items: flex-start;
    gap: 0;
  }
  
  header.nav.menu-open nav.links a {
    width: 100%;
    padding: 1rem 0;
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  
  @keyframes menuSlideDown {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .brand-logo-img {
    width: 160px !important;
  }
}

@media (max-width: 480px) {
  .auth-card { padding: 2rem 1.5rem; }
  .pro-card-content { padding: 1.5rem; }
  .hero-visual-card img { min-height: 220px; }
  .contact-wrap, .work-grid, .pricing-grid, .industry-grid, .team-grid { padding: 0 1rem; }
  section { padding: 4.5rem 1rem 0; }
}
`;
fs.appendFileSync('styles.css', css);

// Write mobile-menu.js
const js = `document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header.nav");
  if (!header) return;

  const btn = document.createElement("button");
  btn.className = "mobile-menu-btn";
  btn.innerHTML = \`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>\`;
  
  const links = document.getElementById("site-links");
  if (links) {
    header.insertBefore(btn, links);
  } else {
    header.appendChild(btn);
  }

  btn.addEventListener("click", () => {
    header.classList.toggle("menu-open");
  });
});
`;
fs.writeFileSync('mobile-menu.js', js);

// Inject script to files
const files = ['index.html', 'about.html', 'services.html', 'tech.html', 'careers.html', 'contact.html'];
for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  if (!content.includes('mobile-menu.js')) {
    content = content.replace('</body>', '  <script src="mobile-menu.js"></script>\n</body>');
    fs.writeFileSync(file, content);
  }
}
console.log("Done");

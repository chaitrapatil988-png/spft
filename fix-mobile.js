const fs = require('fs');

const css = `
/* --- Professional Mobile Fixes --- */
.mobile-menu-btn {
  display: none;
  background: transparent;
  border: none;
  color: #fff;
  cursor: pointer;
  padding: 0.5rem;
  margin-left: auto;
  z-index: 9999;
  position: relative;
}

@media (max-width: 1100px) {
  .mobile-menu-btn { display: block; }
  
  header.nav .nav-actions { display: none; }

  /* Full-Screen Overlay Mobile Menu */
  header.nav.menu-open nav.links {
    display: flex !important;
    flex-direction: column;
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    width: 100%; height: 100vh;
    background: rgba(5, 5, 8, 0.98);
    backdrop-filter: blur(15px);
    z-index: 9998;
    padding: 7rem 2rem 2rem;
    align-items: center;
    justify-content: flex-start;
    gap: 2rem;
    animation: fadeIn 0.3s ease forwards;
  }
  
  header.nav.menu-open nav.links a {
    font-size: 1.6rem;
    font-weight: 600;
    opacity: 0;
    transform: translateY(20px);
    animation: slideUpFade 0.4s ease forwards;
  }

  header.nav.menu-open nav.links a:nth-child(1) { animation-delay: 0.05s; }
  header.nav.menu-open nav.links a:nth-child(2) { animation-delay: 0.1s; }
  header.nav.menu-open nav.links a:nth-child(3) { animation-delay: 0.15s; }
  header.nav.menu-open nav.links a:nth-child(4) { animation-delay: 0.2s; }
  header.nav.menu-open nav.links a:nth-child(5) { animation-delay: 0.25s; }
  header.nav.menu-open nav.links a:nth-child(6) { animation-delay: 0.3s; }
  
  /* Show auth actions inside overlay */
  header.nav.menu-open .nav-actions {
    display: flex !important;
    flex-direction: column;
    width: 100%; max-width: 320px;
    margin-top: 2rem;
    position: fixed;
    z-index: 9999;
    bottom: 3rem; left: 50%;
    transform: translateX(-50%);
    animation: slideUpFade 0.4s ease forwards;
    animation-delay: 0.4s;
    opacity: 0;
  }
  
  header.nav.menu-open .nav-actions > div {
    display: flex; flex-direction: column !important; width: 100%; gap: 1rem !important;
  }
  
  header.nav.menu-open .nav-actions .btn { width: 100%; text-align: center; padding: 1.2rem; font-size: 1.1rem; }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes slideUpFade {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .brand-logo-img { width: 160px !important; }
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

// Fix index.html hero wrapper layout bug which cuts off the top of the hero on small screens
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace(
  '<div style="position: relative; width: 100%; min-height: 100vh; display: flex; align-items: center; overflow: hidden;">',
  '<div style="position: relative; width: 100%; min-height: 100vh; overflow: hidden;">'
);
fs.writeFileSync('index.html', html);
console.log('Fixed professional mobile view');

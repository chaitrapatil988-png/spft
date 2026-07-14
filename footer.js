// Footer content
const footerHTML = `
<!-- ═══════ NEWSLETTER SECTION ═══════ -->
<section class="pro-footer-newsletter">
  <div class="pro-footer-newsletter-container">
    <div class="pro-footer-newsletter-copy">
      <h3>Stay ahead of the curve</h3>
      <p>Industry insights, product updates, and engineering news delivered monthly.</p>
    </div>
    <form class="pro-footer-newsletter-form" onsubmit="event.preventDefault(); alert('Thank you for subscribing!'); window.location.reload();">
      <input type="email" placeholder="Work email address" required>
      <button type="submit">Subscribe</button>
    </form>
  </div>
</section>

<!-- ═══════ PROFESSIONAL FOOTER ═══════ -->
<footer class="pro-footer">

  <div class="pro-footer-main">
    <div>
      <div class="pro-footer-logo"><a href="index.html" class="logo-link"><div role="img" aria-label="Stackly Logo" class="brand-logo-img" style="height:52px !important;width:260px !important;display:block !important;"></div></a><span>Stackly</span></div>
      <p class="pro-footer-desc">Secure, scalable IT solutions and software engineering for enterprises that demand reliability.</p>
      <div class="pro-footer-social">
        <a href="404.html" class="social-icon" aria-label="YouTube"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg></a>
        <a href="404.html" class="social-icon" aria-label="Twitter"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg></a>
        <a href="404.html" class="social-icon" aria-label="Instagram"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
        <a href="404.html" class="social-icon" aria-label="Facebook"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
        <a href="404.html" class="social-icon" aria-label="Google"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg></a>
      </div>
    </div>

    <div class="pro-footer-col">
      <h4>Quick Links</h4>
      <a href="index.html">Home</a>
      <a href="about.html">About Us</a>
      <a href="services.html">Services</a>
      <a href="tech.html">Solutions</a>
      <a href="careers.html">Careers</a>
      <a href="contact.html">Contact</a>
    </div>

    <div class="pro-footer-col">
      <h4>Core Capabilities</h4>
      <a href="services.html#custom-software">Custom Software</a>
      <a href="services.html#cloud-devops">Cloud &amp; DevOps</a>
      <a href="services.html#cybersecurity">Cybersecurity</a>
      <a href="services.html#data-ai">Data Engineering &amp; AI</a>
      <a href="services.html#enterprise-architecture">Enterprise Architecture</a>
      <a href="services.html#managed-it">Managed IT Services</a>
    </div>

    <div class="pro-footer-col">
      <h4>Contact</h4>
      <p class="pro-footer-desc" style="margin-bottom:1rem;">MMR Complex, Chinna Thirupathi,<br>near Chinna Muniyappan Kovil,<br>Salem, Tamil Nadu 636008</p>
      <a href="mailto:salem@stackly.com">salem@stackly.com</a>
      <span style="color:rgba(255,255,255,0.35);font-size:0.88rem;display:block;">+91 427 400 5678</span>
    </div>
  </div>

  <div class="pro-footer-bottom">
    <span>&copy; 2026 Anchorpoint Systems Pvt. Ltd. All rights reserved.</span>
    <div class="pro-footer-bottom-links">
      <a href="404.html">Privacy Policy</a>
      <a href="404.html">Terms of Service</a>
      <a href="404.html">Cookie Settings</a>
    </div>
  </div>
</footer>
`;

// Load footer when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  const placeholder = document.getElementById('footer-placeholder');
  if (placeholder) {
    placeholder.innerHTML = footerHTML;
  }
});

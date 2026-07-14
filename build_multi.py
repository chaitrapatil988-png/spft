import codecs
import re

# Update main.js
with codecs.open('c:/Users/patil/Desktop/software/main.js', 'r', 'utf-8') as f:
    js = f.read()
# We don't need gotoPage anymore, but we can leave it or remove it.
# We'll just leave it.

with codecs.open('c:/Users/patil/Desktop/software/styles.css', 'r', 'utf-8') as f:
    css = f.read()
# Ensure page class is always visible since it's one page per file
css += "\n.page { display: block !important; opacity: 1 !important; transform: none !important; pointer-events: all !important; position: relative !important; top: auto !important; left: auto !important; padding-top: 80px; }\n"
css += "\n.hero { background: url('hero_bg.png') center/cover no-repeat; }\n"
css += "\n.about-img { width: 100%; border-radius: 12px; margin-top: 2rem; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }\n"
with codecs.open('c:/Users/patil/Desktop/software/styles.css', 'w', 'utf-8') as f:
    f.write(css)

def get_base_html(title, active_page, body_content):
    # active state logic
    nav = f'''<nav class="links" id="site-links">
        <a href="index.html" class="{'active' if active_page=='home' else ''}">Home</a>
        <a href="about.html" class="{'active' if active_page=='about' else ''}">About</a>
        <a href="services.html" class="{'active' if active_page=='services' else ''}">Services</a>
        <a href="tech.html" class="{'active' if active_page=='technologies' else ''}">Tech</a>
        <a href="contact.html" class="{'active' if active_page=='contact' else ''}">Contact</a>
    </nav>'''
    
    footer_nav = '''<a href="index.html">Home</a><a href="about.html">About</a><a href="services.html">Services</a><a href="tech.html">Tech</a><a href="contact.html">Contact</a>'''
    
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Anchorpoint | {title}</title>
  <link rel="stylesheet" href="styles.css">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
</head>
<body>
  <div id="bg-canvas"></div>
  <header class="nav">
    <div class="logo" onclick="window.location='index.html'"><span class="mark">AP</span>ANCHORPOINT</div>
    {nav}
    <div class="nav-actions">
      <div id="auth-chip" style="display:flex;gap:.8rem;">
        <button class="btn" onclick="window.location='contact.html'">Log in</button>
        <button class="btn primary" onclick="window.location='contact.html'">Get started</button>
      </div>
      <button class="btn icon-btn" id="mobile-menu-btn" onclick="document.getElementById('mobile-menu').style.display='flex'">&#9776;</button>
    </div>
  </header>
  <div id="mobile-menu" class="mobile-menu">
    <div class="mobile-header">
      <div class="logo"><span class="mark">AP</span>ANCHORPOINT</div>
      <button class="btn icon-btn" onclick="document.getElementById('mobile-menu').style.display='none'">&times;</button>
    </div>
    <div class="mobile-links">
      <a href="index.html">Home</a><a href="about.html">About</a><a href="services.html">Services</a><a href="tech.html">Tech</a><a href="contact.html">Contact</a>
    </div>
  </div>

  <div class="page">
    {body_content}
    <footer style="margin-top:4rem;">
      <span>&copy; 2026 Anchorpoint Systems Ltd.</span>
      <div class="footer-links">{footer_nav}</div>
      <span class="footer-right">Built for those who don't get to go down</span>
    </footer>
  </div>

  <script src="main.js"></script>
</body>
</html>'''

# 1. index.html (Home)
home_content = '''
<div class="hero">
  <h1>Enterprise-Grade<br><span class="glow">IT Solutions</span></h1>
  <p class="subtitle">We build, scale, and secure mission-critical software systems for global enterprises. 99.99% uptime guaranteed.</p>
  <div style="margin-top:2rem;display:flex;gap:1rem;justify-content:center;">
    <button class="btn primary" onclick="window.location='contact.html'">Start a project</button>
    <button class="btn" onclick="window.location='services.html'">View services</button>
  </div>
</div>
<section class="section">
  <div class="section-header"><h2>Why Choose Us</h2><p>Uncompromising engineering standards</p></div>
  <div class="grid cols-3">
    <div class="card"><h3>Zero-Downtime</h3><p>We engineer systems designed to never go down. Our deployments are seamless and invisible to end-users.</p></div>
    <div class="card"><h3>Dedicated Teams</h3><p>You get a dedicated pod of senior engineers who own your product end-to-end.</p></div>
    <div class="card"><h3>Bank-Grade Security</h3><p>SOC2 and ISO27001 compliant infrastructure built-in from day one.</p></div>
  </div>
</section>
<section class="section dark">
  <div class="section-header"><h2>Featured Projects</h2><p>Real-world ROI</p></div>
  <div class="grid cols-2">
    <div class="card">
      <img src="services_projects.png" alt="Cloud Infrastructure" class="about-img" style="margin-top:0;margin-bottom:1rem;">
      <h3>Global FinTech Core Migration</h3>
      <p>Migrated a legacy monolithic banking core to a distributed microservices architecture on AWS. Reduced latency by 60% and infrastructure costs by 40%.</p>
    </div>
    <div class="card">
      <img src="services_projects.png" alt="Cybersecurity" class="about-img" style="margin-top:0;margin-bottom:1rem;filter:hue-rotate(90deg);">
      <h3>Healthcare Data Lake</h3>
      <p>Engineered a HIPAA-compliant data lake processing 10TB+ of daily patient telemetry data using Snowflake and Kafka.</p>
    </div>
  </div>
</section>
'''

# 2. about.html
about_content = '''
<section class="section" style="padding-top:4rem;">
  <div class="section-header"><h2>About Anchorpoint</h2><p>Engineering excellence since 2018</p></div>
  <div class="card glass">
    <p>Anchorpoint Systems was founded on a simple premise: enterprise software doesn't have to be slow, bloated, or fragile. We are a collective of ex-FAANG engineers, security researchers, and systems architects dedicated to building resilient technology.</p>
    <img src="about_team.png" alt="Engineering Team" class="about-img">
  </div>
</section>
<section class="section dark">
  <div class="section-header"><h2>Our Philosophy</h2><p>How we build</p></div>
  <div class="grid cols-3">
    <div class="card"><h3>Security First</h3><p>Security isn't an afterthought. We implement shift-left security practices, automated vulnerability scanning, and strict zero-trust architectures.</p></div>
    <div class="card"><h3>Transparent Delivery</h3><p>No black boxes. You get full access to our Jira boards, source code, and daily Slack updates. We are an extension of your team.</p></div>
    <div class="card"><h3>Future-Proofing</h3><p>We don't chase fads. We use proven, scalable technologies that will still be supported and maintainable a decade from now.</p></div>
  </div>
</section>
<section class="section">
  <div class="section-header"><h2>Global Footprint</h2><p>Where we operate</p></div>
  <div class="grid cols-3">
    <div class="card" style="text-align:center;"><h3>London, UK</h3><p>Global Headquarters<br>Architecture & Strategy</p></div>
    <div class="card" style="text-align:center;"><h3>New York, USA</h3><p>Client Success<br>Enterprise Sales</p></div>
    <div class="card" style="text-align:center;"><h3>Singapore</h3><p>APAC Hub<br>24/7 Security Operations</p></div>
  </div>
</section>
'''

# 3. services.html
services_content = '''
<section class="section" style="padding-top:4rem;">
  <div class="section-header"><h2>Our Services</h2><p>End-to-end technical capabilities</p></div>
  <div class="grid cols-2">
    <div class="card glass">
      <h3>Custom Software Engineering</h3>
      <p>We build complex, high-throughput applications from the ground up.</p>
      <ul style="margin-top:1rem;color:var(--text-dim);line-height:1.8;">
        <li>&bull; Enterprise SaaS Platforms</li>
        <li>&bull; Internal Tooling & Portals</li>
        <li>&bull; Legacy System Modernization</li>
        <li>&bull; API Design & Integration</li>
      </ul>
    </div>
    <div class="card glass">
      <h3>Cloud & DevOps</h3>
      <p>Robust infrastructure that scales infinitely and heals itself.</p>
      <ul style="margin-top:1rem;color:var(--text-dim);line-height:1.8;">
        <li>&bull; Cloud Migrations (AWS/GCP/Azure)</li>
        <li>&bull; Kubernetes Architecture</li>
        <li>&bull; CI/CD Pipeline Automation</li>
        <li>&bull; 24/7 SRE & Monitoring</li>
      </ul>
    </div>
    <div class="card glass">
      <h3>Cybersecurity & Compliance</h3>
      <p>Protecting your most valuable data assets against advanced threats.</p>
      <ul style="margin-top:1rem;color:var(--text-dim);line-height:1.8;">
        <li>&bull; SOC2 & ISO27001 Readiness</li>
        <li>&bull; Penetration Testing</li>
        <li>&bull; Identity & Access Management (IAM)</li>
        <li>&bull; Infrastructure Auditing</li>
      </ul>
    </div>
    <div class="card glass">
      <h3>Data Engineering & AI</h3>
      <p>Unlocking actionable insights through predictive modeling and big data.</p>
      <ul style="margin-top:1rem;color:var(--text-dim);line-height:1.8;">
        <li>&bull; Data Lakehouse Implementation</li>
        <li>&bull; Real-time Streaming Pipelines</li>
        <li>&bull; Applied Machine Learning</li>
        <li>&bull; Business Intelligence Dashboards</li>
      </ul>
    </div>
  </div>
</section>
<section class="section dark">
  <div class="section-header"><h2>Delivery Methodology</h2><p>Our 4-step process to success</p></div>
  <div style="display:flex;flex-direction:column;gap:1rem;max-width:800px;margin:0 auto;">
    <div class="card" style="display:flex;align-items:center;gap:2rem;">
      <h2 style="color:var(--emerald);font-size:3rem;margin:0;">1</h2>
      <div><h3>Discovery & Audit</h3><p>We dive deep into your codebase, infrastructure, and business requirements to identify bottlenecks and architectural risks.</p></div>
    </div>
    <div class="card" style="display:flex;align-items:center;gap:2rem;">
      <h2 style="color:var(--emerald);font-size:3rem;margin:0;">2</h2>
      <div><h3>Architecture Design</h3><p>We produce a comprehensive technical specification, complete with threat models, database schemas, and cloud topology diagrams.</p></div>
    </div>
    <div class="card" style="display:flex;align-items:center;gap:2rem;">
      <h2 style="color:var(--emerald);font-size:3rem;margin:0;">3</h2>
      <div><h3>Iterative Build</h3><p>We execute in 2-week agile sprints, providing you with staging access and continuous deployments so you see progress daily.</p></div>
    </div>
    <div class="card" style="display:flex;align-items:center;gap:2rem;">
      <h2 style="color:var(--emerald);font-size:3rem;margin:0;">4</h2>
      <div><h3>Managed Support</h3><p>Post-launch, our SRE team takes over, providing 24/7 monitoring, patch management, and SLA-backed incident response.</p></div>
    </div>
  </div>
</section>
'''

# 4. tech.html
tech_content = '''
<section class="section" style="padding-top:4rem;">
  <div class="section-header"><h2>Technology Stack</h2><p>Modern, battle-tested tools</p></div>
  <p style="text-align:center;max-width:800px;margin:0 auto 3rem auto;color:var(--text-dim);">We are tech-agnostic but highly opinionated. We select the right tool for the job based on performance, ecosystem maturity, and security.</p>
  
  <div class="grid cols-2">
    <div class="card">
      <h3 style="color:var(--emerald);border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:.5rem;">Frontend & Mobile</h3>
      <div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem;">
        <span class="badge">React</span><span class="badge">Next.js</span><span class="badge">Vue.js</span>
        <span class="badge">TypeScript</span><span class="badge">React Native</span><span class="badge">Swift</span>
        <span class="badge">WebGL / Three.js</span><span class="badge">TailwindCSS</span>
      </div>
    </div>
    <div class="card">
      <h3 style="color:var(--emerald);border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:.5rem;">Backend & APIs</h3>
      <div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem;">
        <span class="badge">Node.js</span><span class="badge">Python</span><span class="badge">Go</span>
        <span class="badge">Java / Spring Boot</span><span class="badge">GraphQL</span><span class="badge">gRPC</span>
        <span class="badge">FastAPI</span><span class="badge">NestJS</span>
      </div>
    </div>
    <div class="card">
      <h3 style="color:var(--emerald);border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:.5rem;">Infrastructure & DevOps</h3>
      <div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem;">
        <span class="badge">AWS</span><span class="badge">GCP</span><span class="badge">Azure</span>
        <span class="badge">Kubernetes</span><span class="badge">Docker</span><span class="badge">Terraform</span>
        <span class="badge">GitHub Actions</span><span class="badge">Datadog</span>
      </div>
    </div>
    <div class="card">
      <h3 style="color:var(--emerald);border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:.5rem;">Data & Analytics</h3>
      <div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem;">
        <span class="badge">PostgreSQL</span><span class="badge">MongoDB</span><span class="badge">Redis</span>
        <span class="badge">Kafka</span><span class="badge">Snowflake</span><span class="badge">Elasticsearch</span>
        <span class="badge">PyTorch</span><span class="badge">dbt</span>
      </div>
    </div>
  </div>
</section>
'''

# 5. contact.html
contact_content = '''
<section class="section" style="padding-top:4rem;">
  <div class="section-header"><h2>Get in Touch</h2><p>Let's discuss your next project</p></div>
  <div class="grid cols-2">
    <div class="card glass">
      <h3>Contact Us</h3>
      <div style="margin-top:1.5rem;display:flex;flex-direction:column;gap:1rem;">
        <input type="text" placeholder="Full Name" style="width:100%;padding:.8rem;border-radius:4px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;">
        <input type="email" placeholder="Work Email" style="width:100%;padding:.8rem;border-radius:4px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;">
        <select style="width:100%;padding:.8rem;border-radius:4px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;">
          <option value="" disabled selected>Select Inquiry Type</option>
          <option value="sales">New Project / Sales</option>
          <option value="support">Technical Support</option>
          <option value="careers">Careers</option>
        </select>
        <textarea placeholder="How can we help you?" rows="4" style="width:100%;padding:.8rem;border-radius:4px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;"></textarea>
        <button class="btn primary block">Send Message</button>
      </div>
    </div>
    
    <div style="display:flex;flex-direction:column;gap:1rem;">
      <div class="card">
        <h3 style="color:var(--emerald);">Enterprise Sales</h3>
        <p style="margin-top:.5rem;color:var(--text-dim);">sales@anchorpoint.systems<br>+44 20 7946 0958</p>
      </div>
      <div class="card">
        <h3 style="color:var(--emerald);">24/7 Technical Support</h3>
        <p style="margin-top:.5rem;color:var(--text-dim);">SLA clients only. Use your dedicated emergency hotline or Slack channel.</p>
      </div>
      <div class="card">
        <h3 style="color:var(--emerald);">Global Offices</h3>
        <p style="margin-top:.5rem;color:var(--text-dim);">
          <strong>London (HQ)</strong><br>100 Bishopsgate, EC2N 4AG<br><br>
          <strong>New York</strong><br>One World Trade Center, NY 10007<br><br>
          <strong>Singapore</strong><br>Marina Bay Financial Centre, Tower 3
        </p>
      </div>
    </div>
  </div>
</section>
'''

pages = {
    'index.html': ('Home', 'home', home_content),
    'about.html': ('About Us', 'about', about_content),
    'services.html': ('Services', 'services', services_content),
    'tech.html': ('Technologies', 'technologies', tech_content),
    'contact.html': ('Contact', 'contact', contact_content)
}

for filename, (title, active, content) in pages.items():
    with codecs.open(f'c:/Users/patil/Desktop/software/{filename}', 'w', 'utf-8') as f:
        f.write(get_base_html(title, active, content))

print("Successfully generated all 5 separate files with images and content!")

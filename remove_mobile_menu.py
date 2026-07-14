import codecs
import glob

bad_mobile_menu = '''  <div id="mobile-menu" class="mobile-menu">
    <div class="mobile-header">
      <div class="logo"><span class="mark">AP</span>ANCHORPOINT</div>
      <button class="btn icon-btn" onclick="document.getElementById('mobile-menu').style.display='none'">&times;</button>
    </div>
    <div class="mobile-links">
      <a href="index.html">Home</a><a href="about.html">About</a><a href="services.html">Services</a><a href="tech.html">Tech</a><a href="contact.html">Contact</a>
    </div>
  </div>'''

html_files = glob.glob('c:/Users/patil/Desktop/software/*.html')

for file in html_files:
    with codecs.open(file, 'r', 'utf-8') as f:
        content = f.read()
    
    if bad_mobile_menu in content:
        content = content.replace(bad_mobile_menu, '')
        with codecs.open(file, 'w', 'utf-8') as f:
            f.write(content)
        print(f"Removed from {file}")

import codecs
import re

with codecs.open('C:/Users/patil/.gemini/antigravity-ide/brain/48135ed2-6e48-4f07-bb18-2ceecb4b8abf/scratch/write_site_v2.py', 'r', 'utf-8') as f:
    html = f.read()

# Extract the big HTML string from the python script
match = re.search(r'HTML\s*=\s*\"\"\"(.*?)\"\"\"', html, re.DOTALL)
if match:
    html_content = match.group(1)
    pages = re.findall(r'<div class=\"page.*?\".*?id=\"page-(.*?)\">(.*?)</div>\s*<!-- \={56} PAGE', html_content, re.DOTALL)
    for page_id, content in pages:
        print(f'PAGE: {page_id}')
        print(f'Length: {len(content)} characters')
        headings = re.findall(r'<h[1-3][^>]*>(.*?)</h[1-3]>', content)
        print(f'Headings: {headings}')
        print('---')

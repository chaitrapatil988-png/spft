import base64

with open('stackly_logo.webp', 'rb') as f:
    b64 = base64.b64encode(f.read()).decode('utf-8')

with open('styles.css', 'r', encoding='utf-8') as f:
    css = f.read()

css = css.replace("url('stackly_logo.webp')", f"url('data:image/webp;base64,{b64}')")

with open('styles.css', 'w', encoding='utf-8') as f:
    f.write(css)

print("CSS updated with base64 logo.")

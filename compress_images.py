import os
from PIL import Image
import glob
import subprocess
import sys

def install(package):
    subprocess.check_call([sys.executable, "-m", "pip", "install", package])

try:
    from PIL import Image
except ImportError:
    print("Installing Pillow...")
    install("Pillow")
    from PIL import Image

def compress_image(file_path):
    # Skip non-images
    if not file_path.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
        return
    
    # Calculate output path
    directory = os.path.dirname(file_path)
    filename = os.path.basename(file_path)
    name, ext = os.path.splitext(filename)
    output_path = os.path.join(directory, name + '.webp')
    
    # We load the image
    try:
        img = Image.open(file_path)
        # Convert to RGB if necessary
        if img.mode in ("RGBA", "P"):
            if ext.lower() in ('.jpg', '.jpeg'):
                 img = img.convert("RGB")
                 
        # Target size is 100KB (100 * 1024 bytes)
        target_size = 100 * 1024
        
        quality = 85
        
        # Save as webp
        img.save(output_path, 'webp', quality=quality)
        
        # If it's still too large, compress more
        while os.path.getsize(output_path) > target_size and quality > 10:
            quality -= 5
            img.save(output_path, 'webp', quality=quality)
            
        # If still too large, we must resize the image
        while os.path.getsize(output_path) > target_size and max(img.size) > 500:
            width, height = img.size
            img = img.resize((int(width * 0.9), int(height * 0.9)), Image.Resampling.LANCZOS)
            img.save(output_path, 'webp', quality=quality)
            
        # Delete original if it was not webp
        if file_path != output_path:
            os.remove(file_path)
            print(f"Converted {filename} to {name}.webp and compressed to {os.path.getsize(output_path)/1024:.2f} KB")
        else:
            print(f"Compressed {filename} to {os.path.getsize(output_path)/1024:.2f} KB")
            
    except Exception as e:
        print(f"Error processing {file_path}: {e}")

# Process all images in the directory
image_files = []
for ext in ('*.png', '*.jpg', '*.jpeg', '*.webp'):
    image_files.extend(glob.glob(f"**/{ext}", recursive=True))

for file in image_files:
    compress_image(file)

print("Image processing complete.")

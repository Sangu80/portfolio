#!/usr/bin/env python3
"""
Custom Portfolio Project Thumbnail Generator
Creates modern, professional thumbnails for each project.
"""

from PIL import Image, ImageDraw, ImageFont
import os

# Image dimensions
WIDTH, HEIGHT = 800, 600

# Colors (RGB tuples)
WHITE = (255, 255, 255)
DARK_GRAY = (75, 85, 99)

# Try to load fonts (fallback to default if not available)
try:
    title_font = ImageFont.truetype("Arial", 42)
    subtitle_font = ImageFont.truetype("Arial", 22)
except:
    title_font = ImageFont.load_default()
    subtitle_font = ImageFont.load_default()

# Project data with simpler design focus
projects = [
    {
        "filename": "finsight1.png",
        "title": "FinSight",
        "subtitle": "Credit Risk Modeling",
        "gradient": ((245, 245, 245), (255, 255, 255)),  # Light gray to white
        "accent": (59, 130, 246),  # Blue
        "category": "Data Science"
    },
    {
        "filename": "datacopilot1.png", 
        "title": "AI Data Copilot",
        "subtitle": "Natural Language Analytics",
        "gradient": ((245, 245, 245), (255, 255, 255)),  # Light gray to white
        "accent": (139, 69, 19),  # Brown
        "category": "AI/ML"
    },
    {
        "filename": "nutrion1.png",
        "title": "Nutrion App", 
        "subtitle": "AI Food Recommendations",
        "gradient": ((245, 245, 245), (255, 255, 255)),  # Light gray to white
        "accent": (34, 197, 94),  # Green
        "category": "Health Tech"
    },
    {
        "filename": "deepfake1.png",
        "title": "DeepFake Detection",
        "subtitle": "Video Forensics Tool", 
        "gradient": ((245, 245, 245), (255, 255, 255)),  # Light gray to white
        "accent": (239, 68, 68),  # Red
        "category": "Computer Vision"
    },
    {
        "filename": "disaster1.png",
        "title": "Disaster Relief",
        "subtitle": "Geo-Spatial Emergency System",
        "gradient": ((245, 245, 245), (255, 255, 255)),  # Light gray to white
        "accent": (245, 158, 11),  # Orange
        "category": "Emergency Response"
    },
    {
        "filename": "aws1.png",
        "title": "AWS Automation",
        "subtitle": "Cloud Infrastructure",
        "gradient": ((245, 245, 245), (255, 255, 255)),  # Light gray to white
        "accent": (168, 85, 247),  # Purple
        "category": "Cloud Computing"
    }
]

def create_thumbnail(project_data):
    """Create a single thumbnail with simple, clean design."""
    # Create solid background instead of gradient
    img = Image.new('RGB', (WIDTH, HEIGHT), project_data["gradient"][0])
    draw = ImageDraw.Draw(img)
    
    # Create simple main card
    card_x, card_y = 120, 120
    card_width, card_height = WIDTH - 240, HEIGHT - 240
    
    # Draw simple rounded rectangle card
    draw.rounded_rectangle([card_x, card_y, card_x + card_width, card_y + card_height], 
                          radius=15, fill=WHITE)
    
    # Add simple border
    draw.rounded_rectangle([card_x, card_y, card_x + card_width, card_y + card_height], 
                          radius=15, outline=project_data["accent"], width=3)
    
    # Add title (centered)
    title_bbox = draw.textbbox((0, 0), project_data["title"], font=title_font)
    title_x = card_x + (card_width - (title_bbox[2] - title_bbox[0])) // 2
    title_y = card_y + 60
    
    draw.text((title_x, title_y), project_data["title"], font=title_font, fill=DARK_GRAY)
    
    # Add subtitle (centered)
    subtitle_bbox = draw.textbbox((0, 0), project_data["subtitle"], font=subtitle_font)
    subtitle_x = card_x + (card_width - (subtitle_bbox[2] - subtitle_bbox[0])) // 2
    subtitle_y = title_y + 80
    
    draw.text((subtitle_x, subtitle_y), project_data["subtitle"], font=subtitle_font, fill=project_data["accent"])
    
    # Add simple category tag
    category_y = subtitle_y + 80
    category_width = 200
    category_height = 40
    category_x = card_x + (card_width - category_width) // 2
    
    # Draw category background
    draw.rounded_rectangle([category_x, category_y, category_x + category_width, category_y + category_height], 
                          radius=20, fill=project_data["accent"])
    
    # Add category text
    category_text = project_data.get("category", "Project")
    category_bbox = draw.textbbox((0, 0), category_text, font=subtitle_font)
    category_text_x = category_x + (category_width - (category_bbox[2] - category_bbox[0])) // 2
    category_text_y = category_y + (category_height - (category_bbox[3] - category_bbox[1])) // 2
    
    draw.text((category_text_x, category_text_y), category_text, font=subtitle_font, fill=WHITE)
    
    return img

# Create output directory
output_dir = "/Users/sangmeshwarkanaje/Documents/portfolio-main/public"
os.makedirs(output_dir, exist_ok=True)

# Generate thumbnails
print("🎨 Generating custom project thumbnails...")
for project in projects:
    print(f"Creating {project['filename']}...")
    thumbnail = create_thumbnail(project)
    thumbnail.save(os.path.join(output_dir, project["filename"]))
    
    # Create second image (for carousel)
    filename2 = project["filename"].replace("1.png", "2.png")
    print(f"Creating {filename2}...")
    
    # Create a simple variant for the second image
    img2 = thumbnail.copy()
    draw2 = ImageDraw.Draw(img2)
    
    # Add simple "View Details" text at bottom
    overlay_y = HEIGHT - 80
    detail_text = "View Details"
    detail_bbox = draw2.textbbox((0, 0), detail_text, font=subtitle_font)
    detail_x = (WIDTH - (detail_bbox[2] - detail_bbox[0])) // 2
    detail_y = overlay_y
    
    draw2.text((detail_x, detail_y), detail_text, font=subtitle_font, fill=project["accent"])
    
    img2.save(os.path.join(output_dir, filename2))

print("✅ All custom thumbnails generated successfully!")
print(f"📁 Saved to: {output_dir}")
print("\n🎯 Generated thumbnails:")
for project in projects:
    print(f"  • {project['filename']} - {project['title']}")
    print(f"  • {project['filename'].replace('1.png', '2.png')} - {project['title']} (Details)")

import json
import re

# Blog post image mappings extracted from the HTML
blog_images = {
    "Managing Kubernetes Configurations: App Repo vs. Centralized Repo": "https://framerusercontent.com/images/9KSukPLG9KvlPLDgpySha3rCNN4.webp?width=1792&height=1024",
    "Helm vs. Kustomize: Why Not Both? Choosing the Right Tool for Kubernetes Configuration Management": "https://framerusercontent.com/images/qldNifkpZvkMvuZR1zc1piyesX0.webp?width=1792&height=1024",
    "Preview Environments: A Game-Changer for Testing and Collaboration": "https://framerusercontent.com/images/hdyDWc844wFKBVJDy40yvrv3Q.webp?width=1792&height=1024",
    "The Power of Gen AI in DevOps: Skyhook's ChatOps Assistant in Action": "https://framerusercontent.com/images/x1ArefgqBMdmuD0nKNCaNYQnk4.webp?width=1792&height=1024",
    "Internal Developer Portal vs. Internal Developer Platform: Clearing Up the Confusion": "https://framerusercontent.com/images/7qcDNNg92JxcaOOjH1vSllJMU.webp?width=1792&height=1024",
    "Streamlining Development with Self-Serve Platforms and Service Catalogs": "https://framerusercontent.com/images/58CQWZEhwUbt4O5r0guDpPJ31Q.webp?width=1792&height=1024",
    "PaaS Kubernetes vs. DIY Kubernetes: Why PaaS Wins for Simplicity and Efficiency": "https://framerusercontent.com/images/QIhiqX0aVQ3XcfRVnYUXG7NnpI.webp?width=1792&height=1024",
    "Platform Engineering & The Value of Golden Paths in the Light of the 80-20 Rule": "https://framerusercontent.com/images/N4oghZGA8nfQws1V15SxRjuOylI.webp?width=1792&height=1024",
    "The Rise of Platform Engineering: Redefining DevOps for the Modern Era": "https://framerusercontent.com/images/N1ScqW0fhm1pW7gFqA3eVxWevA.webp?width=1792&height=1024",
    "Why Kubernetes is a Game-Changer": "https://framerusercontent.com/images/S9NLZKQtA7oaomNlbXSr3vomA.webp?width=1024&height=1024",
    "The Birth of Skyhook: Our Journey to Simplify DevOps": "https://framerusercontent.com/images/fCM42BAnbx9f5ebHxl2sva3xM2c.jpg?width=1024&height=1024",
}

# Read posts index
with open('blog/posts-index.json', 'r') as f:
    posts_index = json.load(f)

# Create image mapping for our posts
image_mapping = {}
for post in posts_index:
    title = post['title']

    # Direct match first
    if title in blog_images:
        image_mapping[post['slug']] = blog_images[title]
        continue

    # Fuzzy match based on keywords
    title_lower = title.lower()
    if 'preview environment' in title_lower:
        image_mapping[post['slug']] = blog_images["Preview Environments: A Game-Changer for Testing and Collaboration"]
    elif 'gen ai' in title_lower or 'chatops' in title_lower:
        image_mapping[post['slug']] = blog_images["The Power of Gen AI in DevOps: Skyhook's ChatOps Assistant in Action"]
    elif 'self-serve' in title_lower or 'service catalog' in title_lower:
        image_mapping[post['slug']] = blog_images["Streamlining Development with Self-Serve Platforms and Service Catalogs"]
    elif 'paas' in title_lower and 'diy' in title_lower:
        image_mapping[post['slug']] = blog_images["PaaS Kubernetes vs. DIY Kubernetes: Why PaaS Wins for Simplicity and Efficiency"]
    elif 'golden path' in title_lower:
        image_mapping[post['slug']] = blog_images["Platform Engineering & The Value of Golden Paths in the Light of the 80-20 Rule"]
    elif 'rise of platform' in title_lower:
        image_mapping[post['slug']] = blog_images["The Rise of Platform Engineering: Redefining DevOps for the Modern Era"]
    elif 'why kubernetes' in title_lower and 'game' in title_lower:
        image_mapping[post['slug']] = blog_images["Why Kubernetes is a Game-Changer"]
    elif 'birth' in title_lower and ('skyhook' in title_lower or 'skyhook' in title_lower):
        image_mapping[post['slug']] = blog_images["The Birth of Skyhook: Our Journey to Simplify DevOps"]
    else:
        # Default to a relevant stock image
        image_mapping[post['slug']] = "https://images.unsplash.com/photo-1667372393119-c81c0e28a7f9?auto=format&fit=crop&q=80&w=1000"

# Print mapping
print("Image Mapping:")
print("=" * 80)
for slug, image in image_mapping.items():
    post = next(p for p in posts_index if p['slug'] == slug)
    print(f"{post['title'][:60]:60} -> {image[:60]}")

# Save to JSON
with open('blog/image-mapping.json', 'w') as f:
    json.dump(image_mapping, f, indent=2)

print("\n✓ Saved image mapping to blog/image-mapping.json")

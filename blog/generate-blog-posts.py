import json
import re
import os

os.chdir('/Users/nadaverell/workspace/sky/marketing')

# Read the posts index
with open('blog/posts-index.json', 'r') as f:
    posts_index = json.load(f)

# Image URLs
image_urls = [
    'https://images.unsplash.com/photo-1667372393119-c81c0e28a7f9?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1558494949-efc5e60c9480?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1000',
]

blog_posts_js = []

for idx, post_meta in enumerate(posts_index):
    md_path = f"blog/posts/{post_meta['filename']}"
    with open(md_path, 'r') as f:
        content = f.read()

    lines = content.split('\n')
    title = post_meta['title']
    content_without_title = '\n'.join(lines[2:]).strip()

    # Create excerpt
    paragraphs = [p.strip() for p in content_without_title.split('\n\n') if p.strip() and not p.strip().startswith('#')]
    excerpt = paragraphs[0][:180] + '...' if paragraphs and len(paragraphs[0]) > 180 else paragraphs[0] if paragraphs else ''
    # Remove newlines from excerpt
    excerpt = excerpt.replace('\n', ' ').replace('\r', ' ')

    # Convert to HTML
    html_content = content_without_title
    html_content = re.sub(r'^### (.+)$', r'<h3>\1</h3>', html_content, flags=re.MULTILINE)
    html_content = re.sub(r'^## (.+)$', r'<h2>\1</h2>', html_content, flags=re.MULTILINE)
    html_content = re.sub(r'^# (.+)$', r'<h1>\1</h1>', html_content, flags=re.MULTILINE)

    # Format paragraphs
    parts = html_content.split('\n\n')
    formatted = []
    for part in parts:
        part = part.strip()
        if not part:
            continue
        if part.startswith('<h'):
            formatted.append(part)
        elif '•' in part or part.startswith('\t'):
            items = [line.strip().lstrip('•\t ') for line in part.split('\n') if line.strip() and not line.strip().startswith('<')]
            if items:
                formatted.append('<ul>')
                for item in items:
                    if item and not item.startswith('<'):
                        formatted.append(f'<li>{item}</li>')
                formatted.append('</ul>')
        else:
            lines_in_para = part.split('\n')
            for line in lines_in_para:
                line = line.strip()
                if line and not line.startswith('<'):
                    formatted.append(f'<p>{line}</p>')
                elif line.startswith('<'):
                    formatted.append(line)

    html_content = '\n      '.join(formatted)

    # Category
    slug_lower = post_meta['slug'].lower()
    if 'kubernetes' in slug_lower or 'k8s' in slug_lower or 'argo' in slug_lower or 'terraform' in slug_lower:
        category = 'Engineering'
    elif 'skyhook' in slug_lower or 'laravel' in slug_lower or 'birth' in slug_lower:
        category = 'Product'
    elif 'ai' in slug_lower or 'gen-ai' in slug_lower:
        category = 'AI & Automation'
    elif 'deploy' in slug_lower or 'preview' in slug_lower or 'canary' in slug_lower or 'blue-green' in slug_lower:
        category = 'DevOps'
    elif 'platform' in slug_lower or 'idp' in slug_lower or 'golden' in slug_lower or 'paas' in slug_lower:
        category = 'Platform Engineering'
    elif 'developer' in slug_lower or 'catalog' in slug_lower:
        category = 'Developer Experience'
    else:
        category = 'Platform Engineering'

    # Read time
    word_count = len(content_without_title.split())
    read_time = max(1, round(word_count / 200))

    # Escape backticks and backslashes in content for template literal
    html_content_escaped = html_content.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
    title_escaped = title.replace("'", "\\'").replace('\n', ' ')
    excerpt_escaped = excerpt.replace("'", "\\'").replace('\n', ' ').replace('\r', ' ')

    # Build JS object
    js_obj = "  {\n"
    js_obj += f"    id: '{post_meta['slug']}',\n"
    js_obj += f"    title: '{title_escaped}',\n"
    js_obj += f"    excerpt: '{excerpt_escaped}',\n"
    js_obj += f"    content: `\n      {html_content_escaped}\n    `,\n"
    js_obj += f"    author: 'Skyhook Team',\n"
    js_obj += f"    date: 'November 2024',\n"
    js_obj += f"    readTime: '{read_time} min read',\n"
    js_obj += f"    category: '{category}',\n"
    js_obj += f"    image: '{image_urls[idx % len(image_urls)]}'\n"
    js_obj += "  }"

    blog_posts_js.append(js_obj)

# Generate the full file
js_file_content = "export const blogPosts = [\n"
js_file_content += ',\n'.join(blog_posts_js)
js_file_content += '\n];\n'

# Write to file
with open('src/data/blogPosts.js', 'w') as f:
    f.write(js_file_content)

print(f"✓ Generated blogPosts.js with {len(blog_posts_js)} posts")
print(f"✓ File written to src/data/blogPosts.js")

import json
import re
import os

os.chdir('/Users/nadaverell/workspace/sky/marketing')

# Read the posts index
with open('blog/posts-index.json', 'r') as f:
    posts_index = json.load(f)

# Load image mapping
with open('blog/image-mapping.json', 'r') as f:
    image_mapping = json.load(f)

def is_likely_header(line, next_line=None):
    """Detect if a line is likely a section header"""
    line = line.strip()
    if not line or len(line) > 100:
        return False

    # Already has markdown header syntax
    if line.startswith('#'):
        return True

    # Short lines that end without punctuation (except colons and question marks)
    if len(line) < 80 and not line.endswith(('.', ',', ';')):
        # Common header patterns
        header_patterns = [
            r'^(Why|How|What|When|Where|The|Key|Best|Top|Guide|Introduction|Conclusion)',
            r'(matters|works|benefits|features|advantages|disadvantages|summary)$',
            r'^\d+\.',  # Numbered sections
        ]
        for pattern in header_patterns:
            if re.search(pattern, line, re.IGNORECASE):
                return True

    return False

def convert_to_html(content):
    """Convert plain text/markdown to HTML with better structure detection"""
    # Remove separator lines (*****, ********, etc.)
    content = re.sub(r'^\*+$', '', content, flags=re.MULTILINE)

    lines = content.split('\n')
    html_parts = []
    i = 0
    in_list = False
    in_code_block = False
    current_paragraph = []

    while i < len(lines):
        line = lines[i].rstrip()
        next_line = lines[i + 1].rstrip() if i + 1 < len(lines) else None
        next_next_line = lines[i + 2].rstrip() if i + 2 < len(lines) else None

        # Handle markdown headers
        if line.startswith('###'):
            if current_paragraph:
                html_parts.append(f'<p>{" ".join(current_paragraph)}</p>')
                current_paragraph = []
            if in_list:
                html_parts.append('</ul>')
                in_list = False
            html_parts.append(f'<h3>{line[3:].strip()}</h3>')
            i += 1
            continue
        elif line.startswith('##'):
            if current_paragraph:
                html_parts.append(f'<p>{" ".join(current_paragraph)}</p>')
                current_paragraph = []
            if in_list:
                html_parts.append('</ul>')
                in_list = False
            html_parts.append(f'<h2>{line[2:].strip()}</h2>')
            i += 1
            continue
        elif line.startswith('#'):
            if current_paragraph:
                html_parts.append(f'<p>{" ".join(current_paragraph)}</p>')
                current_paragraph = []
            if in_list:
                html_parts.append('</ul>')
                in_list = False
            html_parts.append(f'<h2>{line[1:].strip()}</h2>')
            i += 1
            continue

        # Detect section headers (short line followed by a list or colon at end)
        if line.strip() and not line.startswith(('•', '\t', ' ')):
            # Check if it's a section header (ends with : or followed by list)
            is_section_header = (
                line.endswith(':') or
                (len(line) < 80 and next_line and next_line.strip().startswith('•'))
            )

            if is_section_header:
                if current_paragraph:
                    html_parts.append(f'<p>{" ".join(current_paragraph)}</p>')
                    current_paragraph = []
                if in_list:
                    html_parts.append('</ul>')
                    in_list = False
                # Use h3 for section headers
                header_text = line.rstrip(':').strip()
                html_parts.append(f'<h3>{header_text}</h3>')
                i += 1
                continue

        # Detect likely headers
        if is_likely_header(line, next_line) and not line.startswith(('•', '\t', ' ')):
            if current_paragraph:
                html_parts.append(f'<p>{" ".join(current_paragraph)}</p>')
                current_paragraph = []
            if in_list:
                html_parts.append('</ul>')
                in_list = False
            html_parts.append(f'<h2>{line}</h2>')
            i += 1
            continue

        # Handle bullet points
        if line.strip().startswith('•') or (line.startswith('\t') and '•' in line):
            if current_paragraph:
                html_parts.append(f'<p>{" ".join(current_paragraph)}</p>')
                current_paragraph = []
            if not in_list:
                html_parts.append('<ul>')
                in_list = True
            item_text = line.strip().lstrip('•\t ').strip()
            if item_text:
                html_parts.append(f'<li>{item_text}</li>')
            i += 1
            continue

        # End of list
        if in_list and line.strip() and not line.strip().startswith('•'):
            html_parts.append('</ul>')
            in_list = False

        # Code blocks (indented lines or looks like code)
        if line.startswith('    ') or line.startswith('\t'):
            if current_paragraph:
                html_parts.append(f'<p>{" ".join(current_paragraph)}</p>')
                current_paragraph = []
            if in_list:
                html_parts.append('</ul>')
                in_list = False

            # Collect code block
            code_lines = []
            while i < len(lines) and (lines[i].startswith('    ') or lines[i].startswith('\t') or not lines[i].strip()):
                if lines[i].strip():
                    code_lines.append(lines[i])
                i += 1

            if code_lines:
                code_content = '\n'.join(code_lines)
                html_parts.append(f'<pre><code>{code_content}</code></pre>')
            continue

        # Empty line - end paragraph
        if not line.strip():
            if current_paragraph:
                html_parts.append(f'<p>{" ".join(current_paragraph)}</p>')
                current_paragraph = []
            i += 1
            continue

        # Regular paragraph text
        if line.strip():
            current_paragraph.append(line.strip())

            # Break very long paragraphs (> 500 words)
            para_text = " ".join(current_paragraph)
            if len(para_text.split()) > 400:
                html_parts.append(f'<p>{para_text}</p>')
                current_paragraph = []

        i += 1

    # Close any open tags
    if current_paragraph:
        html_parts.append(f'<p>{" ".join(current_paragraph)}</p>')
    if in_list:
        html_parts.append('</ul>')

    return '\n      '.join(html_parts)

blog_posts_js = []

# Only include posts that have real images from the website
posts_with_images = [p for p in posts_index if image_mapping.get(p['slug'], '').startswith('https://framerusercontent.com')]

for idx, post_meta in enumerate(posts_with_images):
    md_path = f"blog/posts/{post_meta['filename']}"
    with open(md_path, 'r') as f:
        content = f.read()

    lines = content.split('\n')
    title = post_meta['title']
    content_without_title = '\n'.join(lines[2:]).strip()

    # Create excerpt (first real paragraph)
    paragraphs = [p.strip() for p in content_without_title.split('\n\n') if p.strip() and not p.strip().startswith('#') and len(p.strip()) > 50]
    excerpt = paragraphs[0][:180] + '...' if paragraphs and len(paragraphs[0]) > 180 else paragraphs[0] if paragraphs else ''
    excerpt = excerpt.replace('\n', ' ').replace('\r', ' ')

    # Convert to HTML with better structure
    html_content = convert_to_html(content_without_title)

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

    # Escape for JavaScript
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
    # Get the real image URL
    image_url = image_mapping.get(post_meta['slug'], 'https://images.unsplash.com/photo-1667372393119-c81c0e28a7f9?auto=format&fit=crop&q=80&w=1000')

    js_obj += f"    category: '{category}',\n"
    js_obj += f"    image: '{image_url}'\n"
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
print(f"✓ Improved HTML structure with headers, lists, and code blocks")

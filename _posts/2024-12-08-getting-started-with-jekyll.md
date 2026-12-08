---
layout: post
title: "Getting Started with Jekyll"
date: 2024-12-08 15:00:00 +0100
categories: ["Technology", "Tutorial"]
tags: ["jekyll", "static-site", "web-development"]
description: "A sample post to demonstrate the blog layout and styling. This post is easy to delete once you have your own content."
---

## Welcome to Your New Blog!

This is a sample post to help you get familiar with how your blog works. Feel free to delete this post and replace it with your own content.

## About This Sample Post

This post demonstrates several key features of the blog:

- **Markdown formatting** with proper styling
- **Code syntax highlighting** with copy buttons
- **Responsive design** that works on mobile and desktop
- **Category and tag support** for organizing content
- **Reading time estimation** in the article header

## Writing Your First Post

To create a new post, follow these steps:

1. Create a new file in the `_posts` directory
2. Use the filename format: `YYYY-MM-DD-your-post-slug.md`
3. Add the front matter with metadata:

```yaml
---
layout: post
title: "Your Post Title"
date: 2024-12-08 15:00:00 +0100
categories: ["Category1", "Category2"]
tags: ["tag1", "tag2"]
description: "Brief description for social sharing"
---
```

## Code Highlighting

The blog supports syntax highlighting for code blocks. Here's an example with JavaScript:

```javascript
// This is a sample JavaScript code block
function greet(name) {
  console.log(`Hello, ${name}!`);
  return true;
}

greet("World");
```

You can also highlight Python:

```python
# Python example
def calculate_reading_time(word_count, wpm=200):
    return max(1, round(word_count / wpm))

result = calculate_reading_time(1500)
print(f"Reading time: {result} minutes")
```

Notice the **Copy** button appears on hover over code blocks!

## Markdown Features

Here are some common Markdown features you can use:

### Lists

Unordered lists:
- Item one
- Item two
- Item three

Ordered lists:
1. First step
2. Second step
3. Third step

### Blockquotes

> This is a blockquote. Use it to emphasize important points or quote other sources.
> 
> You can have multiple paragraphs in a blockquote.

### Links and Images

[Visit Jekyll's website](https://jekyllrb.com/) to learn more about static site generation.

### Emphasis

Use **bold text** for emphasis and *italic text* for secondary emphasis. You can also use `inline code` for technical terms.

## Tips for Writing Great Posts

1. **Keep it organized**: Use headings to structure your thoughts
2. **Be concise**: Write for your readers, not for search engines
3. **Show code examples**: Practical examples are always helpful
4. **Use formatting**: Make your posts scannable with lists and emphasis
5. **Review before publishing**: Double-check for typos and clarity

## Customizing Your Blog

Once you're comfortable with the basic setup, consider:

- Updating the site title and description in `_config.yml`
- Personalizing your About page at `/about/`
- Adjusting the color scheme in `_sass/_tokens.scss`
- Adding more navigation links in the sidebar

## Ready to Get Started?

This post and all its content are ready to be replaced with your own writing. When you're ready, simply:

1. Delete this post from the `_posts` folder
2. Create new posts following the same format
3. Push your changes to GitHub

Your blog will automatically rebuild and deploy with each commit!

---

Happy writing! 🚀

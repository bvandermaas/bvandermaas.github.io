---
layout: default
title: "All Articles"
permalink: /articles/
---

<header>
  <h1 class="page-title">{{ page.title }}</h1>
  <p class="page-meta">Browse all articles by date</p>
</header>

{% if site.posts.size > 0 %}
  <div class="posts-container">
    {% for post in site.posts %}
      {% include post-card.html post=post %}
    {% endfor %}
  </div>
{% else %}
  <div class="empty-state">
    <h2>No articles yet</h2>
    <p>Articles will appear here as they are published.</p>
  </div>
{% endif %}

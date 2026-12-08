---
layout: default
title: "All Articles"
permalink: /articles/
---

<div class="page-header">
  <h1>Articles</h1>
  <p class="page-meta">Explore all published articles</p>
</div>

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

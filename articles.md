---
layout: default
title: "Articles"
permalink: /articles/
---

<div class="page-header">
  <p class="kicker">Cloud &amp; AI Economics</p>
  <h1>Findings</h1>
  <p class="page-meta">Investigations into cloud and AI economics, newest first.</p>
</div>

{% if site.posts.size > 0 %}
  <div class="posts-container">
    {% for post in site.posts %}
      {% include post-card.html post=post %}
    {% endfor %}
  </div>
{% else %}
  <p class="empty-state">No articles published yet.</p>
{% endif %}

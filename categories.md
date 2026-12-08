---
layout: default
title: "Categories"
permalink: /categories/
---

<header>
  <h1 class="page-title">{{ page.title }}</h1>
  <p class="page-meta">Browse articles by category</p>
</header>

{% assign categories = site.posts | map: 'categories' | join: ','  | split: ',' | uniq | sort %}

{% if categories.size > 0 %}
  {% for category in categories %}
    {% assign posts_in_category = site.posts | where_exp: "post", "post.categories contains category" %}
    
    <section class="category-section">
      <h2 id="{{ category | replace: ' ', '-' | downcase }}">{{ category }}</h2>
      <p class="category-count">{{ posts_in_category.size }} article{% if posts_in_category.size != 1 %}s{% endif %}</p>
      
      <div class="posts-container">
        {% for post in posts_in_category %}
          {% include post-card.html post=post %}
        {% endfor %}
      </div>
    </section>
  {% endfor %}
{% else %}
  <div class="empty-state">
    <h2>No categories yet</h2>
    <p>Categories will appear here as articles are published.</p>
  </div>
{% endif %}

<style>
  .category-section {
    margin-bottom: var(--spacing-xl);
    padding-bottom: var(--spacing-xl);
    border-bottom: 1px solid var(--border);
  }

  .category-section:last-child {
    border-bottom: none;
  }

  .category-count {
    font-size: 0.875rem;
    color: var(--muted);
    margin: 0 0 var(--spacing-md) 0;
  }
</style>

---
layout: default
title: "Nieuws"
description: "Nieuws van Badminton Club Astene uit Deinze."
permalink: /nieuws.html
---

# Nieuws

{% assign jaren = site.posts | group_by_exp: "p", "p.date | date: '%Y'" %}
{% for jaar in jaren %}
<h2>{{ jaar.name }}</h2>
<ul class="berichten">
{% for p in jaar.items %}
{% include bericht-kort.html bericht=p %}
{% endfor %}
</ul>
{% endfor %}

<p class="rss"><a href="{{ '/feed.xml' | relative_url }}">Volg het nieuws via RSS</a></p>

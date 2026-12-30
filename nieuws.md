---
layout: default
title: "Nieuws"
description: "Nieuws van Badminton Club Astene uit Deinze."
permalink: /nieuws.html
breed: true
---

{% assign zichtbaar = site.nieuws_zichtbaar | default: 6 %}
{% assign kaarten = zichtbaar | minus: 1 %}

<div class="nieuws-kop">
<h1>Nieuws</h1>
<div class="volg-ons">
<span>Volg ons</span>
{% include icoon-facebook.html %}
{% include icoon-instagram.html %}
</div>
</div>

<ul class="nieuws-uitgelicht">
{% for p in site.posts limit:1 %}
{% include nieuwskaart.html bericht=p groot=true %}
{% endfor %}
</ul>

<ul class="nieuwskaarten">
{% for p in site.posts offset:1 limit:kaarten %}
{% include nieuwskaart.html bericht=p %}
{% endfor %}
</ul>

{% if site.posts.size > zichtbaar %}
<div id="oudere" data-stap="{{ zichtbaar }}">
{% assign jaar = "" %}
{% for p in site.posts offset:zichtbaar %}
{% assign j = p.date | date: "%Y" %}
{% if j != jaar %}
{% if jaar != "" %}
</ul>
</section>
{% endif %}
<section class="jaar">
<h2>{{ j }}</h2>
<ul class="nieuwskaarten">
{% assign jaar = j %}
{% endif %}
{% include nieuwskaart.html bericht=p %}
{% endfor %}
</ul>
</section>
</div>
<p class="meer"><button type="button" id="meer-nieuws" class="knop" hidden>Oudere berichten tonen</button></p>
<script src="{{ '/assets/nieuws.js' | relative_url }}?v=20261230-7" defer></script>
{% endif %}

<p class="rss"><a href="{{ '/feed.xml' | relative_url }}">Volg het nieuws via RSS</a></p>

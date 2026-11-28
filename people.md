---
layout: page
title: People
---

{% for p in site.data.people %}
- [{{ p.name }}]({{ p.url }})
{%- endfor %}

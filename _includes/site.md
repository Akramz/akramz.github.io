# Akram Zaytar

> Applied research scientist at Microsoft's AI for Good Lab working on geospatial machine learning: satellite imagery to maps for agriculture, disasters, and public goods. This is his personal site: open-source code, papers, and blog posts.

Pages: [Contact]({{ '/contact/' | absolute_url }}) · [Privacy]({{ '/privacy/' | absolute_url }}) · [Sitemap]({{ '/sitemap.xml' | absolute_url }}) · [RSS]({{ '/feed.xml' | absolute_url }})
{%- assign d = site.data.impact %}

## Papers
{% assign papers = d.papers | sort: "date" | reverse -%}
{%- for p in papers %}
- [{{ p.title }}]({{ p.url | absolute_url }}): {% if p.venue_url %}[{{ p.venue }}]({{ p.venue_url }}){% else %}{{ p.venue }}{% endif %}, {{ p.date | slice: 0, 4 }}{% if p.citations > 0 %}, {{ p.citations }} citations{% endif %}
{%- endfor %}

## Code
{% assign code = d.code | sort: "created" | reverse -%}
{%- for p in code %}
- [{{ p.name }}]({{ p.url | absolute_url }}): {{ p.desc }}{% if p.stars > 0 %} ★ {{ p.stars }}{% endif %}
{%- endfor %}

## Blog
{% for p in site.posts %}
- [{{ p.title }}]({{ p.url | absolute_url }}): {{ p.date | date: "%Y-%m-%d" }}
{%- endfor %}

## Talks
{% for t in d.talks %}
- {% if t.url %}[{{ t.title }}]({{ t.url }}){% else %}{{ t.title }}{% endif %}: {{ t.event }}, {{ t.year }}
{%- endfor %}

## Hobbies

- Languages: {{ site.data.hobbies.languages }}
- Sports: {{ site.data.hobbies.sports }}
- Reading: [Goodreads](https://goodreads.com/akramzz), [people I read]({{ '/people.html' | absolute_url }}).

---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{::nomarkdown}
{% include section-about.html %}
{% include section-research.html %}
{% include section-news.html %}
{% include section-publications.html %}
{% include section-projects.html %}
{% include section-timeline.html id="experience" title="Experience" items=site.data.experience %}
{% include section-timeline.html id="education" title="Education" items=site.data.education %}
{% include section-timeline.html id="honors-and-awards" title="Honors and Awards" items=site.data.honors %}
{:/nomarkdown}

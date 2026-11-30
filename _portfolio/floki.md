---
layout: detail
nav_active: projects
title: "Floki"
meta: "Python · LangChain · MLflow · Langfuse"
excerpt: "agentic CLI for querying and analyzing local MLflow experiment logs with natural-language routing and zero-cost observability."
collection: portfolio
links:
  - label: "GitHub"
    url: "https://github.com/5aumit/floki"
    primary: true
  - label: "DeepWiki"
    url: "https://deepwiki.com/5aumit/floki"
  - label: "technical diary"
    url: "https://github.com/5aumit/floki/blob/master/diary.md"
---

<h2>why I built it</h2>
<p>at DeepTek, debugging ML experiments meant digging through raw MLflow tables whenever a metric looked off. Floki turns local <code>mlruns</code> directories into something you can question in plain English without leaving the terminal.</p>

<figure class="detail-figure">
  <div class="detail-figure-box"><img src="{{ '/assets/images/floki-demo.gif' | relative_url }}" alt="Floki CLI demo"></div>
  
<figcaption>CLI walkthrough (sped up to focus on the query and analysis loop).</figcaption>
</figure>

<h2>how it works</h2>
<ul class="exp-bullets">
  
<li><strong>agentic run discovery:</strong> a LangChain ReAct agent routes natural-language questions to structured sub-tools that filter runs, compare metrics, and pull parameter deltas from local MLflow logs.</li>
  
<li><strong>Langfuse observability:</strong> full multi-turn session tracing for every routing decision, prompt iteration, and tool payload under zero-cost infrastructure limits.</li>
  
<li><strong>decoupled terminal UI:</strong> separates backend inference from Rich TUI rendering for a responsive command-line loop.</li>
</ul>

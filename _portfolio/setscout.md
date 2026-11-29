---
layout: detail
nav_active: projects
title: "SetScout"
meta: "LangGraph · Hugging Face · Kaggle · Pydantic"
excerpt: "Agentic dataset discovery from natural-language requirements to ranked reports across Hugging Face and Kaggle catalogs."
collection: portfolio
links:
  - label: "GitHub"
    url: "https://github.com/5aumit/setscout"
    primary: true
  - label: "DeepWiki"
    url: "https://deepwiki.com/5aumit/setscout"
---

<figure class="detail-figure">
  <div class="detail-figure-box padded"><img src="{{ '/images/work/setscout.svg' | relative_url }}" alt="SetScout pipeline diagram"></div>
  <figcaption>Four-node LangGraph dataset discovery pipeline.</figcaption>
</figure>

<h2>Problem</h2>
<p>Finding the right public dataset usually means tab-hopping across catalogs, skimming READMEs, and manually checking constraints. SetScout turns a plain-language description into a structured markdown report with per-dataset requirement checks and rankings.</p>

<h2>Pipeline</h2>
<ul class="exp-bullets">
  <li><strong>Decomposer:</strong> Converts user requirements into a structured <code>SearchSpec</code> (keywords, MeSH terms, sources, and hard constraints) with rule-based fallback.</li>
  <li><strong>Searcher:</strong> Runs parallel async searches across Hugging Face and Kaggle, returning up to 8 candidate datasets.</li>
  <li><strong>Gather evidence:</strong> Fetches dataset cards and README excerpts asynchronously for every candidate.</li>
  <li><strong>Evaluator:</strong> Scores all candidates in a single batch LLM call with structured Pydantic outputs, requirement checks, known issues, and final ranking.</li>
</ul>

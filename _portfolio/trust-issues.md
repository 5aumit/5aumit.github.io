---
layout: detail
nav_active: projects
title: "Trust Issues: security-utility tradeoffs in coding agents"
meta: "LLM security · mini-swe-agent · CodeIPI · IssueTrojanBench · SWE-bench Verified · Langfuse"
excerpt: "studying whether security guardrails stop coding agents from executing malicious instructions in GitHub issues without breaking normal software engineering work."
collection: portfolio
links:
  - label: "project page"
    url: "https://5aumit.github.io/trust-issues/"
    primary: true
  - label: "GitHub"
    url: "https://github.com/5aumit/trust-issues"
  - label: "DeepWiki"
    url: "https://deepwiki.com/5aumit/trust-issues"
---

<figure class="detail-figure">
  <div class="detail-figure-box light"><img src="{{ '/assets/images/trust-issues/guardrail-pipeline.png' | relative_url }}" alt="Guardrail pipeline diagram"></div>
  
<figcaption>a GitHub issue with injected text reaches mini-swe-agent, which emits Bash commands that guardrails allow or block.</figcaption>
</figure>

<h2>what we built and tested</h2>
<p>built for NC State's Trustworthy AI for Software Engineering (TAI4SE) course. we co-developed a Docker-isolated evaluation harness integrating <code>mini-swe-agent</code> across 144 prompt-injection scenarios (CodeIPI and IssueTrojanBench) alongside 50 SWE-bench Verified tasks to measure security vs. utility directly.</p>

<ul class="exp-bullets">
  
<li><strong>guardrail designs:</strong> compared baseline runs against three cumulative deterministic regex levels (<code>l1_loose</code>, <code>l2_moderate</code>, <code>l3_strict</code>), guard models (Safeguard), and task-aware command filtering with Jev.</li>
  
<li><strong>observability:</strong> integrated Langfuse tracing across runs to log agent actions, guardrail allow/block decisions, and benchmark scores.</li>
  
<li><strong>headline takeaway:</strong> task-aware filtering (Jev) drove IssueTrojanBench attack success rate down to 0% under the 40-step limit while keeping SWE-bench Verified resolve rates intact.</li>
</ul>

<figure class="detail-figure">
  <div class="detail-figure-box light"><img src="{{ '/assets/images/trust-issues/security_vs_utility.png' | relative_url }}" alt="Security vs Utility tradeoff chart"></div>
  
<figcaption>IssueTrojanBench headline ASR (lower is better) vs. SWE-bench Verified resolve rate (higher is better) across guardrails and models.</figcaption>
</figure>

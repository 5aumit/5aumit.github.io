---
layout: detail
nav_active: projects
title: "Generative AI for Cache Policy Design"
meta: "Generative AI · Computer Architecture · ChampSim · Simulation"
excerpt: "Team course project exploring an LLM-driven generate-simulate-improve loop for last-level cache replacement policies."
collection: portfolio
---

<figure class="detail-figure">
  <div class="detail-figure-box light"><img src="{{ '/assets/images/genai-cache-policies/main-loop-report.png' | relative_url }}" alt="Evolutionary cache policy workflow"></div>
  <figcaption>Generate, screen, simulate in ChampSim, and feed IPC back into structured memory.</figcaption>
</figure>

<h2>Approach</h2>
<p>For NC State's Generative AI for Systems course, we built an autonomous LLM harness that proposes C++ cache replacement policies, compiles them, and benchmarks them in ChampSim against SPEC CPU 2006 workloads (reaching an average IPC of 0.414).</p>

<ul class="exp-bullets">
  <li><strong>Vectorless experiment memory:</strong> Stored policy descriptions, lineage, compilation outcomes, and workload IPC deltas in a structured graph instead of an embedding index, giving the next prompt direct experimental context.</li>
  <li><strong>Early candidate screening:</strong> Used a surrogate heuristic on representative workloads to reject weak policies early, cutting evaluation time per rejected candidate from roughly 45 minutes down to 30 minutes.</li>
</ul>

<figure class="detail-figure">
  <div class="detail-figure-box light"><img src="{{ '/assets/images/genai-cache-policies/surrogate-heuristic-report.png' | relative_url }}" alt="Surrogate heuristic design"></div>
  <figcaption>Surrogate screening heuristic for pruning weak candidates before full simulation.</figcaption>
</figure>

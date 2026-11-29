---
layout: detail
nav_active: projects
title: "Pruning CXR Models"
meta: "PyTorch · TorchXRayVision · Model Pruning · Medical AI Fairness"
excerpt: "Measuring how neural network pruning shifts chest X-ray classification performance, model footprint, and demographic fairness."
collection: portfolio
links:
  - label: "Live Demo"
    url: "https://dlba-pruning-cxr.netlify.app/"
    primary: true
  - label: "GitHub"
    url: "https://github.com/5aumit/DLBA-Pruning-CXR"
  - label: "Final Report"
    url: "https://github.com/5aumit/DLBA-Pruning-CXR/blob/main/reports/final-report.pdf"
---

<h2>Research question &amp; method</h2>
<p>Can a chest X-ray classifier shrink enough for resource-constrained devices without losing diagnostic accuracy or amplifying demographic bias? For NC State's Deep Learning Beyond Accuracy course, we applied unstructured L1 pruning (0% to 100% sparsity) to a pretrained TorchXRayVision DenseNet-121 across 2,797 unique NIH ChestX-ray8 patients covering atelectasis, infiltration, pleural thickening, and pneumonia.</p>

<figure class="detail-figure">
  <div class="detail-figure-box light"><img src="{{ '/assets/images/dlba-pruning-cxr/overall-auroc.png' | relative_url }}" alt="AUROC change across pruning levels"></div>
  <figcaption>AUROC stays near baseline through 80% sparsity, then drops sharply past 85-90%.</figcaption>
</figure>

<h2>Key findings</h2>
<ul class="exp-bullets">
  <li><strong>Redundancy up to 80%:</strong> The model retained nearly all baseline AUROC through 80% weight sparsity before collapsing above 85-90%.</li>
  <li><strong>Fairness stability:</strong> Pruning did not materially worsen or fix existing sex or age performance gaps before total collapse, pointing to training data rather than low-magnitude weights as the primary source of disparity.</li>
  <li><strong>My role:</strong> Exploratory data analysis, data cleaning, TorchXRayVision integration, and results analysis.</li>
</ul>

<figure class="detail-figure">
  <div class="detail-figure-box light"><img src="{{ '/assets/images/dlba-pruning-cxr/age-fairness.png' | relative_url }}" alt="Age group fairness metrics across pruning levels"></div>
  <figcaption>Age-group AUROC, worst-group accuracy, and TPR disparity across pruning levels.</figcaption>
</figure>

<h2>What the weights show</h2>
<figure class="detail-figure">
  <div class="detail-figure-box light"><img src="{{ '/assets/images/dlba-pruning-cxr/weight-distributions.png' | relative_url }}" alt="Weight distributions across DenseNet model blocks at zero, 80, and 90 percent pruning"></div>
  <figcaption>High-magnitude weights remain structurally similar at 80% sparsity, showing substantial redundancy in the pretrained model.</figcaption>
</figure>

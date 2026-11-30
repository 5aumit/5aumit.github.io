---
permalink: /experience/
redirect_from:
  - /work/
  - /work.html
layout: "obsidian"
nav_active: experience
title: "Experience"
excerpt: "Full role history across clinical computer vision, MLOps, analytics infrastructure, and audio machine learning."
heading: "work experience"
lede: "full role history across clinical computer vision, MLOps, analytics infrastructure, and audio machine learning."
---

<main class="page wrap">
<ul class="exp-detail-list">
    
<li id="exp-deeptek">
      <article class="exp-detail-card">
        <div class="exp-detail-top">
          <a class="exp-detail-brand" href="https://deeptek.ai/" target="_blank" rel="noopener noreferrer">
            <div class="logo-badge"><img src="{{ '/images/logos/deeptek.png' | relative_url }}" alt="DeepTek.ai logo"></div>
            <div>
              <span class="exp-detail-company">DeepTek.ai&nbsp;↗</span>
              <span class="exp-detail-role"><span class="sep"> · </span>data scientist</span>
            </div>
          </a>
          <span class="exp-date">Jun 2022 - Jul 2025</span>
        </div>
        
<p class="exp-detail-summary">owned the end-to-end computer vision lifecycle for production chest X-ray systems, from dataset curation and model training to clinical regulatory clearance and post-deployment monitoring.</p>
        
<ul class="exp-bullets">
          
<li>developed and validated PyTorch and TensorFlow/Keras models for chest X-ray classification and semantic segmentation (ResNet, DenseNet, U-Net, FPN, XCeption), achieving over 90% AUROC for pleural effusion detection on held-out test data.</li>
          
<li>built preprocessing, augmentation, and deployment pipelines (OpenCV normalization, histogram equalization, spatial augmentations, and ONNX export), and applied INT8 quantization-aware training with TensorFlow Model Optimization to measure accuracy vs. deployment-efficiency tradeoffs.</li>
          
<li>architected an automated evaluation and visual debugging platform with batch inference, MLflow experiment tracking, CV metrics (AUROC, Dice coefficient, IoU), and visual error analysis, cutting model evaluation turnaround from several hours to under 5 minutes.</li>
          
<li>led clinical and regulatory validation across <a href="https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231001.pdf" target="_blank" rel="noopener noreferrer">US FDA (K231001) ↗</a>, Thai FDA, HSA, and CE clearances, including coordinating an MRMC study with 24 radiologists showing statistically significant improvement in classification and localization (wAFROC).</li>
          
<li>maintained a MongoDB annotation and metadata system covering over 1.8M chest X-ray studies, led CVAT migration, and resolved schema and data-quality issues across heterogeneous clinical datasets.</li>
          
<li>collaborated with engineering, clinical, regulatory, product, and customer-facing teams to investigate model failures, explain behavior, support live demonstrations, and translate clinical feedback into model updates.</li>
        
</ul>
        
<p class="exp-stack"><span>stack:</span> PyTorch · TensorFlow/Keras · OpenCV · ONNX · MLflow · MongoDB · CVAT</p>
      </article>
    </li>

<li id="exp-abinbev">
      <article class="exp-detail-card">
        <div class="exp-detail-top">
          <a class="exp-detail-brand" href="https://www.ab-inbev.com/" target="_blank" rel="noopener noreferrer">
            <div class="logo-badge"><img src="{{ '/images/logos/abinbev.png' | relative_url }}" alt="AB InBev logo"></div>
            <div>
              <span class="exp-detail-company">Anheuser-Busch InBev&nbsp;↗</span>
              <span class="exp-detail-role"><span class="sep"> · </span>automation intern</span>
            </div>
          </a>
          <span class="exp-date">Jan 2022 - May 2022</span>
        </div>
        
<p class="exp-detail-summary">built analytics pipelines and executive reporting for leadership at AB InBev's Global Capability Center (GCC) in Bangalore to understand how employee work patterns shifted between in-office and remote work.</p>
        
<ul class="exp-bullets">
          
<li>designed a Power BI dashboard for Bangalore GCC leadership comparing how employees spent their time when working from the office versus working from home.</li>
          
<li>built SQL database infrastructure and Azure Data Factory pipelines to wrangle over 1M weekly records from a Task Mining API for recurring analytics workflows.</li>
        
</ul>
        
<p class="exp-stack"><span>stack:</span> Power BI · SQL · Azure Data Factory · Task Mining API</p>
      </article>
    </li>

<li id="exp-iqgateway">
      <article class="exp-detail-card">
        <div class="exp-detail-top">
          <a class="exp-detail-brand" href="https://iqgateway.com/" target="_blank" rel="noopener noreferrer">
            <div class="logo-badge"><img class="logo-invert" src="{{ '/images/logos/iqgateway.png' | relative_url }}" alt="iQGateway logo"></div>
            <div>
              <span class="exp-detail-company">iQGateway&nbsp;↗</span>
              <span class="exp-detail-role"><span class="sep"> · </span>data science intern</span>
            </div>
          </a>
          <span class="exp-date">Jul 2021 - Aug 2021</span>
        </div>
        
<p class="exp-detail-summary">integrated model diagnostic visualizations into iQGateway's internal AutoML platform, which was later shipped as <a href="https://www.torsha.ai/" target="_blank" rel="noopener noreferrer">Torsha.ai ↗</a>.</p>
        
<ul class="exp-bullets">
          
<li>adapted an open-source model diagnostic visualization package to fit the company's internal AutoML pipeline and data interfaces.</li>
          
<li>surfaced training behavior and model comparison signals so teams could inspect, interpret, and debug AutoML runs during model selection.</li>
        
</ul>
        
<p class="exp-stack"><span>stack:</span> Python · AutoML · model diagnostics · visualization</p>
      </article>
    </li>

<li id="exp-primefocus">
      <article class="exp-detail-card">
        <div class="exp-detail-top">
          <a class="exp-detail-brand" href="https://www.primefocus.com/" target="_blank" rel="noopener noreferrer">
            <div class="logo-badge"><img class="logo-lighten" src="{{ '/images/logos/primefocus.png' | relative_url }}" alt="Prime Focus Technologies logo"></div>
            <div>
              <span class="exp-detail-company">Prime Focus Technologies&nbsp;↗</span>
              <span class="exp-detail-role"><span class="sep"> · </span>machine learning intern</span>
            </div>
          </a>
          <span class="exp-date">Aug 2020 - Oct 2020</span>
        </div>
        
<p class="exp-detail-summary">evaluated deep learning audio source separation models for media production pipelines, starting with isolating human voices from background audio.</p>
        
<ul class="exp-bullets">
          
<li>tested Spleeter on separating human voices from background audio as a first step toward isolating individual speakers from short video scenes.</li>
          
<li>wrote Python scripts for automated audio processing and feature extraction, benchmarking separation quality and runtime (including custom test clips from my own music) to guide production model selection.</li>
        
</ul>
        
<p class="exp-stack"><span>stack:</span> Python · Spleeter · audio ML · source separation</p>
      </article>
    </li>
  
</ul>

<section class="edu-block" id="education" aria-labelledby="edu-heading">
    <div class="sec-head">
      
<h2 class="sec-label" id="edu-heading">education</h2>
    </div>
    
<ul class="exp-compact-list">
      
<li>
        <a class="exp-compact-row" href="https://www.ncsu.edu/" target="_blank" rel="noopener noreferrer">
          <div class="logo-badge full-bleed"><img src="{{ '/images/logos/ncsu.png' | relative_url }}" alt="NC State logo"></div>
          <div>
            
<p class="exp-title-line"><span class="exp-company">North Carolina State University&nbsp;↗</span> <span class="exp-role"><span class="sep"> · </span>M.S. electrical engineering</span></p>
            
<p class="exp-one-liner">GPA 4.0 · Generative AI for Systems, Trustworthy AI for Software Engineering, Neural Networks.</p>
          </div>
          <span class="exp-date">Aug 2025 - May 2027</span>
        </a>
      </li>
      
<li>
        <a class="exp-compact-row" href="https://www.manipal.edu/mit.html" target="_blank" rel="noopener noreferrer">
          <div class="logo-badge"><img src="{{ '/images/logos/manipal.png' | relative_url }}" alt="MAHE Manipal logo"></div>
          <div>
            
<p class="exp-title-line"><span class="exp-company">Manipal Institute of Technology&nbsp;↗</span> <span class="exp-role"><span class="sep"> · </span>B.Tech electrical &amp; electronics engineering</span></p>
          </div>
          <span class="exp-date">Jul 2018 - Aug 2022</span>
        </a>
      </li>
    
</ul>
  
</section>
</main>

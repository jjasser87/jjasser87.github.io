---
layout: default
title: "Projects & Software"
permalink: /projects/
description: "Open-source tools, software projects, textbook, and research code by Dr. Jasser (JJ) Jasser."
---

<header class="page-header">
  <p class="hero-kicker">Tools, Software &amp; Book</p>
  <h1>Projects</h1>
  <p class="page-lead">
    Alongside academic research and teaching, I build tools that keep humans in control of AI-assisted workflows—helping students, analysts, and researchers inspect code, archive AI conversations cleanly, and learn R from first principles.
  </p>
</header>

<section id="cello" class="project-feature" aria-labelledby="cello-heading">
  <img
    src="{{ '/assets/images/cello-logo.png' | relative_url }}"
    alt="Cello logo: a warm wood cello silhouette shaped like a violin plot with a box-and-whiskers center cutout"
    class="project-icon"
    width="96"
    height="96"
  >
  <div>
    <p class="card-kicker">Desktop &amp; Web IDE · Open Source (Electron, Vite, React, TypeScript)</p>
    <h2 id="cello-heading">Cello — One cell. Full focus.</h2>
    <p>
      <strong>Cello</strong> is a minimalist, cell-based development environment built around a single active 80-character code cell at a time. Supporting context—plots, data tables, environment bindings, file trees, Mermaid execution flow graphs, console logs, and per-cell Markdown explanations—stays tucked behind a collapsible side ribbon until you need it.
    </p>
    <p>
      As AI generates more analysis code, Cello explores <strong>focus auditing</strong>: pairing each code cell with a structured Markdown explanation (Purpose, Inputs, Outputs, Assumptions, Checks, Caveats) and review comments so people can verify one unit of logic without losing sight of the whole pipeline.
    </p>
    <ul>
      <li><strong>Multi-language process kernels:</strong> R, Python, and Julia (plus in-browser JavaScript fallback) over plain-text <code># %%</code> scripts and portable folder projects.</li>
      <li><strong>Per-cell outputs &amp; history:</strong> Native R/ggplot and matplotlib figure capture, auto-surfaced data tables, diff-highlighted code restore, and interactive Mermaid v11 flow graphs.</li>
      <li><strong>Desktop &amp; web builds:</strong> Runs via Vite in the browser or as a frameless Electron desktop app with selectable dark cello-wood and bright themes.</li>
    </ul>
    <div class="button-group">
      <a class="btn btn-primary" href="https://github.com/jjasser87/cello" target="_blank" rel="noopener noreferrer">View Cello on GitHub</a>
    </div>
  </div>
</section>

<section id="chatscan" class="project-feature" aria-labelledby="chatscan-heading">
  <img
    src="{{ '/chatscan/assets/chatscan-store-icon-128.png' | relative_url }}"
    alt="Chatscan icon"
    class="project-icon"
    width="96"
    height="96"
  >
  <div>
    <p class="card-kicker">Chrome Extension · Local-First PDF Export</p>
    <h2 id="chatscan-heading">Chatscan — Save AI chats as clean PDFs</h2>
    <p>
      <strong>Chatscan</strong> is a privacy-first Chrome extension that converts long conversations from ChatGPT, Claude, Gemini, Copilot, Perplexity, Grok, DeepSeek, Mistral, and Poe into clean, print-ready PDF copies.
    </p>
    <p>
      Built for students documenting AI collaboration, researchers archiving prompts, and anyone who wants readable offline copies. Everything runs locally in your browser—Chatscan never tracks, stores, or uploads your chats.
    </p>
    <div class="button-group">
      <a class="btn btn-primary" href="{{ '/chatscan/' | relative_url }}">Visit Chatscan Page</a>
    </div>
  </div>
</section>

<section id="book" class="callout" aria-labelledby="book-heading">
  <p class="card-kicker">Textbook · Kendall Hunt Publishing</p>
  <h2 id="book-heading">R from Scratch: An Intro to Data Analytics</h2>
  <p>
    Written from the questions and sticking points of real undergraduate students learning R for the first time. Covers R fundamentals, data structures, importing/exporting, visualization, functions, <code>dplyr</code> wrangling, strings, time series, statistical modeling, and regression. A revised edition is currently in preparation for 2027.
  </p>
  <div class="button-group">
    <a class="btn btn-primary" href="https://he.kendallhunt.com/product/r-scratch-intro-data-analytics" target="_blank" rel="noopener noreferrer">View at Kendall Hunt</a>
    <a class="btn btn-secondary" href="https://github.com/jjasser87/RfromScratch" target="_blank" rel="noopener noreferrer">Companion GitHub Repo</a>
  </div>
</section>

<section class="section" aria-labelledby="open-code-heading">
  <h2 id="open-code-heading">Open Research Code &amp; Replication Packages</h2>
  <div class="grid-2">
    <article class="card">
      <p class="card-kicker">IEEE S&amp;P Workshops 2026</p>
      <h3>LLM Paper Coding Reliability</h3>
      <p>Codebooks, prompts, analysis scripts, and raw annotations evaluating four frontier LLMs against human coding across 71 adversarial ML papers.</p>
      <div class="card-footer">
        <a href="https://github.com/jjasser87/llm-paper-coding-reliability" target="_blank" rel="noopener noreferrer">GitHub repository</a>
      </div>
    </article>

    <article class="card">
      <p class="card-kicker">Adversarial ML Meta-Research</p>
      <h3>Adversarial Machine Learning Review</h3>
      <p>Materials and empirical analysis examining the gap between theoretical gradient-based attacks and real-world security deployment practices.</p>
      <div class="card-footer">
        <a href="https://github.com/jjasser87/Adversarial-Machine-Learning" target="_blank" rel="noopener noreferrer">GitHub repository</a>
      </div>
    </article>

    <article class="card">
      <p class="card-kicker">Robustness</p>
      <h3>Resilience from Diversity</h3>
      <p>Python implementation and experiments exploring architectural diversity as a mechanism for adversarial robustness.</p>
      <div class="card-footer">
        <a href="https://github.com/jjasser87/resilience_from_diversity" target="_blank" rel="noopener noreferrer">GitHub repository</a>
      </div>
    </article>

    <article class="card">
      <p class="card-kicker">Computational Social Science</p>
      <h3>Social Media Narratives (SMN)</h3>
      <p>Python utilities for operationalizing and tracking social media narratives across multi-platform datasets.</p>
      <div class="card-footer">
        <a href="https://github.com/jjasser87/SMN" target="_blank" rel="noopener noreferrer">GitHub repository</a>
      </div>
    </article>
  </div>
</section>

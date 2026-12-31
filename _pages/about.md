---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% assign url = "https://raw.githubusercontent.com/" | append: site.repository | append: "/google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

I am a third-year master's student at the School of Intelligence Science and Technology, Peking University (advised by Prof. Tianshu Qu), and a Research Intern at Alibaba Tongyi Lab (Qwen-Omni Team).
My research focuses on spatial audio, embodied audio-visual 3D spatial understanding, and large audio-language models (LALMs).
I am currently seeking PhD opportunities starting in Fall 2027.

[CV (PDF)](/files/Yuhuan_You_CV.pdf) &nbsp;·&nbsp; <a href="https://scholar.google.com/citations?user=32hFINYAAAAJ"><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&logoColor=1f4b8f&labelColor=eef2f7&color=1f4b8f&style=flat&label=citations" alt="Google Scholar citations" style="vertical-align: middle;"></a>


<h1 id="research-focus">Research Focus</h1>

- **Embodied audio-visual 3D spatial understanding and active perception.** Combining multichannel spatial audio (FOA/HOA) with visual context so embodied agents can localize everyday sound sources, reason over 3D geometry, and navigate actively in dynamic scenes (*OmniEcho*, *TWNM*).

- **Spatial audio foundation models and auditory memory in LALMs.** Building unified multichannel spatial representations and studying how cross-time spatial auditory memory behaves and scales in large audio-language and omni-modal models (*SpheraAudio*, *Qwen3.8-Omni*, *ASA-LLM*).

- **Spatial audio signal processing and neural rendering.** Developing physics-informed and generative Ambisonics encoding, order upscaling, and binaural rendering methods for sparse, irregular consumer microphone arrays (*Flow-HOA*, *SHB-AE*, `spherical-array-processing`).

- **Human-centered audio evaluation and expressive audio generation.** Designing structured perceptual evaluation benchmarks and controllable synthesis workflows for speech, singing, and video-to-audio generation (*TA-V2A*), informed by practical experience in **vocal performance**, **voice acting**, and **virtual singer tuning**.

If your interests align with these directions, I would be very glad to connect and explore collaboration.


<h1 id="news">News</h1>

{::nomarkdown}
<ul class="news-list">
  <li><span class="item-date">2026.12</span><span class="item-body">Our paper <a href="https://arxiv.org/abs/2609.23407">“OmniEcho: Audio-Visual Spatial Understanding for Omni-Modal Embodied Agents”</a> has been accepted to <strong>ICLR 2027</strong>.</span></li>
  <li><span class="item-date">2026.12</span><span class="item-body">Presented <a href="https://nips.cc/virtual/2026/poster/155515">“The World is Not Mono”</a> at <strong>NeurIPS 2026</strong> in Sydney (Poster #S2606), and released the <a href="https://github.com/Konoyo-014/TWNM">training/evaluation code</a>, <a href="https://huggingface.co/datasets/KonoyoBC/TWNM-FOA-Benchmark">benchmark</a>, <a href="https://huggingface.co/KonoyoBC/TWNM">checkpoints</a>, and <a href="https://huggingface.co/spaces/KonoyoBC/TWNM-FOA-Evaluator">online evaluator</a>.</span></li>
  <li><span class="item-date">2026.11</span><span class="item-body">Released our preprint <a href="https://arxiv.org/abs/2611.18112">“Any Channel Count, One Token Stream: Incorporating Spatial Audio Understanding and Reasoning into Large Audio-Language Models”</a> (SpheraAudio) together with the open-source <a href="https://github.com/Konoyo-014/SpheraQA">SpheraQA benchmark</a>.</span></li>
  <li><span class="item-date">2026.09</span><span class="item-body"><a href="https://arxiv.org/abs/2601.02954">“The World is Not Mono: Enabling Spatial Understanding in Large Audio-Language Models”</a> has been accepted to <strong>NeurIPS 2026</strong>.</span></li>
  <li><span class="item-date">2026.09</span><span class="item-body">Technical report <a href="https://arxiv.org/abs/2609.25611">“Qwen3.8-Omni: Towards Native Omni-Modal Agents”</a> and preprint <a href="https://arxiv.org/abs/2609.23407">“OmniEcho”</a> are available on arXiv.</span></li>
  <li><span class="item-date">2026.06</span><span class="item-body">Author versions of “Flow-HOA” and “SHB-AE” are available on arXiv as <a href="https://arxiv.org/abs/2606.04570">2606.04570</a> and <a href="https://arxiv.org/abs/2606.04584">2606.04584</a>; our <em>JAES</em> article is published in Vol. 74, Issue 6.</span></li>
  <li><span class="item-date">2026.03</span><span class="item-body">Paper “Flow-HOA: Generative Joint Optimization for Ambisonics Encoding via Flow Matching” accepted to <strong>AES Europe 2026</strong> (160th Convention).</span></li>
  <li><span class="item-date">2026.03</span><span class="item-body">Paper “Spherical Harmonic Beamforming-Based Ambisonics Encoding Method in Frequency and Time Domain” accepted to the <em>Journal of the Audio Engineering Society</em> (<strong>JAES</strong>).</span></li>
  <li><span class="item-date">2025.03</span><span class="item-body">Paper “SHB-AE: Spherical harmonic beamforming based Ambisonics encoding and upscaling method for smartphone microphone array” accepted to the 158th <strong>AES Europe 2025</strong> Convention proceedings.</span></li>
  <li><span class="item-date">2024.12</span><span class="item-body">Paper “TA-V2A: Textually Assisted Video-to-Audio Generation” accepted to <strong>ICASSP 2025</strong>.</span></li>
</ul>
{:/nomarkdown}


<h1 id="publications">Publications</h1>

{::nomarkdown}
<div class="paper-box">
  <div class="paper-box-image">
    <div>
      <div class="badge">ICLR 2027</div>
      <div class="paper-box-thumb"><img src="images/OmniEcho_overview.png" alt="OmniEcho and OmniEchoBench overview"></div>
    </div>
  </div>
  <div class="paper-box-text">
    <div class="paper-title"><a href="https://arxiv.org/abs/2609.23407">OmniEcho: Audio-Visual Spatial Understanding for Omni-Modal Embodied Agents</a></div>
    <div class="paper-authors">Ruixun Liu, Yuxuan Wang, Jiacheng Xie, <strong>Yuhuan You</strong>, Donghua Cai, Junming Lin, Xiong-Hui Chen, Zhifang Guo, Yunfei Chu, Qize Yang, Xize Cheng, Jin Xu, Yiwu Zhong</div>
    <div class="paper-venue"><strong>ICLR 2027</strong> (Accepted)</div>
    <div class="paper-links">
      <a href="https://arxiv.org/abs/2609.23407">arXiv</a>
      <a href="https://pku-value-lab.github.io/OmniEcho/">Project Page</a>
      <a href="https://github.com/PKU-VaLuE-Lab/OmniEcho">Code</a>
      <a href="https://huggingface.co/datasets/PKU-VaLuE-Lab/OmniEchoBench">Dataset</a>
      <a href="https://pku-value-lab.github.io/OmniEcho/leaderboard/">Leaderboard</a>
      <span class="show_paper_citations" data="32hFINYAAAAJ:R3hNpaxXUhUC"></span>
    </div>
    <p class="paper-summary">OmniEchoBench covers six tasks: 2,972 question-answer pairs over 197 real-world spatial audio-visual scenes and 900 sound-guided navigation samples from 30 environments. OmniEcho adds a first-order Ambisonics spatial encoder to a pretrained omni-modal model while retaining its semantic audio pathway, advancing spatial audio-visual perception and sound-guided navigation.</p>
  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image">
    <div>
      <div class="badge">NeurIPS 2026</div>
      <div class="paper-box-thumb"><img src="images/WorldNotMono_framework.png" alt="TWNM framework"></div>
    </div>
  </div>
  <div class="paper-box-text">
    <div class="paper-title"><a href="https://arxiv.org/abs/2601.02954">The World is Not Mono: Enabling Spatial Understanding in Large Audio-Language Models</a></div>
    <div class="paper-authors"><strong>Yuhuan You</strong>, Lai Wei, Tianshu Qu</div>
    <div class="paper-venue"><strong>NeurIPS 2026</strong> (Main Track, Poster)</div>
    <div class="paper-links">
      <a href="https://arxiv.org/abs/2601.02954">arXiv</a>
      <a href="https://openreview.net/forum?id=51hFveUNno">OpenReview</a>
      <a href="https://nips.cc/virtual/2026/poster/155515">NeurIPS</a>
      <a href="https://nips.cc/media/PosterPDFs/NeurIPS%202026/155515.png?open=1">Poster</a>
      <a href="https://slideslive.com/39092044">Talk</a>
      <a href="https://github.com/Konoyo-014/TWNM">Code</a>
      <a href="https://huggingface.co/datasets/KonoyoBC/TWNM-FOA-Benchmark">Benchmark</a>
      <a href="https://huggingface.co/KonoyoBC/TWNM">Checkpoints</a>
      <a href="https://huggingface.co/spaces/KonoyoBC/TWNM-FOA-Evaluator">Evaluator</a>
      <span class="show_paper_citations" data="32hFINYAAAAJ:hFOr9nPyWt4C"></span>
    </div>
    <p class="paper-summary">This work formulates a hierarchical audio scene analysis pipeline that extends large audio-language models from mono recognition to 3D spatial reasoning in complex acoustic scenes. It contributes a scalable 4-channel FOA simulation pipeline, a hybrid spatial-semantic architecture with four-stage progressive training (including SAPO), and a metadata-grounded benchmark spanning perception, relational integration, and cognitive reasoning.</p>
  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image">
    <div>
      <div class="badge badge--preprint">arXiv 2026</div>
      <div class="paper-box-thumb"><img src="images/SpheraAudio_overview.png" alt="SpheraAudio architecture overview"></div>
    </div>
  </div>
  <div class="paper-box-text">
    <div class="paper-title"><a href="https://arxiv.org/abs/2611.18112">Any Channel Count, One Token Stream: Incorporating Spatial Audio Understanding and Reasoning into Large Audio-Language Models</a></div>
    <div class="paper-authors"><strong>Yuhuan You</strong>, Wenxiang Guo, Zhifang Guo, Yuxuan Wang, Jin Xu</div>
    <div class="paper-venue"><strong>arXiv Preprint</strong> (2026)</div>
    <div class="paper-links">
      <a href="https://arxiv.org/abs/2611.18112">arXiv</a>
      <a href="https://github.com/Konoyo-014/SpheraQA">Code (SpheraQA)</a>
      <a href="https://modelscope.cn/datasets/Konoyo/SpheraQA">Dataset (ModelScope)</a>
      <span class="show_paper_citations" data="32hFINYAAAAJ:r0BpntZqJG4C"></span>
    </div>
    <p class="paper-summary">SpheraAudio handles recordings of arbitrary channel counts (mono, stereo, FOA, or higher-order multichannel arrays) within a single token stream by interleaving Spatial AuT tokens with AuT audio tokens under Spatial Multimodal RoPE (SMRoPE) and training explicit spatial chain-of-thought reasoning across three stages. We also release SpheraQA, containing 22,197 hierarchical spatial audio questions over 7,686 FOA recordings.</p>
  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image">
    <div>
      <div class="badge badge--preprint">Tech Report</div>
      <div class="paper-box-thumb"><img src="images/Qwen38_Omni_spatial_aut.png" alt="Qwen3.8-Omni Spatial AuT encoder"></div>
    </div>
  </div>
  <div class="paper-box-text">
    <div class="paper-title"><a href="https://arxiv.org/abs/2609.25611">Qwen3.8-Omni: Towards Native Omni-Modal Agents</a></div>
    <div class="paper-authors">Qwen Team (<strong>Yuhuan You</strong>: Contributor)</div>
    <div class="paper-venue"><strong>Technical Report</strong> (2026)</div>
    <div class="paper-links">
      <a href="https://arxiv.org/abs/2609.25611">arXiv</a>
      <a href="https://qwen.ai/blog?id=qwen3.8-omni-flash">Official Blog</a>
      <span class="show_paper_citations" data="32hFINYAAAAJ:j3f4tGmQtD8C"></span>
    </div>
    <p class="paper-summary">Technical report for Qwen3.8-Omni-Flash, a native omni-modal agentic foundation model spanning text, image, audio, and video with a sparse MoE backbone and 1M-token context. Incorporates a Spatial AuT encoder for multichannel spatial audio perception (such as FOA) interleaved with semantic audio tokens.</p>
  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image">
    <div>
      <div class="badge">AES Europe 2026</div>
      <div class="paper-box-thumb"><img src="images/Flow_HOA_frame.png" alt="Flow-HOA framework"></div>
    </div>
  </div>
  <div class="paper-box-text">
    <div class="paper-title"><a href="https://arxiv.org/abs/2606.04570">Flow-HOA: Generative Joint Optimization for Ambisonics Encoding via Flow Matching</a></div>
    <div class="paper-authors"><strong>Yuhuan You</strong>, Yufan Qian, Tianshu Qu, Bin Wang, Xueyang Lv</div>
    <div class="paper-venue"><strong>AES Europe 2026</strong> (160th Convention)</div>
    <div class="paper-links">
      <a href="https://arxiv.org/abs/2606.04570">arXiv</a>
      <a href="/files/Flow_HOA_AES_Europe_2026_author_version.pdf">Author PDF</a>
      <span class="show_paper_citations" data="32hFINYAAAAJ:HDshCWvjkbEC"></span>
    </div>
    <p class="paper-summary">Flow-HOA formulates HOA FIR filter design as a generative joint optimization problem, using conditional flow matching to refine a physics-informed prior under a composite perceptual objective spanning waveform, spectral, energy, and spatial fidelity. On a real sparse smartphone array, it surpasses the analytical ASM baseline in both objective signal/spatial metrics and subjective sound quality.</p>
  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image">
    <div>
      <div class="badge">JAES 2026</div>
      <div class="paper-box-thumb"><img src="images/JAES_SHBAE_methods_comparison.png" alt="JAES SHB-AE methods comparison"></div>
    </div>
  </div>
  <div class="paper-box-text">
    <div class="paper-title"><a href="https://doi.org/10.17743/jaes.2022.0275">Spherical Harmonic Beamforming-Based Ambisonics Encoding Method in Frequency and Time Domain</a></div>
    <div class="paper-authors"><strong>Yuhuan You</strong>, Yufan Qian, Tianshu Qu, Bin Wang, Xueyang Lv</div>
    <div class="paper-venue"><em>Journal of the Audio Engineering Society</em>, 74(6):417–429, 2026</div>
    <div class="paper-links">
      <a href="https://doi.org/10.17743/jaes.2022.0275">DOI</a>
      <a href="/files/SHB_AE_JAES_2026_author_version.pdf">Author PDF</a>
      <span class="show_paper_citations" data="32hFINYAAAAJ:TQgYirikUcIC"></span>
    </div>
    <p class="paper-summary">This paper generalizes SHB-AE into a unified signal-independent framework that reformulates Ambisonics encoding as beamforming and develops both a frequency-domain design with high-frequency compensation and a broadband time-domain FIR design, with comprehensive objective and subjective robustness evaluations on a real smartphone array.</p>
  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image">
    <div>
      <div class="badge">AES Europe 2025</div>
      <div class="paper-box-thumb"><img src="images/SHBAE_framework.png" alt="SHB-AE framework"></div>
    </div>
  </div>
  <div class="paper-box-text">
    <div class="paper-title"><a href="https://arxiv.org/abs/2606.04584">SHB-AE: Spherical harmonic beamforming based Ambisonics encoding and upscaling method for smartphone microphone array</a></div>
    <div class="paper-authors"><strong>Yuhuan You</strong>, Yufan Qian, Tianshu Qu, Bin Wang, Xueyang Lv</div>
    <div class="paper-venue"><strong>AES Europe 2025</strong> (158th Convention)</div>
    <div class="paper-links">
      <a href="https://arxiv.org/abs/2606.04584">arXiv</a>
      <a href="https://aes2.org/publications/elibrary-page/?id=22912">AES e-Library</a>
      <a href="/files/SHB_AE_AES_Europe_2025_author_version.pdf">Author PDF</a>
      <span class="show_paper_citations" data="32hFINYAAAAJ:RHpTSmoSYBkC"></span>
    </div>
    <p class="paper-summary">This AES proceedings paper introduced the core SHB-AE idea: using spherical-harmonic beamforming to enable Ambisonics encoding and order upscaling with a sparse, irregular smartphone microphone array under noisy and reverberant conditions.</p>
  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image">
    <div>
      <div class="badge">ICASSP 2025</div>
      <div class="paper-box-thumb"><img src="images/TA-V2A_framework.png" alt="TA-V2A framework"></div>
    </div>
  </div>
  <div class="paper-box-text">
    <div class="paper-title"><a href="https://doi.org/10.1109/ICASSP49660.2025.10887573">TA-V2A: Textually Assisted Video-to-Audio Generation</a></div>
    <div class="paper-authors"><strong>Yuhuan You</strong>, Xihong Wu, Tianshu Qu</div>
    <div class="paper-venue"><strong>ICASSP 2025</strong></div>
    <div class="paper-links">
      <a href="https://doi.org/10.1109/ICASSP49660.2025.10887573">IEEE Xplore</a>
      <a href="https://arxiv.org/abs/2503.10700">arXiv</a>
      <span class="show_paper_citations" data="32hFINYAAAAJ:hC7cP41nSMkC"></span>
    </div>
    <p class="paper-summary">TA-V2A introduces a textually assisted video-to-audio framework that aligns video, audio, and language features through contrastive pretraining and latent feature mixing, combining LLM-generated prompts, prompt refinement, and guided latent diffusion during inference.</p>
  </div>
</div>
{:/nomarkdown}


<h1 id="selected-projects">Selected Projects</h1>

- **DCASE / BioDCASE 2026 Multi-Task Research Program** *(2026)*: Led a five-task research program with 19 system variants (16 listed in official results), achieving **BioDCASE Task 3 system rank 2**, **BioDCASE Task 1 runner-up team standing** after deduplicating submissions, and **DCASE Task 4 team rank 6**.

- **[spherical-array-processing](https://github.com/Konoyo-014/spherical-array-processing)** *(2026 – Present · [PyPI v0.6.0](https://pypi.org/project/spherical-array-processing/))*: MIT-licensed Python toolkit spanning spherical-harmonic transforms and rotations, array simulation, fixed/adaptive beamforming, MUSIC/SRP/ESPRIT localization, Ambisonics encoding/decoding, binaural rendering, and room acoustics, with automated tests and CI.

- **[SpeakType](https://github.com/Konoyo-014/SpeakType)** *(2025 – Present · `v3.0.0`)*: Open-source on-device macOS voice input app using Qwen3-ASR and an optional local Ollama model, with push-to-talk dictation, streaming preview, adaptive hotword learning, context-aware refinement, and plugin hooks.


<h1 id="experience">Experience</h1>

{::nomarkdown}
<ul class="timeline-list">
  <li>
    <span class="item-date">2026.01 – Present</span>
    <span class="item-body"><strong>Research Intern</strong>, Alibaba Tongyi Lab, Qwen-Omni Team — Spatial audio understanding, reasoning, training, and evaluation for large audio-language and omni-modal foundation models (<em>Qwen3.8-Omni</em>, <em>SpheraAudio</em>, <em>OmniEcho</em>).</span>
  </li>
  <li>
    <span class="item-date">2024.12 – 2026.07</span>
    <span class="item-body"><strong>Graduate Research Assistant</strong>, Peking University &times; Beijing Xiaomi Mobile Software Co., Ltd. — Spatial audio Ambisonics encoding, upscaling, and rendering for sparse, irregular microphone arrays on smartphones, robots, and vehicles (<em>Flow-HOA</em>, <em>SHB-AE</em>).</span>
  </li>
</ul>
{:/nomarkdown}


<h1 id="education">Education</h1>

{::nomarkdown}
<ul class="timeline-list">
  <li>
    <span class="item-date">2024.09 – 2027.07</span>
    <span class="item-body"><strong>M.S. in Intelligence Science and Technology</strong>, School of Intelligence Science and Technology, Peking University (expected; Advisor: Prof. Tianshu Qu; research focus on hearing, speech, music, and multimodal spatial audio intelligence).</span>
  </li>
  <li>
    <span class="item-date">2020.09 – 2024.07</span>
    <span class="item-body"><strong>B.S. in Intelligence Science and Technology</strong>, Yuanpei College, Peking University — Graduated <em>summa cum laude</em> with honors as a member of the Turing Class.</span>
  </li>
</ul>
{:/nomarkdown}


<h1 id="honors-and-awards">Honors and Awards</h1>

{::nomarkdown}
<ul class="timeline-list">
  <li>
    <span class="item-date">2025.09</span>
    <span class="item-body"><strong>Graduate Special Academic Scholarship</strong>, Peking University</span>
  </li>
  <li>
    <span class="item-date">2020.09</span>
    <span class="item-body"><strong>Mingde Scholarship</strong>, Peking University</span>
  </li>
  <li>
    <span class="item-date">2020.09</span>
    <span class="item-body"><strong>Freshman First Class Scholarship</strong>, Peking University</span>
  </li>
  <li>
    <span class="item-date">2020.07</span>
    <span class="item-body"><strong>First Place in Hunan Province College Entrance Examination (Science)</strong></span>
  </li>
</ul>
{:/nomarkdown}

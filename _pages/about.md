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

[CV (PDF)](/files/Yuhuan_You_CV.pdf) &nbsp;·&nbsp; <a href="https://scholar.google.com/citations?user=32hFINYAAAAJ"><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations" alt="Google Scholar citations" style="vertical-align: middle;"></a>


<h1 id="research-focus">🔬 Research Focus</h1>

- **Embodied audio-visual 3D spatial understanding and active perception.** Combining multichannel spatial audio (FOA/HOA) with visual context so embodied agents can localize everyday sound sources, reason over 3D geometry, and navigate actively in dynamic scenes (*OmniEcho*, *TWNM*).

- **Spatial audio foundation models and auditory memory in LALMs.** Building unified multichannel spatial representations and studying how cross-time spatial auditory memory behaves and scales in large audio-language and omni-modal models (*SpheraAudio*, *Qwen3.8-Omni*, *ASA-LLM*).

- **Spatial audio signal processing and neural rendering.** Developing physics-informed and generative Ambisonics encoding, order upscaling, and binaural rendering methods for sparse, irregular consumer microphone arrays (*Flow-HOA*, *SHB-AE*, `spherical-array-processing`).

- **Human-centered audio evaluation and expressive audio generation.** Designing structured perceptual evaluation benchmarks and controllable synthesis workflows for speech, singing, and video-to-audio generation (*TA-V2A*), informed by practical experience in **vocal performance**, **voice acting**, and **virtual singer tuning**.

If your interests align with these directions, I would be very glad to connect and explore collaboration.


<h1 id="news">🔥 News</h1>
- *2026.12*: &nbsp;🎉🎉 Our paper ["OmniEcho: Audio-Visual Spatial Understanding for Omni-Modal Embodied Agents"](https://arxiv.org/abs/2609.23407) has been accepted to **ICLR 2027**!
- *2026.12*: &nbsp;🎤 Presented ["The World is Not Mono: Enabling Spatial Understanding in Large Audio-Language Models"](https://nips.cc/virtual/2026/poster/155515) at **NeurIPS 2026** in Sydney (Poster #S2606), and released the [training/evaluation code](https://github.com/Konoyo-014/TWNM), [benchmark](https://huggingface.co/datasets/KonoyoBC/TWNM-FOA-Benchmark), [checkpoints](https://huggingface.co/KonoyoBC/TWNM), and [online evaluator](https://huggingface.co/spaces/KonoyoBC/TWNM-FOA-Evaluator).
- *2026.11*: &nbsp;📄 Released our preprint ["Any Channel Count, One Token Stream: Incorporating Spatial Audio Understanding and Reasoning into Large Audio-Language Models"](https://arxiv.org/abs/2611.18112) (SpheraAudio) together with the open-source [SpheraQA benchmark](https://github.com/Konoyo-014/SpheraQA).
- *2026.09*: &nbsp;🎉🎉 Our paper ["The World is Not Mono: Enabling Spatial Understanding in Large Audio-Language Models"](https://arxiv.org/abs/2601.02954) has been accepted to **NeurIPS 2026**!
- *2026.09*: &nbsp;📄 Technical report ["Qwen3.8-Omni: Towards Native Omni-Modal Agents"](https://arxiv.org/abs/2609.25611) and preprint ["OmniEcho: Audio-Visual Spatial Understanding for Omni-Modal Embodied Agents"](https://arxiv.org/abs/2609.23407) are available on arXiv.
- *2026.06*: &nbsp;📄 Author versions of ["Flow-HOA"](https://arxiv.org/abs/2606.04570) and ["SHB-AE"](https://arxiv.org/abs/2606.04584) are available on arXiv; our *JAES* article is published in Vol. 74, Issue 6.
- *2026.03*: &nbsp;🎉🎉 Our paper ["Flow-HOA: Generative Joint Optimization for Ambisonics Encoding via Flow Matching"](https://arxiv.org/abs/2606.04570) has been accepted to **AES Europe 2026** (160th Convention)!
- *2026.03*: &nbsp;🎉🎉 Our paper ["Spherical Harmonic Beamforming-Based Ambisonics Encoding Method in Frequency and Time Domain"](https://doi.org/10.17743/jaes.2022.0275) has been accepted to the *Journal of the Audio Engineering Society* (**JAES**)!
- *2025.03*: &nbsp;🎉🎉 Our paper ["SHB-AE: Spherical harmonic beamforming based Ambisonics encoding and upscaling method for smartphone microphone array"](https://arxiv.org/abs/2606.04584) has been accepted to **AES Europe 2025** (158th Convention)!
- *2024.12*: &nbsp;🎉🎉 Our paper ["TA-V2A: Textually Assisted Video-to-Audio Generation"](https://doi.org/10.1109/ICASSP49660.2025.10887573) has been accepted to **ICASSP 2025**!


<h1 id="publications">📝 Publications</h1>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICLR 2027</div><div class="paper-box-thumb"><img src='images/OmniEcho_overview.png' alt="OmniEcho and OmniEchoBench overview"></div></div></div>
<div class='paper-box-text' markdown="1">

[OmniEcho: Audio-Visual Spatial Understanding for Omni-Modal Embodied Agents](https://arxiv.org/abs/2609.23407)

Ruixun Liu, Yuxuan Wang, Jiacheng Xie, **Yuhuan You**, Donghua Cai, Junming Lin, Xiong-Hui Chen, Zhifang Guo, Yunfei Chu, Qize Yang, Xize Cheng, Jin Xu, Yiwu Zhong

**Venue:** ICLR 2027 (Accepted). [arXiv](https://arxiv.org/abs/2609.23407) · [Project Page](https://pku-value-lab.github.io/OmniEcho/) · [Code](https://github.com/PKU-VaLuE-Lab/OmniEcho) · [Dataset](https://huggingface.co/datasets/PKU-VaLuE-Lab/OmniEchoBench) · [Leaderboard](https://pku-value-lab.github.io/OmniEcho/leaderboard/)<span class='show_paper_citations' data='32hFINYAAAAJ:R3hNpaxXUhUC'></span>

*OmniEchoBench covers six tasks: 2,972 question-answer pairs over 197 real-world spatial audio-visual scenes and 900 sound-guided navigation samples from 30 environments. OmniEcho adds a first-order Ambisonics spatial encoder to a pretrained omni-modal model while retaining its semantic audio pathway, advancing spatial audio-visual perception and sound-guided navigation.*

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">NeurIPS 2026</div><div class="paper-box-thumb"><img src='images/WorldNotMono_framework.png' alt="TWNM framework"></div></div></div>
<div class='paper-box-text' markdown="1">

[The World is Not Mono: Enabling Spatial Understanding in Large Audio-Language Models](https://arxiv.org/abs/2601.02954)

**Yuhuan You**, Lai Wei, Tianshu Qu

**Venue:** NeurIPS 2026 (Main Track, Poster). [arXiv](https://arxiv.org/abs/2601.02954) · [OpenReview](https://openreview.net/forum?id=51hFveUNno) · [NeurIPS](https://nips.cc/virtual/2026/poster/155515) · [Poster](https://nips.cc/media/PosterPDFs/NeurIPS%202026/155515.png?open=1) · [Talk](https://slideslive.com/39092044) · [Code](https://github.com/Konoyo-014/TWNM) · [Benchmark](https://huggingface.co/datasets/KonoyoBC/TWNM-FOA-Benchmark) · [Checkpoints](https://huggingface.co/KonoyoBC/TWNM) · [Evaluator](https://huggingface.co/spaces/KonoyoBC/TWNM-FOA-Evaluator)<span class='show_paper_citations' data='32hFINYAAAAJ:hFOr9nPyWt4C'></span>

*TWNM formulates a hierarchical audio scene analysis pipeline that extends large audio-language models from mono recognition to 3D spatial reasoning in complex acoustic scenes. It contributes a scalable 4-channel FOA simulation pipeline, a hybrid spatial-semantic architecture with four-stage progressive training (including SAPO), and a metadata-grounded benchmark spanning perception, relational integration, and cognitive reasoning.*

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arXiv 2026</div><div class="paper-box-thumb"><img src='images/SpheraAudio_overview.png' alt="SpheraAudio architecture overview"></div></div></div>
<div class='paper-box-text' markdown="1">

[Any Channel Count, One Token Stream: Incorporating Spatial Audio Understanding and Reasoning into Large Audio-Language Models](https://arxiv.org/abs/2611.18112)

**Yuhuan You**, Wenxiang Guo, Zhifang Guo, Yuxuan Wang, Jin Xu

**Preprint:** arXiv:2611.18112 (2026). [arXiv](https://arxiv.org/abs/2611.18112) · [Code (SpheraQA)](https://github.com/Konoyo-014/SpheraQA) · [Dataset (ModelScope)](https://modelscope.cn/datasets/Konoyo/SpheraQA)<span class='show_paper_citations' data='32hFINYAAAAJ:r0BpntZqJG4C'></span>

*SpheraAudio handles recordings of arbitrary channel counts (mono, stereo, FOA, or higher-order multichannel arrays) within a single token stream by interleaving Spatial AuT tokens with AuT audio tokens under Spatial Multimodal RoPE (SMRoPE) and training explicit spatial chain-of-thought reasoning across three stages. The work also releases SpheraQA, containing 22,197 hierarchical spatial audio questions over 7,686 FOA recordings.*

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Tech Report</div><div class="paper-box-thumb"><img src='images/Qwen38_Omni_spatial_aut.png' alt="Qwen3.8-Omni Spatial AuT encoder"></div></div></div>
<div class='paper-box-text' markdown="1">

[Qwen3.8-Omni: Towards Native Omni-Modal Agents](https://arxiv.org/abs/2609.25611)

Qwen Team (**Yuhuan You**: Contributor)

**Tech Report:** arXiv:2609.25611 (2026). [arXiv](https://arxiv.org/abs/2609.25611) · [Official Blog](https://qwen.ai/blog?id=qwen3.8-omni-flash)<span class='show_paper_citations' data='32hFINYAAAAJ:j3f4tGmQtD8C'></span>

*This technical report introduces Qwen3.8-Omni-Flash, a native omni-modal agentic foundation model spanning text, image, audio, and video with a sparse MoE backbone and 1M-token context. It incorporates a Spatial AuT encoder for multichannel spatial audio perception (such as FOA) interleaved with semantic audio tokens.*

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">AES Europe 2026</div><div class="paper-box-thumb"><img src='images/Flow_HOA_frame.png' alt="Flow-HOA framework"></div></div></div>
<div class='paper-box-text' markdown="1">

[Flow-HOA: Generative Joint Optimization for Ambisonics Encoding via Flow Matching](https://arxiv.org/abs/2606.04570)

**Yuhuan You**, Yufan Qian, Tianshu Qu, Bin Wang, Xueyang Lv

**Venue:** AES Europe 2026 (160th Convention). [arXiv](https://arxiv.org/abs/2606.04570) · [Author PDF](/files/Flow_HOA_AES_Europe_2026_author_version.pdf)<span class='show_paper_citations' data='32hFINYAAAAJ:HDshCWvjkbEC'></span>

*Flow-HOA formulates HOA FIR filter design as a generative joint optimization problem, using conditional flow matching to refine a physics-informed prior under a composite perceptual objective spanning waveform, spectral, energy, and spatial fidelity. On a real sparse smartphone array, it surpasses the analytical ASM baseline in both objective signal/spatial metrics and subjective sound quality.*

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">JAES 2026</div><div class="paper-box-thumb"><img src='images/JAES_SHBAE_methods_comparison.png' alt="JAES SHB-AE methods comparison"></div></div></div>
<div class='paper-box-text' markdown="1">

[Spherical Harmonic Beamforming-Based Ambisonics Encoding Method in Frequency and Time Domain](https://doi.org/10.17743/jaes.2022.0275)

**Yuhuan You**, Yufan Qian, Tianshu Qu, Bin Wang, Xueyang Lv

**Venue:** *Journal of the Audio Engineering Society*, 74(6):417–429, 2026. [DOI](https://doi.org/10.17743/jaes.2022.0275) · [Author PDF](/files/SHB_AE_JAES_2026_author_version.pdf)<span class='show_paper_citations' data='32hFINYAAAAJ:TQgYirikUcIC'></span>

*This paper generalizes SHB-AE into a unified signal-independent framework that reformulates Ambisonics encoding as beamforming and develops both a frequency-domain design with high-frequency compensation and a broadband time-domain FIR design, with comprehensive objective and subjective robustness evaluations on a real smartphone array.*

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">AES Europe 2025</div><div class="paper-box-thumb"><img src='images/SHBAE_framework.png' alt="SHB-AE framework"></div></div></div>
<div class='paper-box-text' markdown="1">

[SHB-AE: Spherical harmonic beamforming based Ambisonics encoding and upscaling method for smartphone microphone array](https://arxiv.org/abs/2606.04584)

**Yuhuan You**, Yufan Qian, Tianshu Qu, Bin Wang, Xueyang Lv

**Venue:** AES Europe 2025 (158th Convention). [arXiv](https://arxiv.org/abs/2606.04584) · [AES e-Library](https://aes2.org/publications/elibrary-page/?id=22912) · [Author PDF](/files/SHB_AE_AES_Europe_2025_author_version.pdf)<span class='show_paper_citations' data='32hFINYAAAAJ:RHpTSmoSYBkC'></span>

*This paper introduces the core SHB-AE method, which uses spherical-harmonic beamforming to enable Ambisonics encoding and order upscaling on a sparse, irregular smartphone microphone array under noisy and reverberant conditions.*

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICASSP 2025</div><div class="paper-box-thumb"><img src='images/TA-V2A_framework.png' alt="TA-V2A framework"></div></div></div>
<div class='paper-box-text' markdown="1">

[TA-V2A: Textually Assisted Video-to-Audio Generation](https://doi.org/10.1109/ICASSP49660.2025.10887573)

**Yuhuan You**, Xihong Wu, Tianshu Qu

**Venue:** ICASSP 2025. [IEEE Xplore](https://doi.org/10.1109/ICASSP49660.2025.10887573) · [arXiv](https://arxiv.org/abs/2503.10700)<span class='show_paper_citations' data='32hFINYAAAAJ:hC7cP41nSMkC'></span>

*TA-V2A introduces a textually assisted video-to-audio framework that aligns video, audio, and language features through contrastive pretraining and latent feature mixing, combining LLM-generated prompts, prompt refinement, and guided latent diffusion during inference.*

</div>
</div>


<h1 id="selected-projects">🛠️ Selected Projects</h1>
- **DCASE / BioDCASE 2026 Multi-Task Research Program** (*2026*): Led a five-task research program with 19 system variants (16 listed in official results), achieving **BioDCASE Task 3 system rank 2**, **BioDCASE Task 1 runner-up team standing** after deduplicating submissions, and **DCASE Task 4 team rank 6**.
- **[spherical-array-processing](https://github.com/Konoyo-014/spherical-array-processing)** (*2026 – Present*, [PyPI v0.6.0](https://pypi.org/project/spherical-array-processing/)): Developed an MIT-licensed Python toolkit spanning spherical-harmonic transforms and rotations, array simulation, fixed/adaptive beamforming, MUSIC/SRP/ESPRIT localization, Ambisonics encoding/decoding, binaural rendering, and room acoustics, with automated tests and CI.
- **[SpeakType](https://github.com/Konoyo-014/SpeakType)** (*2025 – Present*, `v3.0.0`): Built an open-source on-device macOS voice input app using Qwen3-ASR and an optional local Ollama model, with push-to-talk dictation, streaming preview, adaptive hotword learning, context-aware refinement, and plugin hooks.


<h1 id="experience">💻 Experience</h1>
- *2026.01 – Present*, **Research Intern**, Alibaba Tongyi Lab (Qwen-Omni Team) — Spatial audio understanding, reasoning, training, and evaluation for large audio-language and omni-modal foundation models (*Qwen3.8-Omni*, *SpheraAudio*, *OmniEcho*).
- *2024.12 – 2026.07*, **Graduate Research Assistant**, Peking University × Beijing Xiaomi Mobile Software Co., Ltd. — Spatial audio Ambisonics encoding, upscaling, and rendering for sparse, irregular microphone arrays on smartphones, robots, and vehicles (*Flow-HOA*, *SHB-AE*).


<h1 id="education">📖 Education</h1>
- *2024.09 – 2027.07 (expected)*, **M.S. in Intelligence Science and Technology**, School of Intelligence Science and Technology, Peking University — Advisor: Prof. Tianshu Qu; research focus on hearing, speech, music, and multimodal spatial audio intelligence.
- *2020.09 – 2024.07*, **B.S. in Intelligence Science and Technology**, Yuanpei College, Peking University — Graduated *summa cum laude* with honors as a member of the Turing Class.


<h1 id="honors-and-awards">🎖 Honors and Awards</h1>
- *2025.09*, **Graduate Special Academic Scholarship**, Peking University.
- *2020.09*, **Mingde Scholarship**, Peking University.
- *2020.09*, **Freshman First Class Scholarship**, Peking University.
- *2020.07*, **First Place in Hunan Province College Entrance Examination (Science)**, Hunan Province.

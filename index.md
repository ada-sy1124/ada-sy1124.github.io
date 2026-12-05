---
layout: home
lang: en
title: Siyuan Yuan
description: "Siyuan Yuan — visual and spatial reasoning, multi-agent collaboration, and explainable AI."
role: Environmental Data Science and Machine Learning
affiliation: Imperial College London
email: sy1124@ic.ac.uk
photo: assets/siyuan-yuan.jpg
links:
  - label: GitHub
    url: https://github.com/ada-sy1124
footer: Siyuan Yuan
---

<!-- 这是网页的正文。可以自由增加、删除、重命名或移动任何栏目。
     ## 是栏目标题，### 是条目标题；[显示文字](地址) 是链接。
     上方两行 --- 之间是姓名、邮箱、照片等基本信息。 -->

I am studying Environmental Data Science and Machine Learning at Imperial College London. My research focuses on visual and spatial reasoning in large multimodal models, reliable multi-agent collaboration, and explainable AI. Previously, I worked as a GIS Developer at Sinosoft and studied Geographic Information Science at Jilin University.

## Research Interests

- Visual and spatial reasoning in large multimodal models
- Multi-agent collaboration and reliable tool use
- Explainable AI and visual attribution
- Understanding and predicting human intent with large language models

## Research Manuscripts

### SpatialCrew: Multi-Agent Framework for Reliable Tool-Augmented Spatial Reasoning

*Research manuscript.*

A multi-agent framework that coordinates perception, geometry, and temporal specialists through Write–Execute–Verify–Adjust (WEVA) loops. It combines local verification with cross-domain consistency checks to reduce the propagation of intermediate tool errors in spatial reasoning.

[PDF](SpatialCrew.pdf) · [Code](https://github.com/ada-sy1124/SpatialCrew)

### What Visual Evidence Guides Geolocation in Large Vision-Language Models?

**Siyuan Yuan** · *Research manuscript, December 2026. Work in progress.*

GeoTRACE identifies visual evidence that supports image geolocation by relating token-level response support to the geographic consistency of predictions under visual perturbations. The resulting signals guide image-region attribution and the evaluation of explanation quality.

[PDF](GeoTRACE.pdf) · [Code](https://github.com/ada-sy1124/GeoTRACE)

### EVRR: Explicit Virtual-Region Reasoning for Multi-Entity Visual Grounding in Remote-Sensing Images

**Siyuan Yuan** · *Research report, December 2026. Journal extension in progress.*

EVRR introduces explicit virtual regions as intermediate spatial representations for grounding complex language instructions in remote-sensing imagery. It combines supervised fine-tuning with GRPO process rewards for planning, localization, and spatial consistency; performance varies across model backbones.

[PDF](EVRR.pdf) · [Code](https://github.com/ada-sy1124/EVRR)

## Education

### Imperial College London

*Environmental Data Science and Machine Learning* — September 2025 – December 2026 (expected).

### Jilin University

*Geographic Information Science* — September 2020 – June 2024. GPA: 87.55/100.

## Professional Experience

### Sinosoft Co., Ltd.

GIS Developer · August 2024 – April 2025

## Selected Projects

### Multimodal Visual Chain-of-Thought for Path Planning

*Ada Lovelace Lab & Google, Imperial College London*

Built an interleaved text-and-image maze dataset and fine-tuned Anole-7B-v0.1 for logic–action–vision reasoning, including a task-specific image decoder and a joint training loss. Maze path-planning accuracy increased from 75.86% to 80.56%.

[Code](https://github.com/ada-sy1124/MVoT/tree/main)

### Reasoning Alignment for Multimodal Investment Decision-Making

*Ada Lovelace Lab, Imperial College London*

Developed a Qwen3-VL-8B training framework for restaurant prosperity prediction using Yelp data. Composite rewards and two-stage logical verification target sentiment-driven pseudo-reasoning; the GRPO stage achieved 83.2% prediction accuracy.

[Code](https://github.com/ada-sy1124/Multi-model-LLM-for-Restaurant-Prosperity-Prediction)

### Spatiotemporal Forecasting of Thunderstorm Radar Imagery

*Ada Lovelace Lab, Imperial College London*

Combined a lightweight CNN encoder–decoder with a Transformer temporal module to forecast radar imagery from multimodal sensor sequences covering 800 thunderstorm events. The project addresses image blurring and spatial drift over longer forecast horizons.

[Code](https://github.com/ada-sy1124/Spatial-Temporal-Prediction-of-Storm)

### Real-Time Wildfire Data Fusion and Assimilation

*Jilin GaoFen Institute of Remote Sensing Applications*

Combined PCA-based dimensionality reduction with Kalman-filter-based data assimilation and L-curve noise-weight selection. On observations of the Ferguson wildfire, the framework reduced MSE by 57.36% relative to simulation-only predictions, with end-to-end fusion and reconstruction taking less than 16 ms.

### Long-Term Land-Use Change in Northeast China

*Jilin University*

Integrated geospatial and socioeconomic features in a GCN–LSTM model to study land-use change at five-year intervals under the RCP4.5 scenario. Historical hindcasting achieved 86.5% overall accuracy and a Kappa coefficient of 0.81.

## Technical Skills

- **Programming:** Python, C++, JavaScript
- **Frameworks and tools:** MS-Swift, VeRL, LangChain, ArcGIS, ENVI
- **Methods:** supervised fine-tuning, reinforcement-learning alignment, chain-of-thought optimization, multimodal dataset construction, and geospatial modelling

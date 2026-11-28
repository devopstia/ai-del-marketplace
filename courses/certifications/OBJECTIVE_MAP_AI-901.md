# Objective map: AI-901 (Microsoft Azure AI Fundamentals (AI-901))

Official sources (checked 2026-11-28; objectives quoted briefly for mapping only, read the full guide on the official site):
- https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901

**29 official objectives.** Against DEL's existing content: 5 covered by recorded lessons, 2 partly covered, 2 covered by approved planned lessons, 20 gaps. The prep course teaches every one (last column).

| Domain | Weight | Objectives | Covered | Partly | Planned | Gap |
|---|---|---|---|---|---|---|
| D1 Identify AI concepts and capabilities | 40–45% | 14 | 3 | 1 | 0 | 10 |
| D2 Implement AI solutions by using Microsoft Foundry | 55–60% | 15 | 2 | 1 | 2 | 10 |

| Id | Official objective (short quote) | Status | Existing / planned lessons | What is missing | Taught in the prep course by |
|---|---|---|---|---|---|
| 1.1.1 | Describe considerations for fairness in an AI solution | gap | — | Microsoft's six responsible AI principles, one by one | `47-prep-ai-901/04-p901-responsible-ai-principles` |
| 1.1.2 | Describe considerations for reliability and safety in an AI solution | gap | — | Microsoft's six responsible AI principles, one by one | `47-prep-ai-901/04-p901-responsible-ai-principles` |
| 1.1.3 | Describe considerations for privacy and security in an AI solution | gap | — | Microsoft's six responsible AI principles, one by one | `47-prep-ai-901/04-p901-responsible-ai-principles` |
| 1.1.4 | Describe considerations for inclusiveness in an AI solution | gap | — | Microsoft's six responsible AI principles, one by one | `47-prep-ai-901/04-p901-responsible-ai-principles` |
| 1.1.5 | Describe considerations for transparency in an AI solution | gap | — | Microsoft's six responsible AI principles, one by one | `47-prep-ai-901/04-p901-responsible-ai-principles` |
| 1.1.6 | Describe considerations for accountability in an AI solution | gap | — | Microsoft's six responsible AI principles, one by one | `47-prep-ai-901/04-p901-responsible-ai-principles` |
| 1.2.1 | Describe how generative AI models work | covered (recorded) | `02-ai-foundations/01-tm1-big-words`<br>`02-ai-foundations/03-tm3-model-words`<br>`02-ai-foundations/04-tm4-talking-to-a-model` | — | `02-ai-foundations/01-tm1-big-words`<br>`02-ai-foundations/03-tm3-model-words` |
| 1.2.2 | Identify an appropriate AI model, based on capabilities | covered (recorded) | `17-cloud-ai/03-choosing-ai-service`<br>`17-cloud-ai/11-azure-ai-foundry-explained` | — | `02-ai-foundations/03-tm3-model-words`<br>`17-cloud-ai/03-choosing-ai-service` |
| 1.2.3 | Identify appropriate model deployment options and configuration parameters | covered (recorded) | `16-cloud-labs/03-azure-foundry-model-live`<br>`02-ai-foundations/04-tm4-talking-to-a-model` | — | `16-cloud-labs/03-azure-foundry-model-live` |
| 1.3.1 | Identify scenarios for common AI workloads, including generative and agentic AI, text analysis, speech, computer vision, and information extraction | partly covered | `17-cloud-ai/02-azure-ai-services-map` | speech, vision and information extraction scenarios | `47-prep-ai-901/05-p901-ai-workloads` |
| 1.3.2 | Describe common text analysis techniques, including keyword extraction, entity detection, sentiment analysis, and summarization | gap | — | keyword extraction, entities, sentiment, summarization | `47-prep-ai-901/05-p901-ai-workloads` |
| 1.3.3 | Identify features and capabilities of speech recognition and speech synthesis | gap | — | speech recognition and synthesis | `47-prep-ai-901/05-p901-ai-workloads` |
| 1.3.4 | Identify features and capabilities of computer vision and image-generation models | gap | — | computer vision and image generation | `47-prep-ai-901/06-p901-vision-extraction-concepts` |
| 1.3.5 | Identify techniques to extract information from text, images, audio, and videos | gap | — | extraction from text, images, audio, video | `47-prep-ai-901/06-p901-vision-extraction-concepts` |
| 2.1.1 | Create effective system and user prompts for generative AI models | covered (recorded) | `02-ai-foundations/04-tm4-talking-to-a-model`<br>`16-cloud-labs/05-foundry-chat-live` | — | `02-ai-foundations/04-tm4-talking-to-a-model`<br>`47-prep-ai-901/07-p901-system-user-prompts` |
| 2.1.2 | Deploy a model and interact with it in the Foundry portal | covered (recorded) | `16-cloud-labs/03-azure-foundry-model-live` | — | `47-prep-ai-901/07-p901-system-user-prompts` |
| 2.1.3 | Create a lightweight chat client application by using the Foundry SDK | partly covered | `16-cloud-labs/05-foundry-chat-live` | the Foundry SDK specifically | `47-prep-ai-901/08-p901-foundry-sdk-chat` |
| 2.1.4 | Create and test a single-agent solution in the Foundry portal | covered by a planned lesson | `45-aiops-azure/04-aiz-agent-runtime` | — | `47-prep-ai-901/09-p901-foundry-agent` |
| 2.1.5 | Create a lightweight client application for an agent | covered by a planned lesson | `45-aiops-azure/04-aiz-agent-runtime`<br>`45-aiops-azure/06-aiz-agent-tools-cloud` | — | `47-prep-ai-901/09-p901-foundry-agent` |
| 2.2.1 | Build a lightweight application that includes text analysis | gap | — | text analysis app | `47-prep-ai-901/10-p901-text-analysis-app` |
| 2.2.2 | Respond to spoken prompts by using a deployed multimodal model | gap | — | spoken prompts with a multimodal model | `47-prep-ai-901/11-p901-speech` |
| 2.2.3 | Build a lightweight application by using Azure Speech in Foundry Tools | gap | — | Azure Speech | `47-prep-ai-901/11-p901-speech` |
| 2.3.1 | Interpret visual input in prompts by using a deployed multimodal model | gap | — | visual input in prompts | `47-prep-ai-901/12-p901-vision` |
| 2.3.2 | Create new visual outputs by using generative models | gap | — | image generation | `47-prep-ai-901/12-p901-vision` |
| 2.3.3 | Build a lightweight application that includes vision capabilities | gap | — | vision app | `47-prep-ai-901/12-p901-vision` |
| 2.4.1 | Extract information from documents and forms by using Azure Content Understanding in Foundry Tools | gap | — | Content Understanding: documents and forms | `47-prep-ai-901/13-p901-content-understanding` |
| 2.4.2 | Extract information from images by using Content Understanding | gap | — | Content Understanding: images | `47-prep-ai-901/13-p901-content-understanding` |
| 2.4.3 | Extract information from audio and video by using Content Understanding | gap | — | Content Understanding: audio and video | `47-prep-ai-901/13-p901-content-understanding` |
| 2.4.4 | Build a lightweight application with information extraction capabilities by using Content Understanding | gap | — | extraction app | `47-prep-ai-901/14-p901-extraction-app` |

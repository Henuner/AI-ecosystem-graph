---
license: apache-2.0
task_categories:
- text-to-image
language:
- en
tags:
- art
- novelai
- nai
- example
- sample
- comparison
- stable-diffusion
- stable-diffusion-xl
size_categories:
- 10K<n<100K
viewer: false
---

2024-01-13 - I have regenerated all the samples with the following changes:
- Artist tag in position two.
- Replace all underscores in artists tags with spaces when inserting into prompt.
- Scale to 5.3 for consistency.
- Adjust prompts for better overall quality and consistency.
- Generated after NAI fixed a bug where tokens in certain positions were being ignored.

This is a repository of 15,000 SFW samples of artist tags generated using the NovelAI v3 anime image model. 

For those that prefer it, a zip of the images can be found at https://huggingface.co/datasets/deus-ex-machina/novelai-anime-v3-artist-comparison/blob/zip/images.zip

These were selected by post count from Danbooru for all artist tags with greater than 94 posts.

Sample Prompt and Settings (with merunyaa as the selected artist tag in this case)

NOTE: When inserting artist tags into the prompts, I replace all underscores with spaces, as this can effect the results noticeably.

Positive

``{patchouli knowledge}, merunyaa, solo, standing, upper body, garden, looking at viewer, facing viewer, pink dress, purple eyes, holding book, best quality, amazing quality, very aesthetic, absurdres``

Negative / Undesired Content

``lowres, {bad}, fewer, extra, missing, worst quality, bad quality, jpeg artifacts, scan artifacts, unfinished, displeasing, chromatic aberration, artistic error, [abstract], @_@, heart-shaped pupils, lineart, sketch, nude, cleavage, panties, nipples, topless``

Settings

``steps: 28, height: 1216, width: 832, scale: 5.3, uncond_scale: 1.0, cfg_rescale: 0.0, seed: 3415329165, n_samples: 1, hide_debug_overlay: False, noise_schedule: native, sampler: k_euler_ancestral, controlnet_strength: 1.0, controlnet_model: None, dynamic_thresholding: False, dynamic_thresholding_percentile: 0.999, dynamic_thresholding_mimic_scale: 10.0, sm: False, sm_dyn: False, skip_cfg_below_sigma: 0.0, lora_unet_weights: None, lora_clip_weights: None``
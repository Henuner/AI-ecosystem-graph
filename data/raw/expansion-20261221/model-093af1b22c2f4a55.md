---
license: other
license_name: flux-non-commercial-license
license_link: https://huggingface.co/black-forest-labs/FLUX.2-klein-9B/blob/main/LICENSE.md
tags:
- comfyui
- diffusion-single-file
base_model:
- black-forest-labs/FLUX.2-klein-9B
pipeline_tag: text-to-image
---

# UltraTex

Repackaged model files for ComfyUI.

Original model repositories: 

- https://www.modelscope.ai/models/Yibo-Zhang/UltraTex
- https://huggingface.co/black-forest-labs/FLUX.2-klein-9B


Place the files in the following folders:

```
📂 ComfyUI/
├── 📂 models/
│   ├── 📂 diffusion_models/
│   │   ├── flux-2-klein-base-9b_bf16.safetensors
│   │   └── flux-2-klein-base-9b_int8_convrot.safetensors
│   ├── 📂 embeddings/
│   │   └── flux-2-klein-9b_empty_prompt.safetensors
│   ├── 📂 loras/
│   │   ├── flux-2-klein-9b_distill_lora_avg_rank_345_bf16.safetensors
│   │   ├── ultratex_flux2_klein_9b_albedo_lora_bf16.safetensors
│   │   └── ultratex_flux2_klein_9b_metallic_roughness_lora_bf16.safetensors
│   ├── 📂 vae/
│   │   ├── flux2-vae.safetensors
│   │   └── ultratex_flux2_vae.safetensors
```

## Workflows

<table>
<thead>
<tr><th align="center" valign="middle" style="text-align:center;vertical-align:middle">Workflow</th><th colspan="2" align="center" valign="middle" style="text-align:center;vertical-align:middle">Thumb</th></tr>
</thead>
<tbody>
<tr><td align="center" valign="middle" style="text-align:center;vertical-align:middle"><a href="https://github.com/Comfy-Org/workflow_templates/blob/main/templates/3d_ultratex_texture_3d_model.json">UltraTex: Texture a 3D Model</a></td><td align="center" valign="middle" style="text-align:center;vertical-align:middle"><a href="https://github.com/Comfy-Org/workflow_templates/blob/main/templates/3d_ultratex_texture_3d_model.json"><img src="https://raw.githubusercontent.com/Comfy-Org/workflow_templates/main/templates/3d_ultratex_texture_3d_model-2.webp" width="200" height="200" alt="UltraTex: Texture a 3D Model"></a><div align="center">Before</div></td><td align="center" valign="middle" style="text-align:center;vertical-align:middle"><a href="https://github.com/Comfy-Org/workflow_templates/blob/main/templates/3d_ultratex_texture_3d_model.json"><img src="https://raw.githubusercontent.com/Comfy-Org/workflow_templates/main/templates/3d_ultratex_texture_3d_model-1.webp" width="200" height="200" alt="UltraTex: Texture a 3D Model"></a><div align="center">After</div></td></tr>
</tbody>
</table>

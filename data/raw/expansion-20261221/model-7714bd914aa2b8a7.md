---
license: other
license_name: flux-1-dev-non-commercial-license
license_link: https://huggingface.co/black-forest-labs/FLUX.1-Krea-dev/blob/main/LICENSE.md
tags:
- comfyui
- diffusion-single-file
base_model:
- black-forest-labs/FLUX.1-Krea-dev
pipeline_tag: text-to-image
---

# FLUX.1-Krea-dev

Repackaged model files for ComfyUI.

Original model repository: https://huggingface.co/black-forest-labs/FLUX.1-Krea-dev

Place the files in the following folders:

```
📂 ComfyUI/
├── 📂 models/
│   ├── 📂 diffusion_models/
│   │   └── flux1-krea-dev_fp8_scaled.safetensors
```

---

fp8 scaled version of the official krea Flux finetune released by BFL.

All diffusion model files in this repo are licensed the same as the ones in the original repo: https://huggingface.co/black-forest-labs/FLUX.1-Krea-dev

The files in this repo are best used with [ComfyUI](https://github.com/comfyanonymous/ComfyUI) using the [Flux examples](https://comfyanonymous.github.io/ComfyUI_examples/flux/).

## Workflows

<table>
<thead>
<tr><th align="center" valign="middle" style="text-align:center;vertical-align:middle">Workflow</th><th colspan="2" align="center" valign="middle" style="text-align:center;vertical-align:middle">Thumb</th></tr>
</thead>
<tbody>
<tr><td align="center" valign="middle" style="text-align:center;vertical-align:middle"><a href="https://github.com/Comfy-Org/workflow_templates/blob/main/templates/flux1_krea_dev.json">Flux.1 Krea Dev</a></td><td colspan="2" align="center" valign="middle" style="text-align:center;vertical-align:middle"><a href="https://github.com/Comfy-Org/workflow_templates/blob/main/templates/flux1_krea_dev.json"><img src="https://raw.githubusercontent.com/Comfy-Org/workflow_templates/main/templates/flux1_krea_dev-1.webp" width="200" height="200" alt="Flux.1 Krea Dev"></a></td></tr>
</tbody>
</table>
---
dataset_info:
  features:
  - name: quality_prompt
    dtype: string
  - name: category
    dtype: string
  - name: subcategory
    dtype: string
  - name: style_prompt
    dtype: string
  - name: simplified_prompt
    dtype: string
  - name: __index_level_0__
    dtype: int64
  - name: grouped_model_name
    sequence: string
  - name: prompt
    dtype: string
  - name: distilabel_metadata
    struct:
    - name: raw_input_image_gen_quality_dev
      struct:
      - name: prompt
        dtype: string
    - name: raw_input_image_gen_quality_sd
      struct:
      - name: prompt
        dtype: string
    - name: raw_input_image_gen_simplified_dev
      struct:
      - name: prompt
        dtype: string
    - name: raw_input_image_gen_simplified_sd
      struct:
      - name: prompt
        dtype: string
    - name: raw_output_image_gen_quality_dev
      struct:
      - name: image
        dtype: string
    - name: raw_output_image_gen_quality_sd
      struct:
      - name: image
        dtype: string
    - name: raw_output_image_gen_simplified_dev
      struct:
      - name: image
        dtype: string
    - name: raw_output_image_gen_simplified_sd
      struct:
      - name: image
        dtype: string
  - name: image_quality_dev
    dtype: image
  - name: image_simplified_dev
    dtype: image
  - name: image_quality_sd
    dtype: image
  - name: image_simplified_sd
    dtype: image
  splits:
  - name: cleaned
    num_bytes: 11760355250.5
    num_examples: 8667
  download_size: 11739570585
  dataset_size: 11760355250.5
configs:
- config_name: default
  data_files:
  - split: cleaned
    path: data/cleaned-*
license: apache-2.0
task_categories:
- text-to-image
- image-to-text
language:
- en
pretty_name: Open Image Preferences
size_categories:
- 1K<n<10K
tags:
- preference
- vlm
- flux
- stable-diffusion
- synthetic
- distilabel
---

# Open Image Preferences

<style>
.row {
    display: flex;
    justify-content: space-between;
    width: 100%;
}
#container {
    display: flex;
    flex-direction: column;
    font-family: Arial, sans-serif;
    width: 98%
}
.prompt {
    margin-bottom: 10px;
    font-size: 16px;
    line-height: 1.4;
    color: #333;
    background-color: #f8f8f8;
    padding: 10px;
    border-radius: 5px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
.image-container {
    display: flex;
    gap: 10px;
}
.column {
    flex: 1;
    position: relative;
}
img {
    max-width: 100%;
    height: auto;
    display: block;
}
.image-label {
    position: absolute;
    top: 10px;
    right: 10px;
    background-color: rgba(255, 255, 255, 0.7);
    color: black;
    padding: 5px 10px;
    border-radius: 5px;
    font-weight: bold;
}
</style>

<div class="row">
<div class="column">
  <div id="container">
      <div class="prompt"><strong>Prompt:</strong> Anime-style concept art of a Mayan Quetzalcoatl biomutant, dystopian world, vibrant colors, 4K.</div>
      <div class="image-container">
          <div class="column">
              <img src="https://huggingface.co/datasets/data-is-better-together/open-image-preferences-v1/resolve/main/image_simplified_sd/1258.jpg">
              <div class="image-label">Image 1</div>
          </div>
          <div class="column">
              <img src="https://huggingface.co/datasets/data-is-better-together/open-image-preferences-v1/resolve/main/image_simplified_dev/1258.jpg">
              <div class="image-label">Image 2</div>
          </div>
      </div>
  </div>
</div>
<div class="column">

  <div id="container">
      <div class="prompt"><strong>Prompt:</strong> 8-bit pixel art of a blue knight, green car, and glacier landscape in Norway, fantasy style, colorful and detailed.</div>
      <div class="image-container">
          <div class="column">
              <img src="https://huggingface.co/datasets/data-is-better-together/open-image-preferences-v1/resolve/main/image_simplified_dev/1210.jpg">
              <div class="image-label">Image 1</div>
          </div>
          <div class="column">
              <img src="https://huggingface.co/datasets/data-is-better-together/open-image-preferences-v1/resolve/main/image_simplified_sd/1210.jpg">
              <div class="image-label">Image 2</div>
          </div>
      </div>
  </div>
</div>
</div>

- **Goal**: This project aims to create 10K text-to-image preference pairs. These pairs can be used to evaluate the performance of image generation models across a wide variety of common image categories, based on prompt with varying levels of difficulty.
- **How**: We use the prompts from [fal/imgsys-results](https://huggingface.co/datasets/fal/imgsys-results), these prompts are evolved based on complexity and quality for various image categories. We then asked the community to annotate the preference between two generated images for each prompt.
- **Result**: We achieved to annotate 10K preference pairs. You can take a look at the resulting dataset [here](https://huggingface.co/datasets/data-is-better-together/open-image-preferences-v1-results).
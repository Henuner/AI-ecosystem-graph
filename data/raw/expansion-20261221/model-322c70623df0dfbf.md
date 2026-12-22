---
license: apache-2.0
datasets:
- HuggingFaceH4/ultrachat_200k
- OpenDataArena/ODA-Mixture-100k
language:
- sr
pipeline_tag: text-generation
library_name: transformers
tags:
- srpski
- generativni
- model
- qa
- summarization
- translation
- reasoning
base_model:
- procesaur/Vrabac2-GPT
---

<img src="vrabac-cover.svg" class="cover">

# Vrabac2

- Virtualni AI asistent, **900 miliona parametara**.
- Prošireni vokabular tokenizatora za sprski jezik (novih 50.000 tokena) omogućava **30% brže** obučavanje i inferenciju, kao i bolje poravnanje modela sa našim jezikom.
- **[SRNA tokenizator]**(https://huggingface.co/procesaur/Srna_tokenizer), sa podrškom za automatsko preslovljavanje, omogućava modelu **ujednačeniju upotrebu ćirilice i latinice**, koja se sada obrađuju u istom vektorskom prostoru.
- Razmišlja, čita, piše, sažima, analizira zadati tekst i odgovara na pitanja.
- Zasnovan na **Vrabac2-GPT** modelu i **Qwen3.5** arhitekturi.
- Obučavan na eksperimentalnom SFT skupu.
- Iako ograničen svojom veličinom, pruža značajna unapređenja u čitanju i pisanju srpskog jeziku u odnosu na Qwen3.5-0.8.

## Usage / Upotreba

```python
from transformers import AutoTokenizer, AutoModelForCausalLM
model_id = "procesaur/Vrabac2"
tokenizer = AutoTokenizer.from_pretrained(model_id, trust_remote_code=True)
model = AutoModelForCausalLM.from_pretrained(model_id, device_map="auto")
messages = [
    {"role": "system", "content": "Ти си АИ асистент који одговара на природном српском језику, у скаладу са српском културном традицијом."},
    {"role": "user", "content": "Ког датума славимо Никољдан?"},
]
inputs = tokenizer.apply_chat_template(
	messages,
	add_generation_prompt=True,
    enable_thinking=False,
	tokenize=True,
	return_dict=True,
	return_tensors="pt",
).to(model.device)

outputs = model.generate(**inputs, max_new_tokens=128)
print(tokenizer.decode(outputs[0][inputs["input_ids"].shape[-1]:]))
```

```python
Nikoljdan se slavi 1. јула.
```


<div class="inline-flex flex-col avatar-cont">
  <div class="avatar-title">Autor</div>
  <a href="https://huggingface.co/procesaur">  
    <div class="flex">
        <div class="avatar-cover"
          style="background-image: url(&#39;https://cdn-uploads.huggingface.co/production/uploads/1673534533167-63bc254fb8c61b8aa496a39b.jpeg?w=200&h=200&f=face&#39;)">
        </div>
    </div>
    <div class="avatar-name">Mihailo Škorić</div>
    <div class="avatar-handle">@procesaur</div>
  </a>
</div>

<div class="inline-flex flex-col avatar-cont">
  <div class="avatar-title">Računarski resursi</div>
  <a href="https://tesla.rgf.bg.ac.rs">  
    <div class="flex">
      <div class="avatar-cover"
        style="background-image: url(https://www.ai.gov.rs/img/logo_60x120-2.png)">
      </div>
    </div>
    <div class="avatar-name">Nacionalna AI platforma</div>
    <div class="avatar-handle">ai.gov.rs</div>
  </a>
</div>


<div class="inline-flex flex-col avatar-cont">
  <div class="avatar-title">Finansiranje</div>
  <a href="https://fondzanauku.gov.rs/">  
    <div class="flex">
        <div class="avatar-cover"
          style="background-image: url(https://fondzanauku.gov.rs/wp-content/uploads/2019/04/FZN-logo-primary-light-1170x396.png)">
        </div>
    </div>
    <div class="avatar-name">Fond za Nauku</div>
    <div class="avatar-handle">@fondzanauku_rs</div>
  </a>
</div>

<div class="inline-flex flex-col avatar-cont">
  <div class="avatar-title">Projekat</div>
  <a href="https://tesla.rgf.bg.ac.rs/">  
    <div class="flex">
        <div class="avatar-cover"
          style="background-image: url(https://cdn-avatars.huggingface.co/v1/production/uploads/63bc254fb8c61b8aa496a39b/TfM_-sc8-b34ddfhHBGTA.png)">
        </div>
    </div>
    <div class="avatar-name">TESLA</div>
    <div class="avatar-handle">@te-sla</div>
  </a>
</div>


## Data

<div style="zoom: 0.75;">
  
  <div class="inline-flex flex-col avatar-cont">
    <a href="https://huggingface.co/procesaur">  
      <div class="flex">
          <div class="avatar-cover"
              style="background-image: url(&#39;https://cdn-uploads.huggingface.co/production/uploads/1673534533167-63bc254fb8c61b8aa496a39b.jpeg?w=200&h=200&f=face&#39;)">
          </div>
      </div>
    </a>
  </div>

  <div class="inline-flex flex-col avatar-cont">
    <a href="https://huggingface.co/rankas">  
      <div class="flex">
          <div class="avatar-cover"
              style="background-image: url(https://cdn-avatars.huggingface.co/v1/production/uploads/63f8fa204ef4aacb65a00043/IlrBetI15qnGsc798R6tO.jpeg)">
          </div>
      </div>
    </a>
  </div>

  <div class="inline-flex flex-col avatar-cont">
    <a href="https://huggingface.co/te-sla">  
      <div class="flex">
          <div class="avatar-cover"
              style="background-image: url(https://cdn-avatars.huggingface.co/v1/production/uploads/63bc254fb8c61b8aa496a39b/TfM_-sc8-b34ddfhHBGTA.png)">
          </div>
      </div>
    </a>
  </div>
  
  <div class="inline-flex flex-col avatar-cont">
    <a href="https://huggingface.co/HuggingFaceH4">  
      <div class="flex">
          <div class="avatar-cover"
              style="background-image: url(https://cdn-avatars.huggingface.co/v1/production/uploads/5f0c746619cb630495b814fd/j26aNEdiOgptZxJ6akGCC.png)">
          </div>
      </div>
    </a>
  </div>
    
  <div class="inline-flex flex-col avatar-cont">
    <a href="https://huggingface.co/OpenDataArena">  
      <div class="flex">
          <div class="avatar-cover"
              style="background-image: url(https://cdn-avatars.huggingface.co/v1/production/uploads/643e60d96db6ba8c5ee177ad/y-K9JVRETLV0zr_jJYdu3.png)">
          </div>
      </div>
    </a>
  </div>
   


## Cit.

```bibtex

```

<br/>
<div id="zastava">
  <div class="grb">
    <img src="https://www.ai.gov.rs/img/logo_60x120-2.png" style="position:relative; left:30px; z-index:10; height:85px">
  </div>
  <table width=100% style="border:0px">
    <tr style="background-color:#C6363C;width:100%;border:0px;height:30px"><td style="width:100vw"></td></tr>
    <tr style="background-color:#0C4076;width:100%;border:0px;height:30px"><td></td></tr>
    <tr style="background-color:#ffffff;width:100%;border:0px;height:30px"><td></td></tr>
  </table>
</div>

<table style="width:100%;height:100%">
  <tr style="width:100%;height:100%">
    <td width=50%>
       <p>Истраживање jе спроведено уз подршку Фонда за науку Републике Србиjе, #7276, Text Embeddings – Serbian Language Applications – TESLA</p>
    </td>
    <td>
      <p>This research was supported by the Science Fund of the Republic of Serbia, #7276, Text Embeddings - Serbian Language Applications - TESLA</p>
    </td>
  </tr>
</table>

<style>
  .ffeat: {
  color:red
  }
  
  .cover {
    width: 100%;
    margin-bottom: 5pt
  }
  
.highlight-container, .highlight {
  position: relative;
  text-decoration:none
}

.highlight-container {
  display: inline-block;
}

.avatar-cont {
  line-height: 1.5;
  padding-right:50px;
}

.avatar-title{
  text-align: center;
  margin-top: 3px;
  font-size: 16px;
  font-weight: 800;
}

.avatar-name{
  text-align: center;
  font-size: 16px;
  font-weight: 800;
}

.avatar-handle{
  text-align: center;
  font-size: 14px;
}

.avatar-cover{
  display:DISPLAY_1;
  margin-left: auto;
  margin-right: auto;
  width: 92px;
  height:92px;
  border-radius: 50%;
  background-position: center;
  background-size: contain;
  background-repeat: no-repeat;
}

.highlight{
  color:white;
  text-transform:uppercase;
  font-size: 16pt;
}

  .highlight-container{
    padding:5px 10px
  }

.highlight-container:before {
  content: " ";
  display: block;
  height: 100%;
  width: 100%;
  margin-left: 0px;
  margin-right: 0px;
  position: absolute;
  background: #e80909;
  transform: rotate(2deg);
  top: -1px;
  left: -1px;
  border-radius: 20% 25% 20% 24%;
  padding: 10px 18px 18px 10px;
}

div.grb, #zastava>table {
  position:absolute;
  top:0px;
  left: 0px;
  margin:0px
}

  div.grb>img, #zastava>table{
    margin:0px
  }
  
#zastava {
  position: relative;
  margin-bottom:120px
}

  p {
    font-size:14pt
  }
</style>
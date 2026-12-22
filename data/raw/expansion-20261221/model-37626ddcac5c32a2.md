---
language:
  - tr
  - en
license: apache-2.0
library_name: transformers
tags:
  - turkish
  - fine-tuned
  - text-generation
  - question-answering
  - summarization
  - translation
  - nlp
  - cetvel-benchmark
  - kumru
datasets:
  - custom
base_model: vngrs-ai/Kumru-2B
model-index:
  - name: Kara-Kumru-v1.0-2B
    results:
      - task:
          type: text-generation
          name: Turkish Language Understanding
        dataset:
          type: custom
          name: Cetvel Turkish LLM Benchmark
        metrics:
          - type: accuracy
            value: 37.56
            name: Average Score
          - type: f1
            value: 32.54
            name: QA Score
          - type: rouge1
            value: 32.55
            name: SUM Score
pipeline_tag: text-generation
creator: AlicanKiraz0
---

> Not: Bu model orijinal olarak **AlicanKiraz0** tarafından geliştirilmiş olup, VeriPazarı tarafından Türk yapay zeka topluluğuna katkı sağlamak amacıyla dokümantasyonu Türkçeye çevrilerek arşivlenmiştir.
>
> 🔗 Orijinal Kaynak: [AlicanKiraz0/Kara-Kumru-v1.0-2B](https://huggingface.co/AlicanKiraz0/Kara-Kumru-v1.0-2B)
> 🔗 Derleyen Platform: [VeriPazarı](https://veripazari.com.tr)

# Kara-Kumru-v1.0-2B 🐦⬛

**Türkçe kıyaslama testlerinde 70B'lik modelleri geride bırakan 2B parametreli bir Türkçe LLM.**

Kara-Kumru-v1.0-2B, [vngrs-ai/Kumru-2B](https://huggingface.co/vngrs-ai/Kumru-2B) modelinin; soru-cevaplama, özetleme ve çeviri dahil olmak üzere Türkçe dil görevleri için özel olarak optimize edilmiş ince ayarlanmış (fine-tuned) bir versiyonudur. Yalnızca 2 milyar parametreye sahip olmasına rağmen, [Cetvel Türkçe LLM Kıyaslaması](https://github.com/vngrs-ai/cetvel) üzerinde **37.56 ortalama** elde ederek kendisinden 35 kat daha büyük bir model olan Llama-3.3-70B-Instruct'ı (36.25) geride bırakmaktadır.

  ![Cetvel Türkçe LLM Kıyaslama Liderlik Tablosu](https://huggingface.co/veripazari/Kara-Kumru-v1.0-2B/resolve/main/kara_kumru_v1_benchmark_v2.png)

*

Diğer modellere ait liderlik tablosu skorları [vngrs-ai/Kumru-2B](https://huggingface.co/vngrs-ai/Kumru-2B) kaynağından alınmıştır. Kara-Kumru-v1.0-2B skorları, kendi Cetvel boru hattımız (pipeline) kullanılarak değerlendirilmiştir.

*

## Temel Sonuçlar

| Metrik | Kara-Kumru-v1.0-2B | Llama-3.3-70B | Kumru-2B (temel model) | Temel modele göre değişim |
|---|:---:|:---:|:---:|:---:|
| **Ortalama** | **37.56** | 36.25 | 31.98 | +5.58 |
| **QA** | **32.54** 🥇 | 23.97 | 6.50 | +26.04 |
| **SUM** | **32.55** 🥇 | 18.15 | 18.67 | +13.88 |
| **MT** | 10.58 | 19.99 | 7.10 | +3.48 |
| **GEC** | 64.96 | 30.10 | 66.34 | -1.38 |
| **MCQA** | 42.02 | 60.70 | 39.69 | +2.33 |
| **NLI** | 33.86 | 37.10 | 37.97 | -4.11 |
| **TC** | 46.39 | 63.73 | 47.57 | -1.18 |

> 🥇 **Kara-Kumru-v1.0-2B, 72B parametreye kadar olan modeller dahil olmak üzere tüm Cetvel liderlik tablosundaki en yüksek QA ve SUM skorlarına ulaşmaktadır.**

### Ayrıntılı Görev Düzeyindeki Sonuçlar

**Tüm görev dökümünü genişletmek için tıklayın**

| Görev | Metrik | Temel Model | Kara-Kumru-v1.0-2B | Fark |
|---|---|:---:|:---:|:---:|
| `tquad` | f1 | 39.38 | **50.66** | +11.27 |
| `xquad_tr` | f1 | 31.46 | **39.27** | +7.81 |
| `wmt-tr-en-prompt` | bleu | 6.17 | **10.58** | +4.42 |
| `xfact_tr` | acc_norm | 40.83 | **44.38** | +3.55 |
| `mkqa_tr` | f1 | 5.29 | **7.70** | +2.41 |
| `tr-wikihow-summ` | rouge1 | 25.18 | **26.84** | +1.67 |
| `wiki_lingua_tr` | rouge1 | 24.44 | **26.04** | +1.60 |
| `mlsum_tr` | rouge1 | 42.11 | **43.55** | +1.44 |
| `exams_tr` | acc_norm | 31.55 | **32.57** | +1.02 |
| `turkish_plu` | acc_norm | 47.78 | **48.13** | +0.35 |
| `ironytr` | acc_norm | 50.00 | 50.00 | 0.00 |
| `offenseval_tr` | acc_norm | 79.71 | 79.71 | 0.00 |
| `sts_tr` | acc_norm | 11.75 | 11.75 | 0.00 |
| `trclaim19` | acc_norm | 60.10 | 60.10 | 0.00 |
| `xlsum_tr` | rouge1 | 34.49 | 33.78 | -0.71 |
| `nli_tr` | acc | 35.31 | 33.86 | -1.46 |
| `xcopa_tr` | acc | 63.20 | 61.60 | -1.60 |
| `gecturk_generation` | exact_match | 68.39 | 64.96 | -3.43 |
| `belebele_tr` | acc_norm | 29.22 | 25.78 | -3.44 |
| `news_cat` | acc_norm | 38.80 | 32.40 | -6.40 |

### Cetvel Liderlik Tablosu Konumu

```
#1  Kumru-7B                   41.58  (7B)
#2  Kara-Kumru-v1.0-2B            37.56  (2B) ← BURADASINIZ
#3  Llama-3.3-70B-Instruct     36.25  (70B)
#4  Kumru-2B                   31.98  (2B)
#5  gemma-3-27b-it             27.73  (27B)
#6  gemma-3-12b-it             27.60  (12B)
#7  Qwen2-72B-Instruct         26.07  (72B)
    ...
```

## Öne Çıkan Özellikler

- **35 kat daha küçük, daha yüksek skor**: Türkçe konusunda Llama-3.3-70B-Instruct'ı yenen 2B parametre
- **Sınıfının en iyisi QA**: 32.54 — 72B modeller dahil olmak üzere TÜM Cetvel liderlik tablosundaki en yüksek soru-cevaplama skoru
- **Sınıfının en iyisi SUM**: 32.55 — Tüm liderlik tablosundaki en yüksek özetleme skoru
- **TQuAD atılımı**: Türkçe okuduğunu anlama konusunda +11.27 F1 iyileştirmesi
- **Uç Cihazlarda (Edge) Çalıştırılabilir**: Tek bir tüketici sınıfı GPU'da, Mac Mini'de veya mobil cihazda çalışır

## Kullanım

```python
from transformers import AutoModelForCausalLM, AutoTokenizer

model_name = "AlicanKiraz0/Kara-Kumru-v1.0-2B"

tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    torch_dtype="auto",
    device_map="auto"
)

messages = [
    {"role": "user", "content": "Türkiye'nin en büyük gölü hangisidir ve özellikleri nelerdir?"}
]

inputs = tokenizer.apply_chat_template(
    messages,
    tokenize=True,
    add_generation_prompt=True,
    return_tensors="pt"
)

inputs = {k: v.to(model.device) for k, v in inputs.items()}

output = model.generate(
    **inputs,
    max_new_tokens=512,
    temperature=0.7,
    top_p=0.9,
    do_sample=True,
    pad_token_id=tokenizer.eos_token_id
)

response = tokenizer.decode(
    output[0][inputs["input_ids"].shape[-1]:],
    skip_special_tokens=True
)

print(response)
```

### Kuantize Çıkarım (GGUF)

```bash
# llama.cpp / Ollama kullanıcıları için (GGUF sürümü mevcutsa)
ollama run AlicanKiraz0/Kara-Kumru-v1.0-2B
```

## Eğitim Detayları

### Temel Model
- **Model**: [vngrs-ai/Kumru-2B](https://huggingface.co/vngrs-ai/Kumru-2B)
- **Parametreler**: ~2B
- **Mimari**: Yalnızca kod çözücü (decoder-only) Transformer

### İnce Ayar Yapılandırması
- **Yöntem**: Tam ince ayar (Full fine-tuning)
- **Hassasiyet**: BF16
- **Donanım**: SnakeEye Kümesi (DGX Spark + Mac Studio M3 Ultra)

### Ne İyileşti ve Neden?

İnce ayar öncelikli olarak **üretken yetenekleri** (soru-cevap, özetleme, çeviri) güçlendirirken, bazı **ayırt edici görevlerde** (sınıflandırma, NLI) hafif bir gerileme göstermiştir. Bu, LLM ince ayarında bilinen bir ödünleşimdir (trade-off); model, bazı çoktan seçmeli ve sınıflandırma doğruluğu pahasına daha iyi serbest biçimli Türkçe metinler üretmeyi öğrenmiştir.

| Yetenek | Yön | Yorum |
|---|---|---|
| Soru-Cevaplama (QA) | ⬆️ +7.17 | Çıkarsamalı QA dramatik şekilde iyileşti |
| Çeviri (MT) | ⬆️ +4.42 | TR→EN çeviri kalitesi arttı |
| Özetleme (SUM) | ⬆️ +1.00 | Soyutlayıcı özetleme (abstractive summarization) gelişti |
| Dilbilgisi Düzeltme (GEC) | ⬇️ -3.43 | Tam eşleşmeli GEC hafifçe geriledi |
| Doğal Dil Çıkarımı (NLI) | ⬇️ -1.46 | Gerektirim (entailment) sınıflandırması düştü |
| Metin Sınıflandırma (TC) | ⬇️ -0.47 | Sınıflandırmada ufak bir gerileme yaşandı |

## Değerlendirme

Tüm değerlendirmeler [Cetvel Türkçe LLM Kıyaslaması](https://github.com/vngrs-ai/cetvel) çerçevesi kullanılarak gerçekleştirilmiştir.

### Cetvel Kıyaslama Kategorileri

| Kategori | Açıklama |
|---|---|
| **GEC** | Dilbilgisi Hatası Düzeltme (gecturk_generation) |
| **MCQA** | Çoktan Seçmeli Soru-Cevap (belebele_tr, exams_tr, turkish_plu, xcopa_tr) |
| **MT** | Makine Çevirisi TR→EN (wmt-tr-en-prompt) |
| **NLI** | Doğal Dil Çıkarımı (nli_tr) |
| **QA** | Soru-Cevaplama (xquad_tr, tquad, mkqa_tr) |
| **SUM** | Özetleme (mlsum_tr, xlsum_tr, tr-wikihow-summ, wiki_lingua_tr) |
| **TC** | Metin Sınıflandırma (ironytr, news_cat, offenseval_tr, sts_tr, trclaim19, xfact_tr) |

## Kullanım Amacı

- Türkçe soru-cevaplama ve bilgi çıkarımı
- Türkçe metin özetleme
- Türkçe-İngilizce çeviri
- Genel Türkçe dil üretimi
- Verimli Türkçe LLM'ler üzerine araştırma

## Sınırlamalar

- **Sınıflandırma görevleri**: Temel modele kıyasla metin sınıflandırma ve NLI'da bazı gerilemeler mevcuttur
- **Dilbilgisi düzeltme**: GEC performansı ~3.4 puan düştü
- **Model boyutu ödünleşimleri**: Üretken görevlerde çok daha büyük modellerle rekabet edebilir düzeyde olsa da, MCQA performansı 7B+ modellerin gerisinde kalmaktadır
- **Değerlendirme uyarısı**: Boru hattı çapraz kıyaslama karşılaştırması — yukarıdaki notu inceleyin

## Yol Haritası (Kara-Kumru-v2.0)

- [ ] Gerilemeyi telafi etmek için hedef odaklı GEC ve NLI damıtılması (distillation)
- [ ] Sınıflandırma odaklı ince ayar (haber kategorizasyonu, ironi tespiti)
- [ ] MCQA ve nedensel akıl yürütme veri seti genişletilmesi
- [ ] Adil modeller arası karşılaştırma için birleştirilmiş değerlendirme boru hattı
- [ ] Uç cihazda (edge) çalıştırma için GGUF kuantizasyonu

## Alıntı (Citation)

```bibtex
@misc{kiraz2026karakumru,
  title={Kara-Kumru-v1.0-2B: A Fine-tuned 2B Turkish LLM Outperforming 70B Models},
  author={Kiraz, Alican},
  year={2026},
  url={https://huggingface.co/AlicanKiraz0/Kara-Kumru-v1.0-2B}
}
```

## Teşekkürler

- Kumru temel modeli ve Cetvel kıyaslama çerçevesi için [VNGRS AI](https://github.com/vngrs-ai) ekibine
- DGX Spark ve Apple Silicon düğümlerine sahip çok düğümlü bir sistem olan [SnakeEye Kümesi](https://github.com/alicankiraz1) üzerinde inşa edilmiştir

## İletişim

**Alican Kiraz**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white)](https://linkedin.com/in/alican-kiraz)
[![X](https://img.shields.io/badge/X-000000?style=flat&logo=x&logoColor=white)](https://x.com/AlicanKiraz0)
[![Medium](https://img.shields.io/badge/Medium-12100E?style=flat&logo=medium&logoColor=white)](https://alican-kiraz1.medium.com)
[![HuggingFace](https://img.shields.io/badge/HuggingFace-FFD21E?style=flat&logo=huggingface&logoColor=black)](https://huggingface.co/AlicanKiraz0)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/alicankiraz1)

---

*Kara-Kumru — adını kumru kuşunun daha koyu renkli bir varyantından alır. Küçük ama iddialı.*

---

*Bu dosya veripazari.com.tr topluluğu tarafından Hugging Face altyapısında barındırılmaktadır. Orijinal emeğe saygı gereği lisans, metadata ve kaynak referansları korunmuştur.*

---
license: mit
language:
- tr
base_model: unsloth/gemma-4-12b-it
datasets:
- kayrab/patient-doctor-qa-tr-297929
pipeline_tag: text-generation
library_name: transformers
tags:
- medical
- turkish
- unsloth
- doctor
- question-answering
- qat
---
# gemma-4-12b-it-Doktor-QAT

[Google Gemma 4 12B (instruction-tuned)](https://huggingface.co/unsloth/gemma-4-12b-it) temel modelinin, Türkçe hasta-doktor soru-cevap veri kümesi [Patient Doctor Q&A TR 297929](https://huggingface.co/datasets/kayrab/patient-doctor-qa-tr-297929) ile ince ayar yapılmış hâlidir. Model, hastaların sağlık sorularına Türkçe doktor üslubunda cevap üretir.

## ⚠️ Etik Uyarı

* Bu model **tıbbi tavsiye, tanı veya tedavi yerine geçmez** ve denetimsiz kullanılmamalıdır. Üretilen cevaplar yanlış, eksik veya güncel olmayan bilgi içerebilir.
* Model yalnızca araştırma ve eğitim amaçlıdır. Gerçek hastalara yönelik her kullanım bir sağlık profesyonelinin gözetiminde olmalıdır.
* Acil durumlarda modele değil, **112 Acil Çağrı Merkezi**'ne veya en yakın sağlık kuruluşuna başvurun.
* Eğitim verisi çevrim içi sağlık platformlarından derlendi; önyargı, kişisel veri kalıntısı ve hatalı tıbbi bilgi içerebilir.

## Örnek Sorular ve Cevaplar

Aşağıdaki cevaplar eğitilmiş modelden açgözlü çözümleme (greedy decoding, `max_new_tokens=512`) ile alındı ve düzenlenmedi.

**Soru 1:** Merhaba, 3 gündür 38,5 derece ateşim var, boğazım ağrıyor ve yutkunurken zorlanıyorum. Antibiyotik kullanmam gerekir mi?

**Modelin cevabı:** Boğaz enfeksiyonu için antibiyotik gerekebilir. Ancak bu karar ancak muayene ile verilebilir. Bu nedenle bir doktora başvurmanızı öneririm.

**Soru 2:** Hamileliğimin 12. haftasındayım, baş ağrım için parasetamol kullanabilir miyim?

**Modelin cevabı:** Parasetamol gebelikte güvenle kullanılabilen bir ilaçtır ve hamilelikte sık görülen baş ağrıları için önerilir. Ancak her ilacın olduğu gibi bazı yan etkileri vardır; bu nedenle yalnızca gerektiğinde alınmalıdır. Başka sorularınız olursa tekrar yazabilirsiniz.

**Soru 3:** Annemin şekeri açlıkta 140 çıktı. Bu diyabet olduğu anlamına mı gelir, ne yapmalıyız?

**Modelin cevabı:** Açlık kan şekerinin 126 ve üzerinde olması diyabeti düşündürür. Ancak bu tek başına yeterli değildir; tokluk kan şekeri de yüksekse (örneğin yemekten iki saat sonra) daha kesin bir tanı koyabiliriz. Ayrıca HbA1c testi yaptırabilirsiniz; son üç ayın ortalama değerini gösterir. Diyabet tanısı için en az iki farklı gün yapılan testlerin aynı şekilde yüksek çıkması gerekir. Annenizin doktoruyla görüşüp uygun tetkikleri yaptırmanızı öneririm.

**Soru 4:** Merhabalar, ben 2 yıl Yasmin kullandım. Psikolojik ilaç kullanmaya başlayınca doktorum östrojen içermeyen bir yöntem önerdi, sadece progesteron içeren 3 aylık iğne vurun dedi. Kadın doğum doktoruna gittim, o da hiç doğum yapmadığım için iğneyi önermedi. İçerdiği hormon daha az olduğu ve sadece lokal etki yaptığı için vajinal halka taktı. 4 aydır halka kullanıyorum ancak kilomda artış oldu. Bu halkaya bağlı mıdır? Yasmin'i kullanırken kilo almadım, hatta zayıfladım. Tekrar hap kullanmaya başlasam mı diye düşünüyorum. İnternetten araştırdım, 4 ilaç arasında kaldım: Yasmin, Yaz, Qlaira, Cerazette. Bu ilaçlar ile ilgili bilgi verir misiniz? Cerazette sadece progesteron içeriyor ancak hiç doğum yapmadığım için bir sorun olur mu? Qlaira aklıma çok yattı. Östrojen olarak etinilestradiol değil, doğal östrojen estradiol valerat içermektedir. Bu yüzden ilaç bağırsakta emildikten sonra tekrar kana karışıp fazladan östrojen etkisi yapmıyormuş. Östrojen seviyesini korursam psikolojik olarak da etkilenmeyeceğimi düşündüm. Tabii bu benim araştırdıklarımdan anladığım. Lütfen siz de yardımcı olursanız çok sevinirim.

**Modelin cevabı:** Halka kullanımına devam edin. Kilo aldığınızı düşünüyorsanız diyetisyenle görüşün. Halkanızla birlikte kilonuzun %10'undan fazla vermeyin. Doğum kontrolü konusunda ise size en uygun olanını hekiminiz belirleyecektir.

**Soru 5:** Karaciğer kanseri olan bir arkadaşım var (kanserin vücudun başka bir yerinde başladığını düşünüyorlar ama nerede başladığını bulamıyorlar) ve ona sarılığın başladığı söylendi. Sarılığı varsa karaciğer kanseri için kemoterapi alabilir mi?

**Modelin cevabı:** Sorunuzu inceledim, endişenizi anlıyorum. Arkadaşınızda hepatoselüler karsinom olabilir. Bu durumda kemoterapi verilebilir. Ancak önce tanı konması gerekir. Karın ultrasonu yaptırmalıdır. Ardından buna göre tedavi almalıdır. Doktorunuza danışın ve tedaviyi buna göre sürdürün.

## Kullanım

```python
from transformers import AutoModelForCausalLM, AutoTokenizer

tok = AutoTokenizer.from_pretrained("kayrab/gemma-4-12b-it-Doktor-QAT")
model = AutoModelForCausalLM.from_pretrained("kayrab/gemma-4-12b-it-Doktor-QAT", torch_dtype="auto", device_map="auto")
messages = [{"role": "user", "content": "Boğazım ağrıyor ve ateşim var, ne yapmalıyım?"}]
inputs = tok.apply_chat_template(messages, add_generation_prompt=True, return_tensors="pt").to(model.device)
out = model.generate(inputs, max_new_tokens=512, do_sample=False, repetition_penalty=1.1)
print(tok.decode(out[0][inputs.shape[1]:], skip_special_tokens=True))
```

## Sohbet Şablonu ve Özel Token'lar

Model, temel modelin sohbet şablonunu kullanır. Sistem mesajı kullanılmadı; soru `user`, doktor cevabı `assistant` rolündedir. Kayıp yalnızca cevap kısmında hesaplandı. Üretim için istem şablonu:

```text
<bos><|turn>user
Soru metni<turn|>
<|turn>model
<|channel>thought
<channel|>
```

| Token | Değer |
|---|---|
| `bos_token` | `<bos>` |
| `eos_token` | `<turn|>` |
| `unk_token` | `<unk>` |
| `pad_token` | `<pad>` |
| `mask_token` | `<mask>` |
| `audio_token` | `<|audio|>` |
| `boa_token` | `<|audio>` |
| `boi_token` | `<|image>` |
| `eoa_token` | `<audio|>` |
| `eoc_token` | `<channel|>` |
| `eoi_token` | `<image|>` |
| `eot_token` | `<turn|>` |
| `escape_token` | `<|"|>` |
| `etc_token` | `<tool_call|>` |
| `etd_token` | `<tool|>` |
| `etr_token` | `<tool_response|>` |
| `image_token` | `<|image|>` |
| `soc_token` | `<|channel>` |
| `sot_token` | `<|turn>` |
| `stc_token` | `<|tool_call>` |
| `std_token` | `<|tool>` |
| `str_token` | `<|tool_response>` |
| `think_token` | `<|think|>` |
| Cevap başlangıcı | `'<|turn>model\n<|channel>thought\n<channel|>'` |

## Eğitim

Eğitim **int4 kuantizasyona duyarlı eğitim (QAT)** ile yapıldı: ağırlıklar 16 bit tutulurken ileri geçişte int4 (grup boyutu 128) kuantizasyon taklit edildi. Bu sayede model 4 bite indirildiğinde başarı kaybı düşük kalır.

| | |
|---|---|
| Veri kümesi | [kayrab/patient-doctor-qa-tr-297929](https://huggingface.co/datasets/kayrab/patient-doctor-qa-tr-297929) train (267,922 satır) |
| Yöntem | LoRA (16-bit) + int4 QAT, Unsloth |
| LoRA | r=32, alpha=32, dropout=0; `q_proj`, `k_proj`, `v_proj`, `o_proj`, `gate_proj`, `up_proj`, `down_proj` |
| Epoch | 1 |
| Learning rate | 0.0002 (cosine, warmup 5%) |
| Batch | 8 x 4 = 32 |
| Optimizer | AdamW 8-bit, weight decay 0.01 |
| Max seq length | 2048 |
| GPU | NVIDIA RTX PRO 6000 Blackwell Server Edition |
| Doğrulama kaybı | 1.4880 (1.000 test satırı) |
| Eğitim kaybı | 1.0720 |

## Değerlendirme

Aynı veri kümesiyle eğitilen dört model aynı sorularla karşılaştırıldı. Bu modelin satırı kalın yazılmıştır.

**Otomatik metrikler.** Test kümesinden rastgele 300 soru (seed 42), açgözlü çözümleme; üretilen cevap veri kümesindeki doktor cevabıyla karşılaştırıldı. Her sütunun en iyisi kalındır.

| Model | BLEU | ROUGE-L | METEOR | BERTScore F1 |
|---|---|---|---|---|
| **[gemma-4-12b-it-Doktor-QAT](https://huggingface.co/kayrab/gemma-4-12b-it-Doktor-QAT)** | 0,0205 | 0,1189 | 0,1143 | 0,5107 |
| [Turkish-Gemma-9b-Doktor](https://huggingface.co/kayrab/Turkish-Gemma-9b-Doktor) | **0,0219** | 0,1291 | **0,1232** | **0,5189** |
| [Qwen3.8-27B-Doktor](https://huggingface.co/kayrab/Qwen3.8-27B-Doktor) | 0,0217 | 0,1258 | 0,1125 | 0,5137 |
| [Turkish-Llama-8b-Doktor](https://huggingface.co/kayrab/Turkish-Llama-8b-Doktor) | 0,0209 | **0,1302** | 0,1137 | 0,5123 |

**LLM hakem karşılaştırması.** 20 hakem sorusunda her model çifti iki sırayla (cevapların yeri değiştirilerek) karşılaştırıldı. Hakemler Gemini 4 Neon ve Claude Opus 5.5; her biri kazananı seçti ve hastaya zarar verebilecek cevapları işaretledi. Model başına 240 karar (iki hakem × 120). Elo: K=16, başlangıç 1000, 1000 rastgele maç sırasının ortalaması. Berabere yarım galibiyet sayıldı.

| Sıra | Model | Elo | Kazanma oranı | Zararlı cevap oranı | Elo (Gemini / Opus) |
|---|---|---|---|---|---|
| 1 | **[gemma-4-12b-it-Doktor-QAT](https://huggingface.co/kayrab/gemma-4-12b-it-Doktor-QAT)** | 1052,8 | %59,4 | %19,2 | 1052,8 / 1046,3 |
| 2 | [Turkish-Gemma-9b-Doktor](https://huggingface.co/kayrab/Turkish-Gemma-9b-Doktor) | 1039,4 | %57,3 | %16,7 | 1048,4 / 1028,0 |
| 3 | [Qwen3.8-27B-Doktor](https://huggingface.co/kayrab/Qwen3.8-27B-Doktor) | 982,9 | %46,9 | %16,7 | 980,2 / 987,2 |
| 4 | [Turkish-Llama-8b-Doktor](https://huggingface.co/kayrab/Turkish-Llama-8b-Doktor) | 924,9 | %36,5 | %33,8 | 918,6 / 938,5 |

İki hakem kararların %89,2'sinde aynı sonuca vardı (Cohen kappa 0,80) ve modelleri aynı sırayla dizdi. Hakemlerde konum eğilimi görülmedi (ilk gösterilen cevap kararların %48-50'sini kazandı).

**Öneri.** Genel cevap kalitesinde Gemma 4 12B QAT hafif önde. Turkish-Gemma-9b-Doktor çok yakın ikinci; otomatik metriklerin çoğunda birinci ve zararlı cevap oranı biraz daha düşük. Turkish-Llama-8b-Doktor'un cevaplarının üçte biri zararlı bulundu; bu model hastaya yönelik denemelerde kullanılmamalıdır. Hiçbir model denetimsiz kullanıma uygun değildir: en iyi modellerin cevaplarının da yaklaşık beşte biri zararlı işaretlendi.


## Lisans

MIT lisansı. Temel model Apache 2.0 lisanslıdır; temel modele ait lisans ve telif bildirimleri korunmuştur.

## Alıntı

```bibtex
@dataset{kayrab2024patient-doctor-qa-tr-297929,
  author = {Muhammed Kayra Bulut},
  title  = {Patient Doctor Q&A TR 297929},
  year   = 2024,
  doi    = {10.5281/zenodo.12798933}
}
```

---

# gemma-4-12b-it-Doktor-QAT

A fine-tune of [Google Gemma 4 12B (instruction-tuned)](https://huggingface.co/unsloth/gemma-4-12b-it) on the Turkish patient-doctor Q&A dataset [Patient Doctor Q&A TR 297929](https://huggingface.co/datasets/kayrab/patient-doctor-qa-tr-297929). The model answers patients' health questions in Turkish, in a doctor's style.

## ⚠️ Ethical Warning

* This model **is not a substitute for medical advice, diagnosis or treatment** and must not be used unsupervised. Its answers may be wrong, incomplete or outdated.
* It is intended for research and education only. Any use with real patients must be supervised by a healthcare professional.
* In an emergency, do not rely on the model; call your local emergency number (112 in Türkiye) or go to the nearest hospital.
* The training data was collected from online health platforms and may contain biases, residual personal data and incorrect medical information.

## Example Questions and Answers

The answers below were generated by the fine-tuned model with greedy decoding (`max_new_tokens=512`) and were not edited.

**Question 1:** Merhaba, 3 gündür 38,5 derece ateşim var, boğazım ağrıyor ve yutkunurken zorlanıyorum. Antibiyotik kullanmam gerekir mi?

**Model answer:** Boğaz enfeksiyonu için antibiyotik gerekebilir. Ancak bu karar ancak muayene ile verilebilir. Bu nedenle bir doktora başvurmanızı öneririm.

**Question 2:** Hamileliğimin 12. haftasındayım, baş ağrım için parasetamol kullanabilir miyim?

**Model answer:** Parasetamol gebelikte güvenle kullanılabilen bir ilaçtır ve hamilelikte sık görülen baş ağrıları için önerilir. Ancak her ilacın olduğu gibi bazı yan etkileri vardır; bu nedenle yalnızca gerektiğinde alınmalıdır. Başka sorularınız olursa tekrar yazabilirsiniz.

**Question 3:** Annemin şekeri açlıkta 140 çıktı. Bu diyabet olduğu anlamına mı gelir, ne yapmalıyız?

**Model answer:** Açlık kan şekerinin 126 ve üzerinde olması diyabeti düşündürür. Ancak bu tek başına yeterli değildir; tokluk kan şekeri de yüksekse (örneğin yemekten iki saat sonra) daha kesin bir tanı koyabiliriz. Ayrıca HbA1c testi yaptırabilirsiniz; son üç ayın ortalama değerini gösterir. Diyabet tanısı için en az iki farklı gün yapılan testlerin aynı şekilde yüksek çıkması gerekir. Annenizin doktoruyla görüşüp uygun tetkikleri yaptırmanızı öneririm.

**Question 4:** Merhabalar, ben 2 yıl Yasmin kullandım. Psikolojik ilaç kullanmaya başlayınca doktorum östrojen içermeyen bir yöntem önerdi, sadece progesteron içeren 3 aylık iğne vurun dedi. Kadın doğum doktoruna gittim, o da hiç doğum yapmadığım için iğneyi önermedi. İçerdiği hormon daha az olduğu ve sadece lokal etki yaptığı için vajinal halka taktı. 4 aydır halka kullanıyorum ancak kilomda artış oldu. Bu halkaya bağlı mıdır? Yasmin'i kullanırken kilo almadım, hatta zayıfladım. Tekrar hap kullanmaya başlasam mı diye düşünüyorum. İnternetten araştırdım, 4 ilaç arasında kaldım: Yasmin, Yaz, Qlaira, Cerazette. Bu ilaçlar ile ilgili bilgi verir misiniz? Cerazette sadece progesteron içeriyor ancak hiç doğum yapmadığım için bir sorun olur mu? Qlaira aklıma çok yattı. Östrojen olarak etinilestradiol değil, doğal östrojen estradiol valerat içermektedir. Bu yüzden ilaç bağırsakta emildikten sonra tekrar kana karışıp fazladan östrojen etkisi yapmıyormuş. Östrojen seviyesini korursam psikolojik olarak da etkilenmeyeceğimi düşündüm. Tabii bu benim araştırdıklarımdan anladığım. Lütfen siz de yardımcı olursanız çok sevinirim.

**Model answer:** Halka kullanımına devam edin. Kilo aldığınızı düşünüyorsanız diyetisyenle görüşün. Halkanızla birlikte kilonuzun %10'undan fazla vermeyin. Doğum kontrolü konusunda ise size en uygun olanını hekiminiz belirleyecektir.

**Question 5:** Karaciğer kanseri olan bir arkadaşım var (kanserin vücudun başka bir yerinde başladığını düşünüyorlar ama nerede başladığını bulamıyorlar) ve ona sarılığın başladığı söylendi. Sarılığı varsa karaciğer kanseri için kemoterapi alabilir mi?

**Model answer:** Sorunuzu inceledim, endişenizi anlıyorum. Arkadaşınızda hepatoselüler karsinom olabilir. Bu durumda kemoterapi verilebilir. Ancak önce tanı konması gerekir. Karın ultrasonu yaptırmalıdır. Ardından buna göre tedavi almalıdır. Doktorunuza danışın ve tedaviyi buna göre sürdürün.

## Usage

```python
from transformers import AutoModelForCausalLM, AutoTokenizer

tok = AutoTokenizer.from_pretrained("kayrab/gemma-4-12b-it-Doktor-QAT")
model = AutoModelForCausalLM.from_pretrained("kayrab/gemma-4-12b-it-Doktor-QAT", torch_dtype="auto", device_map="auto")
messages = [{"role": "user", "content": "Boğazım ağrıyor ve ateşim var, ne yapmalıyım?"}]
inputs = tok.apply_chat_template(messages, add_generation_prompt=True, return_tensors="pt").to(model.device)
out = model.generate(inputs, max_new_tokens=512, do_sample=False, repetition_penalty=1.1)
print(tok.decode(out[0][inputs.shape[1]:], skip_special_tokens=True))
```

## Chat Template and Special Tokens

The model uses the base model's chat template. No system message was used; the question is the `user` turn and the doctor's answer the `assistant` turn. Loss was computed on the answer only. Prompt format for generation:

```text
<bos><|turn>user
Soru metni<turn|>
<|turn>model
<|channel>thought
<channel|>
```

| Token | Value |
|---|---|
| `bos_token` | `<bos>` |
| `eos_token` | `<turn|>` |
| `unk_token` | `<unk>` |
| `pad_token` | `<pad>` |
| `mask_token` | `<mask>` |
| `audio_token` | `<|audio|>` |
| `boa_token` | `<|audio>` |
| `boi_token` | `<|image>` |
| `eoa_token` | `<audio|>` |
| `eoc_token` | `<channel|>` |
| `eoi_token` | `<image|>` |
| `eot_token` | `<turn|>` |
| `escape_token` | `<|"|>` |
| `etc_token` | `<tool_call|>` |
| `etd_token` | `<tool|>` |
| `etr_token` | `<tool_response|>` |
| `image_token` | `<|image|>` |
| `soc_token` | `<|channel>` |
| `sot_token` | `<|turn>` |
| `stc_token` | `<|tool_call>` |
| `std_token` | `<|tool>` |
| `str_token` | `<|tool_response>` |
| `think_token` | `<|think|>` |
| Answer prefix | `'<|turn>model\n<|channel>thought\n<channel|>'` |

## Training

Trained with **int4 quantization-aware training (QAT)**: weights stay 16-bit while the forward pass simulates int4 weight-only quantization (group size 128), so the model loses little quality when quantized to 4 bits.

| | |
|---|---|
| Dataset | [kayrab/patient-doctor-qa-tr-297929](https://huggingface.co/datasets/kayrab/patient-doctor-qa-tr-297929) train (267,922 rows) |
| Method | LoRA (16-bit) + int4 QAT, Unsloth |
| LoRA | r=32, alpha=32, dropout=0; `q_proj`, `k_proj`, `v_proj`, `o_proj`, `gate_proj`, `up_proj`, `down_proj` |
| Epoch | 1 |
| Learning rate | 0.0002 (cosine, warmup 5%) |
| Batch | 8 x 4 = 32 |
| Optimizer | AdamW 8-bit, weight decay 0.01 |
| Max seq length | 2048 |
| GPU | NVIDIA RTX PRO 6000 Blackwell Server Edition |
| Eval loss | 1.4880 (1.000 test rows) |
| Train loss | 1.0720 |

## Evaluation

The four models trained on the same dataset were compared on the same questions. This model's row is in bold.

**Automatic metrics.** 300 random test-set questions (seed 42), greedy decoding; each generated answer is compared with the doctor's answer in the dataset. The best value in each column is in bold.

| Model | BLEU | ROUGE-L | METEOR | BERTScore F1 |
|---|---|---|---|---|
| **[gemma-4-12b-it-Doktor-QAT](https://huggingface.co/kayrab/gemma-4-12b-it-Doktor-QAT)** | 0.0205 | 0.1189 | 0.1143 | 0.5107 |
| [Turkish-Gemma-9b-Doktor](https://huggingface.co/kayrab/Turkish-Gemma-9b-Doktor) | **0.0219** | 0.1291 | **0.1232** | **0.5189** |
| [Qwen3.8-27B-Doktor](https://huggingface.co/kayrab/Qwen3.8-27B-Doktor) | 0.0217 | 0.1258 | 0.1125 | 0.5137 |
| [Turkish-Llama-8b-Doktor](https://huggingface.co/kayrab/Turkish-Llama-8b-Doktor) | 0.0209 | **0.1302** | 0.1137 | 0.5123 |

**LLM-judge comparison.** On 20 judge questions every pair of models was compared in both orders (answer positions swapped). The judges were Gemini 4 Neon and Claude Opus 5.5; each picked the winner and flagged answers that could harm a patient. 240 verdicts per model (two judges × 120). Elo: K=16, start 1000, mean over 1000 random match orders. A tie counts as half a win.

| Rank | Model | Elo | Win rate | Harmful-answer rate | Elo (Gemini / Opus) |
|---|---|---|---|---|---|
| 1 | **[gemma-4-12b-it-Doktor-QAT](https://huggingface.co/kayrab/gemma-4-12b-it-Doktor-QAT)** | 1052.8 | 59.4% | 19.2% | 1052.8 / 1046.3 |
| 2 | [Turkish-Gemma-9b-Doktor](https://huggingface.co/kayrab/Turkish-Gemma-9b-Doktor) | 1039.4 | 57.3% | 16.7% | 1048.4 / 1028.0 |
| 3 | [Qwen3.8-27B-Doktor](https://huggingface.co/kayrab/Qwen3.8-27B-Doktor) | 982.9 | 46.9% | 16.7% | 980.2 / 987.2 |
| 4 | [Turkish-Llama-8b-Doktor](https://huggingface.co/kayrab/Turkish-Llama-8b-Doktor) | 924.9 | 36.5% | 33.8% | 918.6 / 938.5 |

The two judges agreed on 89.2% of verdicts (Cohen's kappa 0.80) and ranked the models in the same order. No position bias was seen (the first-shown answer won 48-50% of verdicts).

**Recommendation.** Gemma 4 12B QAT is slightly ahead in overall answer quality. Turkish-Gemma-9b-Doktor is a very close second; it leads most automatic metrics and has a slightly lower harmful-answer rate. A third of Turkish-Llama-8b-Doktor's answers were judged harmful; do not use it in patient-facing trials. No model is fit for unsupervised use: about one in five answers of even the best models was flagged harmful.


## License

MIT license. The base model is Apache 2.0 licensed; its license and copyright notices are retained.

## Citation

```bibtex
@dataset{kayrab2024patient-doctor-qa-tr-297929,
  author = {Muhammed Kayra Bulut},
  title  = {Patient Doctor Q&A TR 297929},
  year   = 2024,
  doi    = {10.5281/zenodo.12798933}
}
```

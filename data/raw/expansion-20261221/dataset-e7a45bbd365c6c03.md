---
dataset_info:
  features:
  - name: instruction
    dtype: string
  - name: input
    dtype: string
  - name: output
    dtype: string
  splits:
  - name: train
    num_bytes: 25006567
    num_examples: 20000
  download_size: 13771018
  dataset_size: 25006567
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---

### Dataset Summary

This dataset is designed for machine translation and instruction-following tasks between English and Uzbek. It includes 20,000 examples of bidirectional translations and responses, providing a diverse and instructive collection for various translation models. The dataset consists of four distinct parts:

* English to Uzbek translations (5,000 examples)
* Uzbek to English translations (5,000 examples)
* English instructions with Uzbek responses (5,000 examples)
* Uzbek instructions with English responses (5,000 examples)

Languages:
* English (EN)
* Uzbek (UZ)

### Example Entries

Here are example entries for each part of the dataset:

1. English to Uzbek Translation:
```json
{
    "instruction": "Translate the following text into Uzbek:",
    "input": "\"The weather today is sunny with a chance of rain in the evening.\"",
    "output": "\"Bugungi ob-havo quyoshli, ammo kechqurun yomg'ir yog'ishi mumkin.\""
}
```

2. Uzbek to English Translation:
```json
{
    "instruction": "Translate the following text into English:",
    "input": "\"Bu yilgi yoz juda issiq bo'ldi, lekin avgustda havo salqinlashdi.\"",
    "output": "\"This summer was very hot, but the weather cooled down in August.\""
}
```

3. English Instruction with Uzbek Response:
```json
{
    "instruction": "Respond to the following instruction in Uzbek:\n\"Describe your favorite hobby.\"",
    "input": "\"My favorite hobby is reading books about history and science.\"",
    "output": "\"Mening sevimli mashg'ulotim - tarix va ilm-fan haqida kitoblar o'qish.\""
}
```

4. Uzbek Instruction with English Response:
```json
{
    "instruction": "Respond to the following instruction in English:\n\"O'zingizni qisqacha tanishtiring.\"",
    "input": "\"Men o'z ishimni yaxshi ko'radigan va doimo yangi narsalarni o'rganishga intiladigan insonman.\"",
    "output": "\"I am a person who loves my job and is always eager to learn new things.\""
}
```

### Dataset Creation Process

The dataset was created by pairing the cleaned Alpaca dataset versions in English (yahma/alpaca-cleaned) and Uzbek (behbudiy/alpaca-cleaned-uz).
Pairs were filtered based on minimum text length (100 characters) to ensure meaningful content, and random instructions were added to diversify the training instructions.
Random sampling was employed to avoid bias in text selections.




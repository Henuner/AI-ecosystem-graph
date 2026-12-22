---
license: cc-by-4.0
task_categories: [translation]
language: [fr]
tags: [cameroon, low-resource, parallel-corpus, bible]
pretty_name: Cameroon Bibles (verse-aligned)
size_categories: [10K<n<100K]
---

# Cameroon Bibles — verse-aligned scripture corpus

The text corpus behind [Lingo / NativeAI](https://lingo.cm): verse-aligned scripture
across **60 Cameroonian languages** (64 translation versions). Scripture is one of
the few sources of sentence-aligned parallel text for these low-resource languages — the
*aligned backbone* of our corpus (see the [research log](https://lingo.cm/blog/building-a-corpus-from-scarcity)).

## Layout
```
<Language>/<BOOK>.<chapter>.txt    e.g. Ngi/MAT.2.txt
```
Each file is one chapter; lines are verse-numbered, alignable across languages by `BOOK.chapter.verse`.

Versions: Aghem, Ajamiya, Akoose, Awing, Babanki, Bafia, Bakoko, Bakweri, Bidwee, Bulu, Bulu_2, Bum, Cuvok, Denya, Dii, Doyayo, Ejagham, Esimbi, Ewondo, Fufulde, Gbaya, Ghomala, Guge, Guidar, Guidar_2, Guiziga, Isu, Kapsiki, Kenyang, Koonzime, Lamnso, Limbum, Mankon, Massana, Mbembe, Medumba, Meta, Mmen, Mofa, Mofu, Moghamo, Mpumpong, Mundani, Ngi, Ngienboum, Ngomba, Ngombale, Ngwo, Nomaande, Nugunu, Oku, Pana, Peere, Pinyin, Punu, Samba, Tunen, Tupuri, Tupuri_2, Tupuri_3, Vute, Weh, Yambeta, Yemba.

## Provenance & licensing
Compiled from existing Bible translations whose rights belong to their respective
publishers; released for research and language-preservation. Rights-holders with a
concern can reach us via [lingo.cm](https://lingo.cm).

— Open data for Cameroonian languages · [lingo.cm](https://lingo.cm)

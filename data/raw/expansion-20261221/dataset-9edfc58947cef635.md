---
license: cc0-1.0
task_categories:
- text-to-speech
language:
- en
pretty_name: Clay Jar Translation, narrated audio
---
# Clay Jar Translation, narrated audio

Recorded narration for the Clay Jar Translation Bible reader (https://clayjartranslation.github.io).

- The Bible text used here is in the public domain.
- Audio is machine-generated with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache-2.0), voices `af_heart` (female) and `am_michael` (male).
- Layout: `<voice>/<book>/<chapter>.opus` (mono Opus, 32 kbps) plus `<chapter>.json` (verse start times and a hash of the source text). `index.json` lists the chapters that are available.

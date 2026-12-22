---
license: agpl-3.0
task_categories:
- automatic-speech-recognition
- text-to-speech
language:
- ja
tags:
- speech
- audio
- japanese
- asmr
- anime
- voice
pretty_name: ASMR-Archive-Processed
---

# ASMR-Archive-Processed (WIP)

> **Update (2026-04-03):** This dataset has reached the Hugging Face Public Storage Limit. After contacting support, we were informed that the only option is to pay for a storage expansion. Consequently, updates to this dataset are now suspended.

> **Work in Progress** — expect breaking changes while the pipeline and data layout stabilize.

This dataset contains ASMR audio data sourced from [DeliberatorArchiver/asmr-archive-data-01](https://huggingface.co/datasets/DeliberatorArchiver/asmr-archive-data-01) and [DeliberatorArchiver/asmr-archive-data-02](https://huggingface.co/datasets/DeliberatorArchiver/asmr-archive-data-02), which has undergone the following preprocessing steps:

-----

## Preprocessing Steps

1.  **Low-Quality Data Filtering**:
    Audio files are filtered to remove low-quality samples. This process checks for:

      * Undesirable codecs (e.g., 8-bit PCM, ADPCM)
      * Short durations (less than 12 seconds)
      * Low sample rates (below 22,050 Hz)
      * For lossy codecs, an insufficient bitrate (adjusted for stereo and higher sample rates)

2.  **Format Uniformization and Conversion**:
    All audio files are converted to a uniform format: **44.1 kHz sample rate, 24-bit depth, stereo FLAC**.
    (Note: Original mono tracks are also converted to stereo in this step.)

3.  **Background Noise Removal / Vocal Separation**:
    Background noise is removed, and vocals are extracted using the [python-audio-separator](https://github.com/nomadkaraoke/python-audio-separator) library. The specific model employed for audio separation is **[MelBand Roformer | Big Beta 6X by unwa](https://huggingface.co/pcunwa/Mel-Band-Roformer-big)**.

4.  **Loudness Normalization**:
    Audio loudness is normalized using **ffmpeg's 2-pass `loudnorm` filter** to target parameters of **-23.0 LUFS integrated loudness, -1.0 dB true peak, and 11.0 LU loudness range (LRA)**.

5.  **Voice Activity Detection (VAD) / Audio Segmentation**:
    Speech segments are detected and split using [Silero-VAD](https://github.com/snakers4/silero-vad). The detection threshold is set to be somewhat lenient to capture more vocal content.

6.  **Transcription**:
    Audio segments are transcribed into text using the **[litagin/anime-whisper](https://huggingface.co/litagin/anime-whisper)** model.

7. **LLM-based Transcription Refinement**:
    Following the initial transcription, the text is refined using a LLM (google/gemini-2.5-flash) to correct potential ASR errors and unnatural phrasing. To leverage the full context, all segments from a single audio file are sent to the LLM in a single batch. Several sanity checks are performed to maintain data integrity:
    * The refined output is rejected if it does not contain the same number of segments as the original.
    * The original transcription is kept if the corrected text differs too drastically (based on edit distance and length-change thresholds), preventing LLM hallucinations from degrading the data.

7.  **Data Shuffling, Anonymization, and WebDataset Conversion**:
    The processed data is shuffled, and unique identifiers (UIDs) are **hashed for anonymization**. The data is then packaged into **[WebDataset](https://github.com/webdataset/webdataset)** format. Due to the shuffling and anonymization, it is difficult to reconstruct the original works in their entirety, **aiming to limit the enjoyment of the original copyrighted works under Japanese copyright law.**

The full preprocessing pipeline is included in [`scripts/`](https://huggingface.co/datasets/OmniAICreator/ASMR-Archive-Processed/tree/main/scripts).

-----

## Dataset Format

This dataset is provided in **WebDataset** format. Each `.tar` file contains segments of audio data, with each segment consisting of three files sharing the same base filename:

```
00f364b7c8ba7f2bc341.flac  (FLAC audio file)
00f364b7c8ba7f2bc341.json  (JSON metadata file)
00f364b7c8ba7f2bc341.txt   (Text transcription file)
...
```

The `.json` metadata file for each segment includes the following information:

```json
{
  "uid": "f609e6c848b2de4cd111",     // Anonymized unique identifier
  "duration_sec": 8.4,               // Duration of the segment in seconds
  "nsfw": true,                      // Indicates if the original content was NSFW
  "orig_sample_rate": 44100,         // Original sample rate
  "orig_codec": "mp3",               // Original audio codec
  "orig_channels": 2,                // Original number of channels
  "orig_bitrate_kbps": 256,          // Original bitrate in kbps
  "orig_sample_fmt": "fltp",         // Original sample format
  "proc_sample_rate": 44100,         // Processed sample rate
  "proc_bit": 24,                    // Processed bit depth
  "proc_channels": 2,                // Processed number of channels
  "loudnorm_json": {                 // Detailed loudness normalization report
    "input_i": "-33.26",
    "input_tp": "-5.01",
    "input_lra": "15.40",
    "input_thresh": "-44.70",
    "output_i": "-23.01",
    "output_tp": "-1.00",
    "output_lra": "11.50",
    "output_thresh": "-34.33",
    "normalization_type": "dynamic",
    "target_offset": "0.01"
  },
  "loudnorm_i": "-23.01",            // Integrated loudness after normalization
  "loudnorm_tp": "-1.00",            // True peak after normalization
  "loudnorm_lra": "11.50",           // Loudness range after normalization
  "orig_transcription": "ふくらはぎを擦るのはこれくらいにして、次は手のひらで揉んでいくわね" // Original transcription before refinement
}
```

Each `.tar` file typically contains **1024 data samples** (3072 files including `.flac`, `.json`, and `.txt` files), with the exception of the final split, which may contain fewer.

-----

## Dataset Statistics (from 2016-01 to 2022-12, still ongoing)

  - **Distribution of audio lengths:**

![](https://huggingface.co/datasets/OmniAICreator/ASMR-Archive-Processed/resolve/main/stats.png)

  - **Total duration:** 33922 hours, 24 minutes, and 15 seconds.

  - **Note:** These statistics are based on data from `2016-01` to `2022-12` and the dataset is still WIP.

-----

## Biases and Limitations

* **NSFW Content**: This dataset contains a significant amount of data derived from content originally marked as NSFW.
* **Gender Bias**: Due to the nature of the source material, the dataset is heavily skewed towards female voices.
* **Overlapping Speakers**: Some audio segments may contain instances where multiple speakers are talking simultaneously.
* **Inclusion of Sound Effects**: While the preprocessing pipeline is designed to isolate vocals, some segments may still contain residual sound effects commonly found in ASMR content.
* **Potential Transcription Errors**: Transcriptions are generated automatically by AI models and have not been manually verified. They are likely to contain errors and inaccuracies.

-----

## License

This dataset inherits the **[AGPLv3 license](https://choosealicense.com/licenses/agpl-3.0/)** from its original source datasets.

**Intended use** — This dataset is primarily designed for **educational and academic research. All use is at your own risk, and you must ensure compliance with applicable law.**

**NO WARRANTY** – This dataset is provided “as is” without any express or implied warranty.

## How to cite

```bibtex
@misc{ASMR-Archive-Processed,
  title        = {ASMR-Archive-Processed},
  author       = {OmniAICreator},
  year         = {2025},
  howpublished = {\url{https://huggingface.co/datasets/OmniAICreator/ASMR-Archive-Processed}},
}
```

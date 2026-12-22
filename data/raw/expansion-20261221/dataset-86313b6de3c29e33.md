---
license: cc-by-4.0
task_categories:
- audio-to-audio
- audio-classification
language:
- en
pretty_name: SSL Bus Compressor Control Voltage Dataset
size_categories:
- 100K<n<1M
---

# SSL Bus Compressor Control Voltage Dataset

This repository hosts a dataset for the analysis and modeling of dynamic range compression in an SSL-style bus compressor. The dataset includes paired input/output audio signals along with the corresponding control signal applied to the voltage-controlled amplifier, expressed directly as gain reduction in decibels.

This dataset is introduced in the paper, [Evaluating Dynamic Range Compressor Models Using Control-Voltage Measurements: an Approach and Dataset](https://arxiv.org/abs/2606.18573), to be presented at the 2026 DAFx conference in Cambridge, Mass., USA.

---

## Overview

Dynamic range compressors apply a time-varying gain to an input signal. In conventional datasets, only the input and output audio are available, requiring evaluation via proxy metrics defined on the waveform.

This dataset includes the control signal corresponding to the applied gain, enabling direct computation of error with respect to the underlying quantity of interest.

The control signal is stored as a WAV file but has been pre-scaled to represent gain reduction in dB.

---

## Dataset Summary

* **219** stereo input clips (30 seconds each)
* **90** compressor parameter permutations
* **19710** total input–output–control examples
* Sample rate: **44.1 kHz**
* Audio resolution: **24-bit**
* Control signal resolution: **32-bit**

Each input clip is processed under every control permutation.

---

## Source Audio

The music inputs are 219 stereo, 30-second excerpts drawn from multitrack recordings accessed through the Cambridge MT search interface. The source material follows the input set used in Gu et al., “Solid State Bus-Comp: A Large-Scale and Diverse Dataset for Dynamic Range Compressor Virtual Analog Modeling,” Proc. DAFx25, 2025.

Each source file contributed one pseudorandomly selected 30-second excerpt. Files not already sampled at 44.1 kHz were resampled, and excerpts were given 10 ms boundary fades before peak normalization to a maximum absolute sample value of 0.9.

Clip-level metadata is provided in `metadata/metadata_clips.parquet`, including source filename, excerpt start sample, sample rate, relative input path, and normalization factor.

---

## Contents

The dataset includes:

* Stereo input audio signals
* Corresponding hardware-processed output signals
* Control signals (CV) expressed as gain reduction (dB)
* Calibration signals for static and dynamic analysis
* Metadata describing compressor settings, derived parameters, and signal relationships

---

## Data Organization

All relationships between signals are defined explicitly in metadata tables. File paths in the metadata tables are relative to the repository root.

### Primary table

* `metadata/metadata_main.parquet`
  Defines all clip–permutation pairs and provides paths to:

  * input audio
  * output audio
  * CV (gain reduction)

Each row corresponds to a single input/output/CV example.

---

### Supporting tables

* `metadata/metadata_clips.parquet`
  Clip-level metadata (source, normalization, indexing)

* `metadata/metadata_permutation.parquet`
  Compressor parameter configurations (attack, release, ratio, etc.)

* `metadata/metadata_comp_vals.parquet`
  Component values and derived time constants for circuit-informed modeling

* `metadata/metadata_cal_inputs.parquet`
  Definitions of calibration input signals

* `metadata/metadata_cal.parquet`
  Calibration outputs across permutations

* `metadata/cc_calibration_summary.parquet`
  Summary of control constant derivation for CV[k] to gain-reduction conversion

---

### File structure

* `audio_in/` — input clips
* `audio_out/pXXX/` — processed outputs per permutation
* `cv/pXXX/` — control signals (gain reduction) per permutation
* `calibration_signals/audio_in/` — calibration inputs
* `calibration_signals/audio_out/pXXX/` — calibration audio outputs per permutation
* `calibration_signals/cv/pXXX/` — calibration control signals (gain reduction) per permutation
* `metadata/` — parquet tables

The filesystem layout is not required to infer relationships between signals. All mappings are defined in metadata.

---

## Calibration Signals

Calibration signals are included to support analysis of:

* Static compression curve (ramp signal)
* Attack and release behavior (burst signals)
* System delay and alignment (MLS signal)
* Control signal scaling

The control signals in the dataset have already been scaled to represent gain reduction in dB.

---

## Temporal Alignment

System latency was measured and compensated during capture. The input and output audio signals are aligned in time to within one sample.

All signals within a given control permutation were captured using a single MATLAB `audiostreamer` object, so any residual capture offset is consistent across the recorded channels for that permutation. Sub-threshold MLS calibration signals are included for each permutation to allow users to verify or refine alignment if needed.

For applications requiring exact alignment between the control signal and the audio, users may refine the control-signal offset by comparing the measured output with the input scaled by the measured gain trajectory.

---

## Important Notes

* Control signals are stored as WAV files but are **not audio signals**
* They may contain large DC components and are not bounded to [-1, 1]
* These signals should not be routed to audio playback systems
* File paths in the metadata are relative to the repository root
* All details of the data capture process can be found in the accompanying DAFx paper: [Evaluating Dynamic Range Compressor Models Using Control-Voltage Measurements: an Approach and Dataset](https://arxiv.org/abs/2606.18573). 

---

## Example Usage

### Python

This example downloads the metadata table, selects the first example, downloads only the corresponding input, output, and control-signal files, and plots the first 10 seconds.

```python
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import soundfile as sf
from huggingface_hub import hf_hub_download

repo_id = "bthomp23/SSL_bus_compressor_control_voltage_dataset"
repo_type = "dataset"

# Download metadata only
meta_path = hf_hub_download(
    repo_id=repo_id,
    repo_type=repo_type,
    filename="metadata/metadata_main.parquet",
)

metadata = pd.read_parquet(meta_path)
row = metadata.iloc[0]

# Download only the files needed for this example.
# Paths in the metadata are relative to the repository root.
x_path = hf_hub_download(repo_id=repo_id, repo_type=repo_type, filename=row["audio_in_path"])
y_path = hf_hub_download(repo_id=repo_id, repo_type=repo_type, filename=row["audio_out_path"])
g_path = hf_hub_download(repo_id=repo_id, repo_type=repo_type, filename=row["cv_path"])

# Read in data
x, fs_x = sf.read(x_path, always_2d=True)
y, fs_y = sf.read(y_path, always_2d=True)

# Not audio: gain reduction/control signal stored in a WAV container.
g, fs_g = sf.read(g_path, always_2d=True)

assert fs_x == fs_y == fs_g
assert len(x) == len(y) == len(g)

fs = fs_x
t = np.arange(len(x)) / fs

plot_length_sec = 10
idxs = t <= plot_length_sec

# Plot first channel of audio input/output and the control signal
plt.figure(figsize=(10, 6))

plt.subplot(2, 1, 1)
plt.plot(t[idxs], x[idxs, 0], label="Audio Input")
plt.plot(t[idxs], y[idxs, 0], label="Audio Output")
plt.xlabel("Time (s)")
plt.ylabel("Amplitude")
plt.legend()

plt.subplot(2, 1, 2)
plt.plot(t[idxs], g[idxs, 0], label="Control Signal")
plt.xlabel("Time (s)")
plt.ylabel("Gain (dB)")
plt.legend()

plt.tight_layout()
plt.show()
```

To download the full dataset snapshot locally instead, use:

```python
from huggingface_hub import snapshot_download

root = snapshot_download(
    repo_id="bthomp23/SSL_bus_compressor_control_voltage_dataset",
    repo_type="dataset",
)
```

### MATLAB

The files can also be downloaded directly from Hugging Face using `websave`.

```matlab
repo = "bthomp23/SSL_bus_compressor_control_voltage_dataset";
rev  = "main";
root = "https://huggingface.co/datasets/" + repo + "/resolve/" + rev + "/";

% Download the metadata file and read it into a table
metaFile = websave("metadata_main.parquet", root + "metadata/metadata_main.parquet");
metadata_table = parquetread(metaFile);

% Pull the first row
row = metadata_table(1,:);

% Make local directory for downloaded audio/control files
localDir = "SSLDataset";
if ~exist(localDir, "dir")
    mkdir(localDir);
end

% Download files. Paths in the metadata are relative to the repository root.
xFile = websave(fullfile(localDir, "x.wav"), root + string(row.audio_in_path));
yFile = websave(fullfile(localDir, "y.wav"), root + string(row.audio_out_path));
gFile = websave(fullfile(localDir, "g.wav"), root + string(row.cv_path));

% Read in data
[x, fsX] = audioread(xFile);
[y, fsY] = audioread(yFile);

% Not audio: gain reduction/control signal stored in a WAV container.
[g, fsG] = audioread(gFile);

assert(fsX == fsY && fsX == fsG)
assert(size(x,1) == size(y,1) && size(x,1) == size(g,1))

fs = fsX;
n = size(x,1);
t = (0:n-1).' / fs;

plotLength_sec = 10;
idxs = t <= plotLength_sec;

% Plot first channel of audio input/output and the control signal
lw = 1.5;

subplot(2,1,1)
plot(t(idxs), x(idxs,1), 'LineWidth', lw)
hold on
plot(t(idxs), y(idxs,1), 'LineWidth', lw)
xlabel('Time (s)');
ylabel('Amplitude');
legend('Audio Input', 'Audio Output', 'Location', 'best');
set(gca, "FontSize", 14)
hold off

subplot(2,1,2)
plot(t(idxs), g(idxs,1), 'LineWidth', lw)
xlabel('Time (s)');
ylabel('Gain (dB)');
legend('Control Signal', 'Location', 'best');
set(gca, "FontSize", 14);
```

---

## Intended Use

This dataset is intended for:

* Behavioral modeling of dynamics processors
* Control signal inference
* Evaluation of loss functions for compressor modeling
* Circuit-informed and gray-box modeling approaches
* Black-box and generative modeling approaches trained directly on gain trajectories

---

## License

This dataset is released under the CC-BY 4.0 license.

---

## Citation

If you use this dataset, please cite the dataset and accompanying paper.

### Dataset

```bibtex
@dataset{thompson2026sslbuscompressorcontrolvoltage,
  title  = {{SSL Bus Compressor Control Voltage Dataset}},
  author = {Thompson, Benjamin and Heilemann, Michael C.},
  year   = {2026},
  doi    = {10.60593/ur.d.31892026},
  url    = {https://doi.org/10.60593/ur.d.31892026},
}
```

### Paper

```bibtex
@misc{thompson2026evaluatingdynamicrangecompressor,
  title         = {Evaluating Dynamic Range Compressor Models Using Control-Voltage Measurements: an Approach and Dataset},
  author        = {Benjamin R. Thompson and Michael C. Heilemann},
  year          = {2026},
  eprint        = {2606.18573},
  archivePrefix = {arXiv},
  primaryClass  = {eess.AS},
  url           = {https://arxiv.org/abs/2606.18573},
}
```

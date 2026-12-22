---
dataset_info:
  config_name: default
  features:
  - name: image
    dtype:
      image:
        decode: false
  - name: xml_content
    dtype: string
  - name: filename
    dtype: string
  - name: project_name
    dtype: string
  splits:
  - name: train
    num_examples: 152786
    num_bytes: 1870211257064
  download_size: 1870211257064
  dataset_size: 1870211257064
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train/**/*.parquet
tags:
- image-to-text
- htr
- trocr
- transcription
- pagexml
license: mit
task_categories:
- image-text-to-text
language:
- de
pretty_name: German of the 19th century
---

# Dataset Card for image-text_zh-regierungsratsprotokolle

This dataset was created using pagexml-hf converter from Transkribus PageXML data.

## Dataset Summary

This dataset contains 152786 images.

The document includes images and transcriptions of Regierungsratsprotokolle, transcribed within the frame of a project by the State Archives of Zurich.
For more information see: (https://www.zentraleserien.zh.ch/home)

Geographical scope: Switzerland<br>Period: 1803-1883<br>Languages: German<br>Type of document: Protocols<br>Provenance: State Archives of Zurich<br>

### The Following Signatures are Included

- MM_1_001
- MM_1_002
- MM_1_003
- MM_1_004
- MM_1_005
- MM_1_006
- MM_1_007
- MM_1_008
- MM_1_009
- MM_1_010
- MM_1_011
- MM_1_012
- MM_1_013
- MM_1_014
- MM_1_015
- MM_1_016
- MM_1_017
- MM_1_018
- MM_1_019
- MM_1_020
- MM_1_021
- MM_1_022
- MM_1_023
- MM_1_024
- MM_1_025
- MM_1_026
- MM_1_027
- MM_1_028
- MM_1_029
- MM_1_030
- MM_1_031
- MM_1_032
- MM_1_033
- MM_1_034
- MM_1_035
- MM_1_036
- MM_1_037
- MM_1_038
- MM_1_039
- MM_1_040
- MM_1_041
- MM_1_042
- MM_1_043
- MM_1_044
- MM_1_045
- MM_1_046
- MM_1_047
- MM_1_048
- MM_1_049
- MM_1_050
- MM_1_051
- MM_1_052
- MM_1_053
- MM_1_054
- MM_1_055
- MM_1_056
- MM_1_057
- MM_1_058
- MM_1_059
- MM_1_060
- MM_1_061
- MM_1_062
- MM_1_063
- MM_1_064
- MM_1_065
- MM_1_066
- MM_1_067
- MM_1_068
- MM_1_069
- MM_1_070
- MM_1_071
- MM_1_072
- MM_1_073
- MM_1_074
- MM_1_075
- MM_1_076
- MM_1_077
- MM_1_078
- MM_1_079
- MM_1_080
- MM_1_081
- MM_1_082
- MM_1_083
- MM_1_084
- MM_1_085
- MM_1_086
- MM_1_087
- MM_1_088
- MM_1_089
- MM_1_090
- MM_1_091
- MM_1_092
- MM_1_093
- MM_1_094
- MM_1_095
- MM_1_096
- MM_1_097
- MM_1_098
- MM_1_099
- MM_1_100
- MM_1_101
- MM_1_102
- MM_1_103
- MM_1_104
- MM_1_105
- MM_1_106
- MM_1_107
- MM_1_108
- MM_2_101
- MM_2_102
- MM_2_103
- MM_2_104
- MM_2_105
- MM_2_106
- MM_2_107
- MM_2_108
- MM_2_109
- MM_2_110
- MM_2_111
- MM_2_112
- MM_2_113
- MM_2_114
- MM_2_115
- MM_2_116
- MM_2_117
- MM_2_118
- MM_2_119
- MM_2_120
- MM_2_121
- MM_2_122
- MM_2_123
- MM_2_124
- MM_2_126
- MM_2_127
- MM_2_128
- MM_2_129
- MM_2_130
- MM_2_131
- MM_2_132
- MM_2_133
- MM_2_134
- MM_2_135
- MM_2_136
- MM_2_137
- MM_2_139
- MM_2_140
- MM_2_141
- MM_2_142
- MM_2_143
- MM_2_144
- MM_2_145
- MM_2_146
- MM_2_147
- MM_2_148
- MM_2_149
- MM_2_150
- MM_2_151
- MM_2_152
- MM_2_153
- MM_2_154
- MM_2_155
- MM_2_156
- MM_2_157
- MM_2_158
- MM_2_159
- MM_2_160
- MM_2_161
- MM_2_162
- MM_2_163
- MM_2_164
- MM_2_165
- MM_2_166
- MM_2_167
- MM_2_168
- MM_2_169
- MM_2_170
- MM_2_171
- MM_2_172
- MM_2_173
- MM_2_174
- MM_2_175
- MM_2_176
- MM_2_177
- MM_2_178
- MM_2_179
- MM_2_180
- MM_2_181
- MM_2_182
- MM_2_183
- MM_2_184
- MM_2_185
- MM_2_186
- MM_2_187
- MM_2_188
- MM_2_189
- MM_2_190
- MM_2_191
- MM_2_192
- MM_2_193
- MM_2_194
- MM_2_195
- MM_2_196
- MM_2_197
- MM_2_198
- MM_2_199
- MM_2_200
- MM_2_201
- MM_2_202
- MM_2_203
- MM_2_204
- MM_2_205
- MM_2_206
- MM_2_207
- MM_2_208
- MM_2_209
- MM_2_210
- MM_2_211
- MM_2_212
- MM_2_213
- MM_2_214
- MM_2_215
- MM_2_216
- MM_2_217
- MM_2_218
- MM_2_219
- MM_2_220
- MM_2_221
- MM_2_222
- MM_2_223
- MM_2_224
- MM_2_225
- MM_2_226
- MM_2_227
- MM_2_228
- MM_2_229
- MM_2_230
- MM_2_231
- MM_2_232
- MM_2_233
- MM_2_234
- MM_2_235
- MM_2_236
- MM_2_237
- MM_2_238
- MM_2_239
- MM_2_240
- MM_2_241
- MM_2_242
- MM_2_243
- MM_2_244
- MM_2_247
- MM_2_248
- MM_2_249
- MM_2_251
- MM_2_253
- MM_2_254

## Dataset Structure

### Data Splits

- **train**: 152786 samples

### Dataset Size

- Approximate total size: 1783572.44 MB
- Total samples: 152786

### Features

- **image**: `Image(mode=None, decode=False)`
- **xml_content**: `Value('string')`
- **filename**: `Value('string')`
- **project_name**: `Value('string')`

## Data Organization

Data is organized as parquet shards by split and project:
```
data/
├── <split>/
│   └── <project_name>/
│       └── <timestamp>-<shard>.parquet
```

The HuggingFace Hub automatically merges all parquet files when loading the dataset.

## Usage

```python
from datasets import load_dataset

# Load entire dataset
dataset = load_dataset("dh-unibe/transkribus-exports-11481-raw-xml") 

# Load specific split
train_dataset = load_dataset("dh-unibe/transkribus-exports-11481-raw-xml", split="train")
```
---
license: apache-2.0
dataset_info:
- config_name: mixtral_refinedweb_categories
  features:
  - name: hypothesis
    dtype: string
  - name: text
    dtype: string
  - name: labels
    dtype: int64
  - name: category
    dtype: string
  splits:
  - name: train
    num_bytes: 679252117
    num_examples: 739362
  download_size: 93960048
  dataset_size: 679252117
- config_name: mixtral_refinedweb_characteristics
  features:
  - name: hypothesis
    dtype: string
  - name: text
    dtype: string
  - name: labels
    dtype: int64
  splits:
  - name: train
    num_bytes: 508301784
    num_examples: 543242
  download_size: 76811839
  dataset_size: 508301784
- config_name: mixtral_refinedweb_nli
  features:
  - name: hypothesis
    dtype: string
  - name: text
    dtype: string
  - name: labels
    dtype: int64
  - name: hypo_topic
    dtype: string
  - name: topic_id
    dtype: int64
  - name: topic_prob
    dtype: float64
  - name: __index_level_0__
    dtype: int64
  splits:
  - name: train
    num_bytes: 99039674
    num_examples: 94428
  download_size: 60993629
  dataset_size: 99039674
- config_name: mixtral_written_texts_for_tasks
  features:
  - name: hypothesis
    dtype: string
  - name: text
    dtype: string
  - name: labels
    dtype: int64
  - name: text_type
    dtype: string
  - name: text_style
    dtype: string
  - name: profession
    dtype: string
  - name: task_description
    dtype: string
  - name: task_hypotheses
    sequence: string
  splits:
  - name: train
    num_bytes: 117675112
    num_examples: 105806
  download_size: 17224265
  dataset_size: 117675112
- config_name: mixtral_written_texts_for_tasks_v2
  features:
  - name: hypothesis
    dtype: string
  - name: text
    dtype: string
  - name: labels
    dtype: int64
  - name: text_type
    dtype: string
  - name: text_style
    dtype: string
  - name: profession
    dtype: string
  - name: task_description
    dtype: string
  - name: task_hypotheses
    sequence: string
  splits:
  - name: train
    num_bytes: 186470635
    num_examples: 156096
  download_size: 29446549
  dataset_size: 186470635
- config_name: mixtral_written_texts_for_tasks_v3
  features:
  - name: hypothesis
    dtype: string
  - name: text
    dtype: string
  - name: labels
    dtype: int64
  - name: text_type
    dtype: string
  - name: text_style
    dtype: string
  - name: profession
    dtype: string
  - name: task_description
    dtype: string
  - name: task_hypotheses
    sequence: string
  - name: prompt_and_tasks_version
    dtype: string
  - name: prompt_formatted
    dtype: string
  splits:
  - name: train
    num_bytes: 1610534901
    num_examples: 679516
  download_size: 131534115
  dataset_size: 1610534901
- config_name: mixtral_written_texts_for_tasks_v4
  features:
  - name: hypothesis
    dtype: string
  - name: text
    dtype: string
  - name: labels
    dtype: int64
  - name: text_type
    dtype: string
  - name: text_style
    dtype: string
  - name: profession
    dtype: string
  - name: task_description
    dtype: string
  - name: task_hypotheses
    sequence: string
  - name: prompt_and_tasks_version
    dtype: string
  - name: prompt_formatted
    dtype: string
  splits:
  - name: train
    num_bytes: 726038875
    num_examples: 308586
  download_size: 68208727
  dataset_size: 726038875
configs:
- config_name: mixtral_refinedweb_categories
  data_files:
  - split: train
    path: mixtral_refinedweb_categories/train-*
- config_name: mixtral_refinedweb_characteristics
  data_files:
  - split: train
    path: mixtral_refinedweb_characteristics/train-*
- config_name: mixtral_refinedweb_nli
  data_files:
  - split: train
    path: mixtral_refinedweb_nli/train-*
- config_name: mixtral_written_texts_for_tasks
  data_files:
  - split: train
    path: mixtral_written_texts_for_tasks/train-*
- config_name: mixtral_written_texts_for_tasks_v2
  data_files:
  - split: train
    path: mixtral_written_texts_for_tasks_v2/train-*
- config_name: mixtral_written_texts_for_tasks_v3
  data_files:
  - split: train
    path: mixtral_written_texts_for_tasks_v3/train-*
- config_name: mixtral_written_texts_for_tasks_v4
  data_files:
  - split: train
    path: mixtral_written_texts_for_tasks_v4/train-*
---

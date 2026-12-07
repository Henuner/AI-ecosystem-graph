---
license: other
language:
- en
task_categories:
- text-generation
configs:
- config_name: sft_2m
  data_files:
  - split: train
    path: sft_2m/*.parquet
- config_name: rl_envs_2m
  data_files:
  - split: train
    path: native/*/rl.parquet
  - split: calibration
    path: native/*/calibration.parquet
  - split: dev
    path: native/*/dev.parquet
  - split: test
    path: native/*/test.parquet
- config_name: sft_sources
  data_files:
  - split: train
    path: native/*/sft.parquet
- config_name: code_native_conditioned_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-native-conditioned-2m-v1/sft_2m/*.parquet
- config_name: code_native_conditioned_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-native-conditioned-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-native-conditioned-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-native-conditioned-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-native-conditioned-2m-v1/native/*/test.parquet
- config_name: chat_natural_alpaca_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-natural-alpaca-2m-v1/sft_2m/*.parquet
- config_name: chat_natural_alpaca_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-natural-alpaca-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-natural-alpaca-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-natural-alpaca-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-natural-alpaca-2m-v1/native/*/test.parquet
- config_name: code_authentic_body_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-authentic-body-2m-v1/sft_2m/*.parquet
- config_name: code_authentic_body_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-authentic-body-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-authentic-body-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-authentic-body-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-authentic-body-2m-v1/native/*/test.parquet
- config_name: code_authentic_body_fast_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-authentic-body-fast-2m-v1/sft_2m/*.parquet
- config_name: code_authentic_body_fast_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-authentic-body-fast-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-authentic-body-fast-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-authentic-body-fast-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-authentic-body-fast-2m-v1/native/*/test.parquet
- config_name: code_authentic_body_16m_v1_sft
  data_files:
  - split: train
    path: variants/code-authentic-body-16m-v1/sft_2m/*.parquet
- config_name: code_authentic_body_16m_v1_envs
  data_files:
  - split: train
    path: variants/code-authentic-body-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-authentic-body-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-authentic-body-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-authentic-body-16m-v1/native/*/test.parquet
- config_name: code_basic_skills_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-basic-skills-2m-v1/sft_2m/*.parquet
- config_name: code_basic_skills_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-basic-skills-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-basic-skills-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-basic-skills-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-basic-skills-2m-v1/native/*/test.parquet
- config_name: code_native_conditioned_16m_v1_sft
  data_files:
  - split: train
    path: variants/code-native-conditioned-16m-v1/sft_2m/*.parquet
- config_name: code_native_conditioned_16m_v1_envs
  data_files:
  - split: train
    path: variants/code-native-conditioned-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-native-conditioned-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-native-conditioned-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-native-conditioned-16m-v1/native/*/test.parquet
- config_name: chat_assistant_only_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-assistant-only-2m-v1/sft_2m/*.parquet
- config_name: chat_assistant_only_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-assistant-only-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-assistant-only-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-assistant-only-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-assistant-only-2m-v1/native/*/test.parquet
- config_name: code_clear_reference_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-clear-reference-2m-v1/sft_2m/*.parquet
- config_name: code_clear_reference_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-clear-reference-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-clear-reference-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-clear-reference-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-clear-reference-2m-v1/native/*/test.parquet
- config_name: code_basic_skills_16m_v1_sft
  data_files:
  - split: train
    path: variants/code-basic-skills-16m-v1/sft_2m/*.parquet
- config_name: code_basic_skills_16m_v1_envs
  data_files:
  - split: train
    path: variants/code-basic-skills-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-basic-skills-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-basic-skills-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-basic-skills-16m-v1/native/*/test.parquet
- config_name: mbpp_calibrated_2m_v1_sft
  data_files:
  - split: train
    path: variants/mbpp-calibrated-2m-v1/sft_2m/*.parquet
- config_name: mbpp_calibrated_2m_v1_envs
  data_files:
  - split: train
    path: variants/mbpp-calibrated-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/mbpp-calibrated-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/mbpp-calibrated-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/mbpp-calibrated-2m-v1/native/*/test.parquet
- config_name: chat_assistant_only_16m_v1_sft
  data_files:
  - split: train
    path: variants/chat-assistant-only-16m-v1/sft_2m/*.parquet
- config_name: chat_assistant_only_16m_v1_envs
  data_files:
  - split: train
    path: variants/chat-assistant-only-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-assistant-only-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-assistant-only-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-assistant-only-16m-v1/native/*/test.parquet
- config_name: chat_assistant_ending_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-assistant-ending-2m-v1/sft_2m/*.parquet
- config_name: chat_assistant_ending_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-assistant-ending-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-assistant-ending-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-assistant-ending-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-assistant-ending-2m-v1/native/*/test.parquet
- config_name: chat_assistant_adamw_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-assistant-adamw-2m-v1/sft_2m/*.parquet
- config_name: chat_assistant_adamw_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-assistant-adamw-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-assistant-adamw-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-assistant-adamw-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-assistant-adamw-2m-v1/native/*/test.parquet
- config_name: code_clear_reference_16m_v1_sft
  data_files:
  - split: train
    path: variants/code-clear-reference-16m-v1/sft_2m/*.parquet
- config_name: code_clear_reference_16m_v1_envs
  data_files:
  - split: train
    path: variants/code-clear-reference-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-clear-reference-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-clear-reference-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-clear-reference-16m-v1/native/*/test.parquet
- config_name: code_calibrated_16m_v1_sft
  data_files:
  - split: train
    path: variants/code-calibrated-16m-v1/sft_2m/*.parquet
- config_name: code_calibrated_16m_v1_envs
  data_files:
  - split: train
    path: variants/code-calibrated-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-calibrated-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-calibrated-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-calibrated-16m-v1/native/*/test.parquet
- config_name: humaneval_calibrated_16m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-calibrated-16m-v1/sft_2m/*.parquet
- config_name: humaneval_calibrated_16m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-calibrated-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-calibrated-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-calibrated-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-calibrated-16m-v1/native/*/test.parquet
- config_name: chat_original_short_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-short-2m-v1/sft_2m/*.parquet
- config_name: chat_original_short_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-short-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-short-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-short-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-short-2m-v1/native/*/test.parquet
- config_name: mbpp_calibrated_16m_v1_sft
  data_files:
  - split: train
    path: variants/mbpp-calibrated-16m-v1/sft_2m/*.parquet
- config_name: mbpp_calibrated_16m_v1_envs
  data_files:
  - split: train
    path: variants/mbpp-calibrated-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/mbpp-calibrated-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/mbpp-calibrated-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/mbpp-calibrated-16m-v1/native/*/test.parquet
- config_name: chat_quality_gated_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-quality-gated-2m-v1/sft_2m/*.parquet
- config_name: chat_quality_gated_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-quality-gated-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-quality-gated-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-quality-gated-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-quality-gated-2m-v1/native/*/test.parquet
- config_name: chat_original_short_gated_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-short-gated-2m-v1/sft_2m/*.parquet
- config_name: chat_original_short_gated_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-short-gated-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-short-gated-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-short-gated-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-short-gated-2m-v1/native/*/test.parquet
- config_name: math_full_reference_16m_v1_sft
  data_files:
  - split: train
    path: variants/math-full-reference-16m-v1/sft_2m/*.parquet
- config_name: math_full_reference_16m_v1_envs
  data_files:
  - split: train
    path: variants/math-full-reference-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/math-full-reference-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/math-full-reference-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/math-full-reference-16m-v1/native/*/test.parquet
- config_name: basic_python_initialized_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-initialized-2m-v1/sft_2m/*.parquet
- config_name: basic_python_initialized_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-initialized-2m-v1/native/*/rl.parquet
  - split: dev
    path: variants/basic-python-initialized-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-initialized-2m-v1/native/*/test.parquet
- config_name: chat_original_short_16m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-short-16m-v1/sft_2m/*.parquet
- config_name: chat_original_short_16m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-short-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-short-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-short-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-short-16m-v1/native/*/test.parquet
- config_name: chat_original_short_gated_16m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-short-gated-16m-v1/sft_2m/*.parquet
- config_name: chat_original_short_gated_16m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-short-gated-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-short-gated-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-short-gated-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-short-gated-16m-v1/native/*/test.parquet
- config_name: chat_original_short_adamw_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-short-adamw-2m-v1/sft_2m/*.parquet
- config_name: chat_original_short_adamw_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-short-adamw-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-short-adamw-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-short-adamw-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-short-adamw-2m-v1/native/*/test.parquet
- config_name: humaneval_rl_stable_1e_05_16m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-rl-stable-1e-05-16m-v1/sft_2m/*.parquet
- config_name: humaneval_rl_stable_1e_05_16m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-rl-stable-1e-05-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-rl-stable-1e-05-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-rl-stable-1e-05-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-rl-stable-1e-05-16m-v1/native/*/test.parquet
- config_name: humaneval_rl_stable_3e_05_16m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-rl-stable-3e-05-16m-v1/sft_2m/*.parquet
- config_name: humaneval_rl_stable_3e_05_16m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-rl-stable-3e-05-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-rl-stable-3e-05-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-rl-stable-3e-05-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-rl-stable-3e-05-16m-v1/native/*/test.parquet
- config_name: basic_python_original_skills_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-original-skills-2m-v1/sft_2m/*.parquet
- config_name: basic_python_original_skills_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-original-skills-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-original-skills-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-original-skills-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-original-skills-2m-v1/native/*/test.parquet
- config_name: humaneval_rl_stable_1e_06_16m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-rl-stable-1e-06-16m-v1/sft_2m/*.parquet
- config_name: humaneval_rl_stable_1e_06_16m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-rl-stable-1e-06-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-rl-stable-1e-06-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-rl-stable-1e-06-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-rl-stable-1e-06-16m-v1/native/*/test.parquet
- config_name: chat_original_short_initialized_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-short-initialized-2m-v1/sft_2m/*.parquet
- config_name: chat_original_short_initialized_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-short-initialized-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-short-initialized-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-short-initialized-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-short-initialized-2m-v1/native/*/test.parquet
- config_name: chat_original_verified_adamw_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-verified-adamw-2m-v1/sft_2m/*.parquet
- config_name: chat_original_verified_adamw_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-verified-adamw-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-verified-adamw-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-verified-adamw-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-verified-adamw-2m-v1/native/*/test.parquet
- config_name: chat_original_verified_initialized_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-verified-initialized-2m-v1/sft_2m/*.parquet
- config_name: chat_original_verified_initialized_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-verified-initialized-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-verified-initialized-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-verified-initialized-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-verified-initialized-2m-v1/native/*/test.parquet
- config_name: basic_python_original_skills_2m_v2_sft
  data_files:
  - split: train
    path: variants/basic-python-original-skills-2m-v2/sft_2m/*.parquet
- config_name: basic_python_original_skills_2m_v2_envs
  data_files:
  - split: train
    path: variants/basic-python-original-skills-2m-v2/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-original-skills-2m-v2/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-original-skills-2m-v2/native/*/dev.parquet
  - split: test
    path: variants/basic-python-original-skills-2m-v2/native/*/test.parquet
- config_name: basic_python_dolci_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-dolci-2m-v1/sft_2m/*.parquet
- config_name: basic_python_dolci_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-dolci-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-dolci-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-dolci-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-dolci-2m-v1/native/*/test.parquet
- config_name: basic_python_dolci_2m_v2_sft
  data_files:
  - split: train
    path: variants/basic-python-dolci-2m-v2/sft_2m/*.parquet
- config_name: basic_python_dolci_2m_v2_envs
  data_files:
  - split: train
    path: variants/basic-python-dolci-2m-v2/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-dolci-2m-v2/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-dolci-2m-v2/native/*/dev.parquet
  - split: test
    path: variants/basic-python-dolci-2m-v2/native/*/test.parquet
- config_name: humaneval_rl_tempered_0p6_16m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-rl-tempered-0p6-16m-v1/sft_2m/*.parquet
- config_name: humaneval_rl_tempered_0p6_16m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-rl-tempered-0p6-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-rl-tempered-0p6-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-rl-tempered-0p6-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-rl-tempered-0p6-16m-v1/native/*/test.parquet
- config_name: chat_original_continuation_source_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-continuation-source-2m-v1/sft_2m/*.parquet
- config_name: chat_original_continuation_source_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-continuation-source-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-continuation-source-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-continuation-source-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-continuation-source-2m-v1/native/*/test.parquet
- config_name: chat_original_continuation_initialized_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-continuation-initialized-2m-v1/sft_2m/*.parquet
- config_name: chat_original_continuation_initialized_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-continuation-initialized-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-continuation-initialized-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-continuation-initialized-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-continuation-initialized-2m-v1/native/*/test.parquet
- config_name: chat_original_continuation_verified_source_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-continuation-verified-source-2m-v1/sft_2m/*.parquet
- config_name: chat_original_continuation_verified_source_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-continuation-verified-source-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-continuation-verified-source-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-continuation-verified-source-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-continuation-verified-source-2m-v1/native/*/test.parquet
- config_name: math_rl_tempered_0p6_2m_v1_sft
  data_files:
  - split: train
    path: variants/math-rl-tempered-0p6-2m-v1/sft_2m/*.parquet
- config_name: math_rl_tempered_0p6_2m_v1_envs
  data_files:
  - split: train
    path: variants/math-rl-tempered-0p6-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/math-rl-tempered-0p6-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/math-rl-tempered-0p6-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/math-rl-tempered-0p6-2m-v1/native/*/test.parquet
- config_name: basic_python_calibrated_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-calibrated-2m-v1/sft_2m/*.parquet
- config_name: basic_python_calibrated_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-calibrated-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-calibrated-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-calibrated-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-calibrated-2m-v1/native/*/test.parquet
- config_name: basic_python_diverse_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-diverse-2m-v1/sft_2m/*.parquet
- config_name: basic_python_diverse_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-diverse-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-diverse-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-diverse-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-diverse-2m-v1/native/*/test.parquet
- config_name: humaneval_rl_temperature_only_0p2_16m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-rl-temperature-only-0p2-16m-v1/sft_2m/*.parquet
- config_name: humaneval_rl_temperature_only_0p2_16m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-rl-temperature-only-0p2-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-rl-temperature-only-0p2-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-rl-temperature-only-0p2-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-rl-temperature-only-0p2-16m-v1/native/*/test.parquet
- config_name: math_rl_balanced_2m_v1_sft
  data_files:
  - split: train
    path: variants/math-rl-balanced-2m-v1/sft_2m/*.parquet
- config_name: math_rl_balanced_2m_v1_envs
  data_files:
  - split: train
    path: variants/math-rl-balanced-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/math-rl-balanced-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/math-rl-balanced-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/math-rl-balanced-2m-v1/native/*/test.parquet
- config_name: basic_python_single_expression_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-single-expression-2m-v1/sft_2m/*.parquet
- config_name: basic_python_single_expression_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-single-expression-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-single-expression-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-single-expression-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-single-expression-2m-v1/native/*/test.parquet
- config_name: chat_original_factual_initialized_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-factual-initialized-2m-v1/sft_2m/*.parquet
- config_name: chat_original_factual_initialized_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-factual-initialized-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-factual-initialized-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-factual-initialized-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-factual-initialized-2m-v1/native/*/test.parquet
- config_name: chat_original_factual_source_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-factual-source-2m-v1/sft_2m/*.parquet
- config_name: chat_original_factual_source_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-factual-source-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-factual-source-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-factual-source-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-factual-source-2m-v1/native/*/test.parquet
- config_name: humaneval_rl_frozen_embedding_16m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-rl-frozen-embedding-16m-v1/sft_2m/*.parquet
- config_name: humaneval_rl_frozen_embedding_16m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-rl-frozen-embedding-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-rl-frozen-embedding-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-rl-frozen-embedding-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-rl-frozen-embedding-16m-v1/native/*/test.parquet
- config_name: humaneval_rl_centered_16m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-rl-centered-16m-v1/sft_2m/*.parquet
- config_name: humaneval_rl_centered_16m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-rl-centered-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-rl-centered-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-rl-centered-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-rl-centered-16m-v1/native/*/test.parquet
- config_name: chat_original_verified_tempered_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-verified-tempered-2m-v1/sft_2m/*.parquet
- config_name: chat_original_verified_tempered_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-verified-tempered-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-verified-tempered-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-verified-tempered-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-verified-tempered-2m-v1/native/*/test.parquet
- config_name: basic_python_diverse_calibrated_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-diverse-calibrated-2m-v1/sft_2m/*.parquet
- config_name: basic_python_diverse_calibrated_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-diverse-calibrated-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-diverse-calibrated-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-diverse-calibrated-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-diverse-calibrated-2m-v1/native/*/test.parquet
- config_name: code_verified_reference_16m_v1_sft
  data_files:
  - split: train
    path: variants/code-verified-reference-16m-v1/sft_2m/*.parquet
- config_name: code_verified_reference_16m_v1_envs
  data_files:
  - split: train
    path: variants/code-verified-reference-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-verified-reference-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-verified-reference-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-verified-reference-16m-v1/native/*/test.parquet
- config_name: chat_frozen_embedding_low_rate_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-frozen-embedding-low-rate-2m-v1/sft_2m/*.parquet
- config_name: chat_frozen_embedding_low_rate_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-frozen-embedding-low-rate-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-frozen-embedding-low-rate-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-frozen-embedding-low-rate-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-frozen-embedding-low-rate-2m-v1/native/*/test.parquet
- config_name: chat_initialized_low_rate_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-initialized-low-rate-2m-v1/sft_2m/*.parquet
- config_name: chat_initialized_low_rate_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-initialized-low-rate-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-initialized-low-rate-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-initialized-low-rate-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-initialized-low-rate-2m-v1/native/*/test.parquet
- config_name: chat_native_low_rate_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-native-low-rate-2m-v1/sft_2m/*.parquet
- config_name: chat_native_low_rate_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-native-low-rate-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-native-low-rate-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-native-low-rate-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-native-low-rate-2m-v1/native/*/test.parquet
- config_name: arithmetic_rl_batch16_256k_16m_v1_sft
  data_files:
  - split: train
    path: variants/arithmetic-rl-batch16-256k-16m-v1/sft_2m/*.parquet
- config_name: arithmetic_rl_batch16_256k_16m_v1_envs
  data_files:
  - split: train
    path: variants/arithmetic-rl-batch16-256k-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/arithmetic-rl-batch16-256k-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/arithmetic-rl-batch16-256k-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/arithmetic-rl-batch16-256k-16m-v1/native/*/test.parquet
- config_name: arithmetic_rl_batch16_256k_16m_v2_sft
  data_files:
  - split: train
    path: variants/arithmetic-rl-batch16-256k-16m-v2/sft_2m/*.parquet
- config_name: arithmetic_rl_batch16_256k_16m_v2_envs
  data_files:
  - split: train
    path: variants/arithmetic-rl-batch16-256k-16m-v2/native/*/rl.parquet
  - split: calibration
    path: variants/arithmetic-rl-batch16-256k-16m-v2/native/*/calibration.parquet
  - split: dev
    path: variants/arithmetic-rl-batch16-256k-16m-v2/native/*/dev.parquet
  - split: test
    path: variants/arithmetic-rl-batch16-256k-16m-v2/native/*/test.parquet
- config_name: chat_only_calibrated_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-only-calibrated-2m-v1/sft_2m/*.parquet
- config_name: chat_only_calibrated_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-only-calibrated-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-only-calibrated-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-only-calibrated-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-only-calibrated-2m-v1/native/*/test.parquet
- config_name: dpo_native_low_rate_2m_v1_sft
  data_files:
  - split: train
    path: variants/dpo-native-low-rate-2m-v1/sft_2m/*.parquet
- config_name: dpo_native_low_rate_2m_v1_envs
  data_files:
  - split: train
    path: variants/dpo-native-low-rate-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/dpo-native-low-rate-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/dpo-native-low-rate-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/dpo-native-low-rate-2m-v1/native/*/test.parquet
- config_name: basic_python_diverse_8m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-diverse-8m-v1/sft_2m/*.parquet
- config_name: basic_python_diverse_8m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-diverse-8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-diverse-8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-diverse-8m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-diverse-8m-v1/native/*/test.parquet
- config_name: chat_native_low_rate_8m_v1_sft
  data_files:
  - split: train
    path: variants/chat-native-low-rate-8m-v1/sft_2m/*.parquet
- config_name: chat_native_low_rate_8m_v1_envs
  data_files:
  - split: train
    path: variants/chat-native-low-rate-8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-native-low-rate-8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-native-low-rate-8m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-native-low-rate-8m-v1/native/*/test.parquet
- config_name: gsm_rl_balanced_batch16_256k_2m_v1_sft
  data_files:
  - split: train
    path: variants/gsm-rl-balanced-batch16-256k-2m-v1/sft_2m/*.parquet
- config_name: gsm_rl_balanced_batch16_256k_2m_v1_envs
  data_files:
  - split: train
    path: variants/gsm-rl-balanced-batch16-256k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm-rl-balanced-batch16-256k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm-rl-balanced-batch16-256k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm-rl-balanced-batch16-256k-2m-v1/native/*/test.parquet
- config_name: chat_original_punctuation_native_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-punctuation-native-2m-v1/sft_2m/*.parquet
- config_name: chat_original_punctuation_native_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-punctuation-native-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-punctuation-native-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-punctuation-native-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-punctuation-native-2m-v1/native/*/test.parquet
- config_name: basic_rl_suite_units_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-rl-suite-units-2m-v1/sft_2m/*.parquet
- config_name: basic_rl_suite_units_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-rl-suite-units-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-rl-suite-units-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-rl-suite-units-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-rl-suite-units-2m-v1/native/*/test.parquet
- config_name: chat_dolci_original_native_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-dolci-original-native-2m-v1/sft_2m/*.parquet
- config_name: chat_dolci_original_native_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-dolci-original-native-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-dolci-original-native-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-dolci-original-native-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-dolci-original-native-2m-v1/native/*/test.parquet
- config_name: humaneval_rl_suite_units_16m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-rl-suite-units-16m-v1/sft_2m/*.parquet
- config_name: humaneval_rl_suite_units_16m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-rl-suite-units-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-rl-suite-units-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-rl-suite-units-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-rl-suite-units-16m-v1/native/*/test.parquet
- config_name: chat_original_punctuation_ending8_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-punctuation-ending8-2m-v1/sft_2m/*.parquet
- config_name: chat_original_punctuation_ending8_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-punctuation-ending8-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-punctuation-ending8-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-punctuation-ending8-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-punctuation-ending8-2m-v1/native/*/test.parquet
- config_name: basic_python_full_source_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-full-source-2m-v1/sft_2m/*.parquet
- config_name: basic_python_full_source_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-full-source-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-full-source-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-full-source-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-full-source-2m-v1/native/*/test.parquet
- config_name: basic_python_full_source_body_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-full-source-body-2m-v1/sft_2m/*.parquet
- config_name: basic_python_full_source_body_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-full-source-body-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-full-source-body-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-full-source-body-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-full-source-body-2m-v1/native/*/test.parquet
- config_name: chat_calibrated_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-calibrated-2m-v1/sft_2m/*.parquet
- config_name: chat_calibrated_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-calibrated-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-calibrated-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-calibrated-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-calibrated-2m-v1/native/*/test.parquet
- config_name: dpo_calibrated_2m_v1_sft
  data_files:
  - split: train
    path: variants/dpo-calibrated-2m-v1/sft_2m/*.parquet
- config_name: dpo_calibrated_2m_v1_envs
  data_files:
  - split: train
    path: variants/dpo-calibrated-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/dpo-calibrated-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/dpo-calibrated-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/dpo-calibrated-2m-v1/native/*/test.parquet
- config_name: code_original_broader_eval_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-original-broader-eval-2m-v1/sft_2m/*.parquet
- config_name: code_original_broader_eval_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-original-broader-eval-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-original-broader-eval-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-original-broader-eval-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-original-broader-eval-2m-v1/native/*/test.parquet
- config_name: basic_python_full_source_native_body_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-full-source-native-body-2m-v1/sft_2m/*.parquet
- config_name: basic_python_full_source_native_body_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-full-source-native-body-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-full-source-native-body-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-full-source-native-body-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-full-source-native-body-2m-v1/native/*/test.parquet
- config_name: basic_rl_permissive_batch16_256k_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-rl-permissive-batch16-256k-2m-v1/sft_2m/*.parquet
- config_name: basic_rl_permissive_batch16_256k_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-rl-permissive-batch16-256k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-rl-permissive-batch16-256k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-rl-permissive-batch16-256k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-rl-permissive-batch16-256k-2m-v1/native/*/test.parquet
- config_name: basic_rl_permissive_batch4_64k_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-rl-permissive-batch4-64k-2m-v1/sft_2m/*.parquet
- config_name: basic_rl_permissive_batch4_64k_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-rl-permissive-batch4-64k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-rl-permissive-batch4-64k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-rl-permissive-batch4-64k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-rl-permissive-batch4-64k-2m-v1/native/*/test.parquet
- config_name: chat_original_punctuation_native_8m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-punctuation-native-8m-v1/sft_2m/*.parquet
- config_name: chat_original_punctuation_native_8m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-punctuation-native-8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-punctuation-native-8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-punctuation-native-8m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-punctuation-native-8m-v1/native/*/test.parquet
- config_name: preference_original_punctuation_native_8m_v1_sft
  data_files:
  - split: train
    path: variants/preference-original-punctuation-native-8m-v1/sft_2m/*.parquet
- config_name: preference_original_punctuation_native_8m_v1_envs
  data_files:
  - split: train
    path: variants/preference-original-punctuation-native-8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/preference-original-punctuation-native-8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/preference-original-punctuation-native-8m-v1/native/*/dev.parquet
  - split: test
    path: variants/preference-original-punctuation-native-8m-v1/native/*/test.parquet
- config_name: basic_python_elementary_original_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-elementary-original-2m-v1/sft_2m/*.parquet
- config_name: basic_python_elementary_original_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-elementary-original-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-elementary-original-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-elementary-original-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-elementary-original-2m-v1/native/*/test.parquet
- config_name: code_original_broader_eval_16m_v1_sft
  data_files:
  - split: train
    path: variants/code-original-broader-eval-16m-v1/sft_2m/*.parquet
- config_name: code_original_broader_eval_16m_v1_envs
  data_files:
  - split: train
    path: variants/code-original-broader-eval-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-original-broader-eval-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-original-broader-eval-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-original-broader-eval-16m-v1/native/*/test.parquet
- config_name: humaneval_calibrated_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-calibrated-2m-v1/sft_2m/*.parquet
- config_name: humaneval_calibrated_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-calibrated-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-calibrated-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-calibrated-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-calibrated-2m-v1/native/*/test.parquet
- config_name: humaneval_original_calibrated_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-original-calibrated-2m-v1/sft_2m/*.parquet
- config_name: humaneval_original_calibrated_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-original-calibrated-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-original-calibrated-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-original-calibrated-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-original-calibrated-2m-v1/native/*/test.parquet
- config_name: humaneval_rl_fixed16_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-rl-fixed16-2m-v1/sft_2m/*.parquet
- config_name: humaneval_rl_fixed16_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-rl-fixed16-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-rl-fixed16-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-rl-fixed16-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-rl-fixed16-2m-v1/native/*/test.parquet
- config_name: humaneval_rl_fixed16_centered_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-rl-fixed16-centered-2m-v1/sft_2m/*.parquet
- config_name: humaneval_rl_fixed16_centered_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-rl-fixed16-centered-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-rl-fixed16-centered-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-rl-fixed16-centered-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-rl-fixed16-centered-2m-v1/native/*/test.parquet
- config_name: basic_elementary_rl_permissive_batch16_256k_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-elementary-rl-permissive-batch16-256k-2m-v1/sft_2m/*.parquet
- config_name: basic_elementary_rl_permissive_batch16_256k_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-elementary-rl-permissive-batch16-256k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-elementary-rl-permissive-batch16-256k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-elementary-rl-permissive-batch16-256k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-elementary-rl-permissive-batch16-256k-2m-v1/native/*/test.parquet
- config_name: chat_original_factual_punctuation_native_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-factual-punctuation-native-2m-v1/sft_2m/*.parquet
- config_name: chat_original_factual_punctuation_native_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-factual-punctuation-native-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-factual-punctuation-native-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-factual-punctuation-native-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-factual-punctuation-native-2m-v1/native/*/test.parquet
- config_name: basic_elementary_rl_fast_64k_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-elementary-rl-fast-64k-2m-v1/sft_2m/*.parquet
- config_name: basic_elementary_rl_fast_64k_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-elementary-rl-fast-64k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-elementary-rl-fast-64k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-elementary-rl-fast-64k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-elementary-rl-fast-64k-2m-v1/native/*/test.parquet
- config_name: chat_short_original_punctuation_native_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-short-original-punctuation-native-2m-v1/sft_2m/*.parquet
- config_name: chat_short_original_punctuation_native_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-short-original-punctuation-native-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-short-original-punctuation-native-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-short-original-punctuation-native-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-short-original-punctuation-native-2m-v1/native/*/test.parquet
- config_name: basic_python_elementary_calibrated_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-elementary-calibrated-2m-v1/sft_2m/*.parquet
- config_name: basic_python_elementary_calibrated_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-elementary-calibrated-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-elementary-calibrated-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-elementary-calibrated-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-elementary-calibrated-2m-v1/native/*/test.parquet
- config_name: basic_python_elementary_original_8m_v1_sft
  data_files:
  - split: train
    path: variants/basic-python-elementary-original-8m-v1/sft_2m/*.parquet
- config_name: basic_python_elementary_original_8m_v1_envs
  data_files:
  - split: train
    path: variants/basic-python-elementary-original-8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-python-elementary-original-8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-python-elementary-original-8m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-python-elementary-original-8m-v1/native/*/test.parquet
- config_name: code_original_body_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-original-body-2m-v1/sft_2m/*.parquet
- config_name: code_original_body_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-original-body-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-original-body-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-original-body-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-original-body-2m-v1/native/*/test.parquet
- config_name: basic_elementary_native_body_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-elementary-native-body-2m-v1/sft_2m/*.parquet
- config_name: basic_elementary_native_body_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-elementary-native-body-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-elementary-native-body-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-elementary-native-body-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-elementary-native-body-2m-v1/native/*/test.parquet
- config_name: basic_elementary_practice_rl_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-elementary-practice-rl-2m-v1/sft_2m/*.parquet
- config_name: basic_elementary_practice_rl_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-elementary-practice-rl-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-elementary-practice-rl-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-elementary-practice-rl-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-elementary-practice-rl-2m-v1/native/*/test.parquet
- config_name: code_elementary_aux_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-elementary-aux-2m-v1/sft_2m/*.parquet
- config_name: code_elementary_aux_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-elementary-aux-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-elementary-aux-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-elementary-aux-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-elementary-aux-2m-v1/native/*/test.parquet
- config_name: code_selected_code_16m_v1_sft
  data_files:
  - split: train
    path: variants/code-selected-code-16m-v1/sft_2m/*.parquet
- config_name: code_selected_code_16m_v1_envs
  data_files:
  - split: train
    path: variants/code-selected-code-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-selected-code-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-selected-code-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-selected-code-16m-v1/native/*/test.parquet
- config_name: gsm_rl_longer_256k_2m_v1_sft
  data_files:
  - split: train
    path: variants/gsm-rl-longer-256k-2m-v1/sft_2m/*.parquet
- config_name: gsm_rl_longer_256k_2m_v1_envs
  data_files:
  - split: train
    path: variants/gsm-rl-longer-256k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm-rl-longer-256k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm-rl-longer-256k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm-rl-longer-256k-2m-v1/native/*/test.parquet
- config_name: basic_elementary_rl_permissive_batch16_256k_8m_v1_sft
  data_files:
  - split: train
    path: variants/basic-elementary-rl-permissive-batch16-256k-8m-v1/sft_2m/*.parquet
- config_name: basic_elementary_rl_permissive_batch16_256k_8m_v1_envs
  data_files:
  - split: train
    path: variants/basic-elementary-rl-permissive-batch16-256k-8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-elementary-rl-permissive-batch16-256k-8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-elementary-rl-permissive-batch16-256k-8m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-elementary-rl-permissive-batch16-256k-8m-v1/native/*/test.parquet
- config_name: basic_elementary_compositions_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-elementary-compositions-2m-v1/sft_2m/*.parquet
- config_name: basic_elementary_compositions_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-elementary-compositions-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-elementary-compositions-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-elementary-compositions-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-elementary-compositions-2m-v1/native/*/test.parquet
- config_name: humaneval_rl_permissive_original_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-rl-permissive-original-2m-v1/sft_2m/*.parquet
- config_name: humaneval_rl_permissive_original_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-rl-permissive-original-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-rl-permissive-original-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-rl-permissive-original-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-rl-permissive-original-2m-v1/native/*/test.parquet
- config_name: basic_elementary_rl_window16_64k_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-elementary-rl-window16-64k-2m-v1/sft_2m/*.parquet
- config_name: basic_elementary_rl_window16_64k_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-elementary-rl-window16-64k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-elementary-rl-window16-64k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-elementary-rl-window16-64k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-elementary-rl-window16-64k-2m-v1/native/*/test.parquet
- config_name: basic_elementary_rl_window4_64k_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-elementary-rl-window4-64k-2m-v1/sft_2m/*.parquet
- config_name: basic_elementary_rl_window4_64k_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-elementary-rl-window4-64k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-elementary-rl-window4-64k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-elementary-rl-window4-64k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-elementary-rl-window4-64k-2m-v1/native/*/test.parquet
- config_name: basic_elementary_rl_window8_64k_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-elementary-rl-window8-64k-2m-v1/sft_2m/*.parquet
- config_name: basic_elementary_rl_window8_64k_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-elementary-rl-window8-64k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-elementary-rl-window8-64k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-elementary-rl-window8-64k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-elementary-rl-window8-64k-2m-v1/native/*/test.parquet
- config_name: basic_elementary_practice_rl_2m_v2_sft
  data_files:
  - split: train
    path: variants/basic-elementary-practice-rl-2m-v2/sft_2m/*.parquet
- config_name: basic_elementary_practice_rl_2m_v2_envs
  data_files:
  - split: train
    path: variants/basic-elementary-practice-rl-2m-v2/native/*/rl.parquet
  - split: calibration
    path: variants/basic-elementary-practice-rl-2m-v2/native/*/calibration.parquet
  - split: dev
    path: variants/basic-elementary-practice-rl-2m-v2/native/*/dev.parquet
  - split: test
    path: variants/basic-elementary-practice-rl-2m-v2/native/*/test.parquet
- config_name: code_canonical_broader_eval_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-canonical-broader-eval-2m-v1/sft_2m/*.parquet
- config_name: code_canonical_broader_eval_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-canonical-broader-eval-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-canonical-broader-eval-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-canonical-broader-eval-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-canonical-broader-eval-2m-v1/native/*/test.parquet
- config_name: code_original_benchmark_half_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-original-benchmark-half-2m-v1/sft_2m/*.parquet
- config_name: code_original_benchmark_half_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-original-benchmark-half-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-original-benchmark-half-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-original-benchmark-half-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-original-benchmark-half-2m-v1/native/*/test.parquet
- config_name: language_original_cohort_2m_v1_sft
  data_files:
  - split: train
    path: variants/language-original-cohort-2m-v1/sft_2m/*.parquet
- config_name: language_original_cohort_2m_v1_envs
  data_files:
  - split: train
    path: variants/language-original-cohort-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/language-original-cohort-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/language-original-cohort-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/language-original-cohort-2m-v1/native/*/test.parquet
- config_name: chat_enumerated_original_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-enumerated-original-2m-v1/sft_2m/*.parquet
- config_name: chat_enumerated_original_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-enumerated-original-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-enumerated-original-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-enumerated-original-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-enumerated-original-2m-v1/native/*/test.parquet
- config_name: basic_shared_skill_initialized_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-shared-skill-initialized-2m-v1/sft_2m/*.parquet
- config_name: basic_shared_skill_initialized_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-shared-skill-initialized-2m-v1/native/*/rl.parquet
  - split: dev
    path: variants/basic-shared-skill-initialized-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-shared-skill-initialized-2m-v1/native/*/test.parquet
- config_name: gsm8k_16m_sft8m_v1_sft
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-v1/sft_2m/*.parquet
- config_name: gsm8k_16m_sft8m_v1_envs
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm8k-16m-sft8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm8k-16m-sft8m-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm8k-16m-sft8m-v1/native/*/test.parquet
- config_name: partial_gsm8k_16m_sft8m_v1_sft
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-v1/sft_2m/*.parquet
- config_name: partial_gsm8k_16m_sft8m_v1_envs
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/partial_gsm8k-16m-sft8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/partial_gsm8k-16m-sft8m-v1/native/*/dev.parquet
  - split: test
    path: variants/partial_gsm8k-16m-sft8m-v1/native/*/test.parquet
- config_name: basic_elementary_local_aliases_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-elementary-local-aliases-2m-v1/sft_2m/*.parquet
- config_name: basic_elementary_local_aliases_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-elementary-local-aliases-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-elementary-local-aliases-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-elementary-local-aliases-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-elementary-local-aliases-2m-v1/native/*/test.parquet
- config_name: basic_shared_native_16m_sft8m_v1_sft
  data_files:
  - split: train
    path: variants/basic-shared-native-16m-sft8m-v1/sft_2m/*.parquet
- config_name: basic_shared_native_16m_sft8m_v1_envs
  data_files:
  - split: train
    path: variants/basic-shared-native-16m-sft8m-v1/native/*/rl.parquet
  - split: dev
    path: variants/basic-shared-native-16m-sft8m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-shared-native-16m-sft8m-v1/native/*/test.parquet
- config_name: chat_enumerated_broad_sft_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-enumerated-broad-sft-2m-v1/sft_2m/*.parquet
- config_name: chat_enumerated_broad_sft_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-enumerated-broad-sft-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-enumerated-broad-sft-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-enumerated-broad-sft-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-enumerated-broad-sft-2m-v1/native/*/test.parquet
- config_name: gsm8k_16m_sft8m_v2_sft
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-v2/sft_2m/*.parquet
- config_name: gsm8k_16m_sft8m_v2_envs
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-v2/native/*/rl.parquet
  - split: calibration
    path: variants/gsm8k-16m-sft8m-v2/native/*/calibration.parquet
  - split: dev
    path: variants/gsm8k-16m-sft8m-v2/native/*/dev.parquet
  - split: test
    path: variants/gsm8k-16m-sft8m-v2/native/*/test.parquet
- config_name: partial_gsm8k_16m_sft8m_v2_sft
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-v2/sft_2m/*.parquet
- config_name: partial_gsm8k_16m_sft8m_v2_envs
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-v2/native/*/rl.parquet
  - split: calibration
    path: variants/partial_gsm8k-16m-sft8m-v2/native/*/calibration.parquet
  - split: dev
    path: variants/partial_gsm8k-16m-sft8m-v2/native/*/dev.parquet
  - split: test
    path: variants/partial_gsm8k-16m-sft8m-v2/native/*/test.parquet
- config_name: basic_concise_original_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-concise-original-2m-v1/sft_2m/*.parquet
- config_name: basic_concise_original_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-concise-original-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-concise-original-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-concise-original-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-concise-original-2m-v1/native/*/test.parquet
- config_name: gsm8k_16m_sft8m_balanced_rl64k_v1_sft
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-balanced-rl64k-v1/sft_2m/*.parquet
- config_name: gsm8k_16m_sft8m_balanced_rl64k_v1_envs
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-balanced-rl64k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm8k-16m-sft8m-balanced-rl64k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm8k-16m-sft8m-balanced-rl64k-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm8k-16m-sft8m-balanced-rl64k-v1/native/*/test.parquet
- config_name: gsm8k_32m_sft8m_v1_sft
  data_files:
  - split: train
    path: variants/gsm8k-32m-sft8m-v1/sft_2m/*.parquet
- config_name: gsm8k_32m_sft8m_v1_envs
  data_files:
  - split: train
    path: variants/gsm8k-32m-sft8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm8k-32m-sft8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm8k-32m-sft8m-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm8k-32m-sft8m-v1/native/*/test.parquet
- config_name: gsm8k_64m_sft8m_v1_sft
  data_files:
  - split: train
    path: variants/gsm8k-64m-sft8m-v1/sft_2m/*.parquet
- config_name: gsm8k_64m_sft8m_v1_envs
  data_files:
  - split: train
    path: variants/gsm8k-64m-sft8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm8k-64m-sft8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm8k-64m-sft8m-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm8k-64m-sft8m-v1/native/*/test.parquet
- config_name: partial_gsm8k_16m_sft8m_balanced_rl64k_v1_sft
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-balanced-rl64k-v1/sft_2m/*.parquet
- config_name: partial_gsm8k_16m_sft8m_balanced_rl64k_v1_envs
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-balanced-rl64k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/partial_gsm8k-16m-sft8m-balanced-rl64k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/partial_gsm8k-16m-sft8m-balanced-rl64k-v1/native/*/dev.parquet
  - split: test
    path: variants/partial_gsm8k-16m-sft8m-balanced-rl64k-v1/native/*/test.parquet
- config_name: partial_gsm8k_32m_sft8m_v1_sft
  data_files:
  - split: train
    path: variants/partial_gsm8k-32m-sft8m-v1/sft_2m/*.parquet
- config_name: partial_gsm8k_32m_sft8m_v1_envs
  data_files:
  - split: train
    path: variants/partial_gsm8k-32m-sft8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/partial_gsm8k-32m-sft8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/partial_gsm8k-32m-sft8m-v1/native/*/dev.parquet
  - split: test
    path: variants/partial_gsm8k-32m-sft8m-v1/native/*/test.parquet
- config_name: partial_gsm8k_64m_sft8m_v1_sft
  data_files:
  - split: train
    path: variants/partial_gsm8k-64m-sft8m-v1/sft_2m/*.parquet
- config_name: partial_gsm8k_64m_sft8m_v1_envs
  data_files:
  - split: train
    path: variants/partial_gsm8k-64m-sft8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/partial_gsm8k-64m-sft8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/partial_gsm8k-64m-sft8m-v1/native/*/dev.parquet
  - split: test
    path: variants/partial_gsm8k-64m-sft8m-v1/native/*/test.parquet
- config_name: language_original_dense_rl_2m_v1_sft
  data_files:
  - split: train
    path: variants/language-original-dense-rl-2m-v1/sft_2m/*.parquet
- config_name: language_original_dense_rl_2m_v1_envs
  data_files:
  - split: train
    path: variants/language-original-dense-rl-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/language-original-dense-rl-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/language-original-dense-rl-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/language-original-dense-rl-2m-v1/native/*/test.parquet
- config_name: gsm8k_16m_sft8m_balanced_fast_rl64k_v1_sft
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-balanced-fast-rl64k-v1/sft_2m/*.parquet
- config_name: gsm8k_16m_sft8m_balanced_fast_rl64k_v1_envs
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-balanced-fast-rl64k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm8k-16m-sft8m-balanced-fast-rl64k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm8k-16m-sft8m-balanced-fast-rl64k-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm8k-16m-sft8m-balanced-fast-rl64k-v1/native/*/test.parquet
- config_name: partial_gsm8k_16m_sft8m_balanced_fast_rl64k_v1_sft
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-balanced-fast-rl64k-v1/sft_2m/*.parquet
- config_name: partial_gsm8k_16m_sft8m_balanced_fast_rl64k_v1_envs
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-balanced-fast-rl64k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/partial_gsm8k-16m-sft8m-balanced-fast-rl64k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/partial_gsm8k-16m-sft8m-balanced-fast-rl64k-v1/native/*/dev.parquet
  - split: test
    path: variants/partial_gsm8k-16m-sft8m-balanced-fast-rl64k-v1/native/*/test.parquet
- config_name: code_balanced_public_64m_16m_v1_sft
  data_files:
  - split: train
    path: variants/code-balanced-public-64m-16m-v1/sft_2m/*.parquet
- config_name: code_balanced_public_64m_16m_v1_envs
  data_files:
  - split: train
    path: variants/code-balanced-public-64m-16m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-balanced-public-64m-16m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-balanced-public-64m-16m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-balanced-public-64m-16m-v1/native/*/test.parquet
- config_name: gsm8k_16m_sft8m_standard_frozenhead_rl64k_v1_sft
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-standard-frozenhead-rl64k-v1/sft_2m/*.parquet
- config_name: gsm8k_16m_sft8m_standard_frozenhead_rl64k_v1_envs
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-standard-frozenhead-rl64k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm8k-16m-sft8m-standard-frozenhead-rl64k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm8k-16m-sft8m-standard-frozenhead-rl64k-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm8k-16m-sft8m-standard-frozenhead-rl64k-v1/native/*/test.parquet
- config_name: gsm8k_16m_sft8m_standard_rl64k_v1_sft
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-standard-rl64k-v1/sft_2m/*.parquet
- config_name: gsm8k_16m_sft8m_standard_rl64k_v1_envs
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-standard-rl64k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm8k-16m-sft8m-standard-rl64k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm8k-16m-sft8m-standard-rl64k-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm8k-16m-sft8m-standard-rl64k-v1/native/*/test.parquet
- config_name: partial_gsm8k_16m_sft8m_standard_frozenhead_rl64k_v1_sft
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-standard-frozenhead-rl64k-v1/sft_2m/*.parquet
- config_name: partial_gsm8k_16m_sft8m_standard_frozenhead_rl64k_v1_envs
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-standard-frozenhead-rl64k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/partial_gsm8k-16m-sft8m-standard-frozenhead-rl64k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/partial_gsm8k-16m-sft8m-standard-frozenhead-rl64k-v1/native/*/dev.parquet
  - split: test
    path: variants/partial_gsm8k-16m-sft8m-standard-frozenhead-rl64k-v1/native/*/test.parquet
- config_name: partial_gsm8k_16m_sft8m_standard_rl64k_v1_sft
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-standard-rl64k-v1/sft_2m/*.parquet
- config_name: partial_gsm8k_16m_sft8m_standard_rl64k_v1_envs
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-standard-rl64k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/partial_gsm8k-16m-sft8m-standard-rl64k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/partial_gsm8k-16m-sft8m-standard-rl64k-v1/native/*/dev.parquet
  - split: test
    path: variants/partial_gsm8k-16m-sft8m-standard-rl64k-v1/native/*/test.parquet
- config_name: basic_concise_calibrated_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-concise-calibrated-2m-v1/sft_2m/*.parquet
- config_name: basic_concise_calibrated_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-concise-calibrated-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-concise-calibrated-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-concise-calibrated-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-concise-calibrated-2m-v1/native/*/test.parquet
- config_name: chat_single_sentence_original_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-single-sentence-original-2m-v1/sft_2m/*.parquet
- config_name: chat_single_sentence_original_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-single-sentence-original-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-single-sentence-original-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-single-sentence-original-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-single-sentence-original-2m-v1/native/*/test.parquet
- config_name: basic_concise_centered_rl256k_v1_sft
  data_files:
  - split: train
    path: variants/basic-concise-centered-rl256k-v1/sft_2m/*.parquet
- config_name: basic_concise_centered_rl256k_v1_envs
  data_files:
  - split: train
    path: variants/basic-concise-centered-rl256k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-concise-centered-rl256k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-concise-centered-rl256k-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-concise-centered-rl256k-v1/native/*/test.parquet
- config_name: basic_concise_longer_rl256k_v1_sft
  data_files:
  - split: train
    path: variants/basic-concise-longer-rl256k-v1/sft_2m/*.parquet
- config_name: basic_concise_longer_rl256k_v1_envs
  data_files:
  - split: train
    path: variants/basic-concise-longer-rl256k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-concise-longer-rl256k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-concise-longer-rl256k-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-concise-longer-rl256k-v1/native/*/test.parquet
- config_name: basic_shared_skill_init003_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-shared-skill-init003-2m-v1/sft_2m/*.parquet
- config_name: basic_shared_skill_init003_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-shared-skill-init003-2m-v1/native/*/rl.parquet
  - split: dev
    path: variants/basic-shared-skill-init003-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-shared-skill-init003-2m-v1/native/*/test.parquet
- config_name: chat_original_editing_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-editing-2m-v1/sft_2m/*.parquet
- config_name: chat_original_editing_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-editing-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-editing-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-editing-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-editing-2m-v1/native/*/test.parquet
- config_name: basic_shared_native_16m_sft16m_v1_sft
  data_files:
  - split: train
    path: variants/basic-shared-native-16m-sft16m-v1/sft_2m/*.parquet
- config_name: basic_shared_native_16m_sft16m_v1_envs
  data_files:
  - split: train
    path: variants/basic-shared-native-16m-sft16m-v1/native/*/rl.parquet
  - split: dev
    path: variants/basic-shared-native-16m-sft16m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-shared-native-16m-sft16m-v1/native/*/test.parquet
- config_name: basic_shared_diverse_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-shared-diverse-2m-v1/sft_2m/*.parquet
- config_name: basic_shared_diverse_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-shared-diverse-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-shared-diverse-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-shared-diverse-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-shared-diverse-2m-v1/native/*/test.parquet
- config_name: chat_editing_initialized_high_sft_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-editing-initialized-high-sft-2m-v1/sft_2m/*.parquet
- config_name: chat_editing_initialized_high_sft_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-editing-initialized-high-sft-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-editing-initialized-high-sft-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-editing-initialized-high-sft-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-editing-initialized-high-sft-2m-v1/native/*/test.parquet
- config_name: chat_editing_native_high_sft_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-editing-native-high-sft-2m-v1/sft_2m/*.parquet
- config_name: chat_editing_native_high_sft_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-editing-native-high-sft-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-editing-native-high-sft-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-editing-native-high-sft-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-editing-native-high-sft-2m-v1/native/*/test.parquet
- config_name: math_fresh_arithmetic_sft8m_v1_sft
  data_files:
  - split: train
    path: variants/math-fresh-arithmetic-sft8m-v1/sft_2m/*.parquet
- config_name: math_fresh_arithmetic_sft8m_v1_envs
  data_files:
  - split: train
    path: variants/math-fresh-arithmetic-sft8m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/math-fresh-arithmetic-sft8m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/math-fresh-arithmetic-sft8m-v1/native/*/dev.parquet
  - split: test
    path: variants/math-fresh-arithmetic-sft8m-v1/native/*/test.parquet
- config_name: gsm8k_16m_sft8m_ppo4_rl64k_v1_sft
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-ppo4-rl64k-v1/sft_2m/*.parquet
- config_name: gsm8k_16m_sft8m_ppo4_rl64k_v1_envs
  data_files:
  - split: train
    path: variants/gsm8k-16m-sft8m-ppo4-rl64k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm8k-16m-sft8m-ppo4-rl64k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm8k-16m-sft8m-ppo4-rl64k-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm8k-16m-sft8m-ppo4-rl64k-v1/native/*/test.parquet
- config_name: language_original_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/language-original-ppo4-2m-v1/sft_2m/*.parquet
- config_name: language_original_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/language-original-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/language-original-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/language-original-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/language-original-ppo4-2m-v1/native/*/test.parquet
- config_name: partial_gsm8k_16m_sft8m_ppo4_rl64k_v1_sft
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-ppo4-rl64k-v1/sft_2m/*.parquet
- config_name: partial_gsm8k_16m_sft8m_ppo4_rl64k_v1_envs
  data_files:
  - split: train
    path: variants/partial_gsm8k-16m-sft8m-ppo4-rl64k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/partial_gsm8k-16m-sft8m-ppo4-rl64k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/partial_gsm8k-16m-sft8m-ppo4-rl64k-v1/native/*/dev.parquet
  - split: test
    path: variants/partial_gsm8k-16m-sft8m-ppo4-rl64k-v1/native/*/test.parquet
- config_name: basic_shared_diverse_half_focused_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-shared-diverse-half-focused-2m-v1/sft_2m/*.parquet
- config_name: basic_shared_diverse_half_focused_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-shared-diverse-half-focused-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-shared-diverse-half-focused-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-shared-diverse-half-focused-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-shared-diverse-half-focused-2m-v1/native/*/test.parquet
- config_name: math_small_medium_2m_v1_sft
  data_files:
  - split: train
    path: variants/math-small-medium-2m-v1/sft_2m/*.parquet
- config_name: math_small_medium_2m_v1_envs
  data_files:
  - split: train
    path: variants/math-small-medium-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/math-small-medium-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/math-small-medium-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/math-small-medium-2m-v1/native/*/test.parquet
- config_name: basic_shared_diverse_cohort_2m_v1_sft
  data_files:
  - split: train
    path: variants/basic-shared-diverse-cohort-2m-v1/sft_2m/*.parquet
- config_name: basic_shared_diverse_cohort_2m_v1_envs
  data_files:
  - split: train
    path: variants/basic-shared-diverse-cohort-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/basic-shared-diverse-cohort-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/basic-shared-diverse-cohort-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/basic-shared-diverse-cohort-2m-v1/native/*/test.parquet
- config_name: humaneval_16m_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-16m-ppo4-2m-v1/sft_2m/*.parquet
- config_name: humaneval_16m_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-16m-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-16m-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-16m-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-16m-ppo4-2m-v1/native/*/test.parquet
- config_name: humaneval_32m_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-32m-ppo4-2m-v1/sft_2m/*.parquet
- config_name: humaneval_32m_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-32m-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-32m-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-32m-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-32m-ppo4-2m-v1/native/*/test.parquet
- config_name: humaneval_64m_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-64m-ppo4-2m-v1/sft_2m/*.parquet
- config_name: humaneval_64m_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-64m-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-64m-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-64m-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-64m-ppo4-2m-v1/native/*/test.parquet
- config_name: partial_gsm_small_medium_16m_sft4m_v1_sft
  data_files:
  - split: train
    path: variants/partial-gsm-small-medium-16m-sft4m-v1/sft_2m/*.parquet
- config_name: partial_gsm_small_medium_16m_sft4m_v1_envs
  data_files:
  - split: train
    path: variants/partial-gsm-small-medium-16m-sft4m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/partial-gsm-small-medium-16m-sft4m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/partial-gsm-small-medium-16m-sft4m-v1/native/*/dev.parquet
  - split: test
    path: variants/partial-gsm-small-medium-16m-sft4m-v1/native/*/test.parquet
- config_name: chat_original_mechanical_2m_v1_sft
  data_files:
  - split: train
    path: variants/chat-original-mechanical-2m-v1/sft_2m/*.parquet
- config_name: chat_original_mechanical_2m_v1_envs
  data_files:
  - split: train
    path: variants/chat-original-mechanical-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/chat-original-mechanical-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/chat-original-mechanical-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/chat-original-mechanical-2m-v1/native/*/test.parquet
- config_name: code_window4_rl64k_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-window4-rl64k-2m-v1/sft_2m/*.parquet
- config_name: code_window4_rl64k_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-window4-rl64k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-window4-rl64k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-window4-rl64k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-window4-rl64k-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_window4_16m_sft4m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-window4-16m-sft4m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_window4_16m_sft4m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-window4-16m-sft4m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-window4-16m-sft4m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-window4-16m-sft4m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-window4-16m-sft4m-v1/native/*/test.parquet
- config_name: humaneval_window4_16m_sft4m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-window4-16m-sft4m-v1/sft_2m/*.parquet
- config_name: humaneval_window4_16m_sft4m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-window4-16m-sft4m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-window4-16m-sft4m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-window4-16m-sft4m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-window4-16m-sft4m-v1/native/*/test.parquet
- config_name: language_original_16m_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/language-original-16m-ppo4-2m-v1/sft_2m/*.parquet
- config_name: language_original_16m_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/language-original-16m-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/language-original-16m-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/language-original-16m-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/language-original-16m-ppo4-2m-v1/native/*/test.parquet
- config_name: language_original_64m_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/language-original-64m-ppo4-2m-v1/sft_2m/*.parquet
- config_name: language_original_64m_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/language-original-64m-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/language-original-64m-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/language-original-64m-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/language-original-64m-ppo4-2m-v1/native/*/test.parquet
- config_name: partial_gsm_small_medium_16m_sft3m_v1_sft
  data_files:
  - split: train
    path: variants/partial-gsm-small-medium-16m-sft3m-v1/sft_2m/*.parquet
- config_name: partial_gsm_small_medium_16m_sft3m_v1_envs
  data_files:
  - split: train
    path: variants/partial-gsm-small-medium-16m-sft3m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/partial-gsm-small-medium-16m-sft3m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/partial-gsm-small-medium-16m-sft3m-v1/native/*/dev.parquet
  - split: test
    path: variants/partial-gsm-small-medium-16m-sft3m-v1/native/*/test.parquet
- config_name: humaneval_broader_rl_sft4m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-broader-rl-sft4m-v1/sft_2m/*.parquet
- config_name: humaneval_broader_rl_sft4m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-broader-rl-sft4m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-broader-rl-sft4m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-broader-rl-sft4m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-broader-rl-sft4m-v1/native/*/test.parquet
- config_name: gsm_small_medium_16m_batch16_256k_2m_v1_sft
  data_files:
  - split: train
    path: variants/gsm-small-medium-16m-batch16-256k-2m-v1/sft_2m/*.parquet
- config_name: gsm_small_medium_16m_batch16_256k_2m_v1_envs
  data_files:
  - split: train
    path: variants/gsm-small-medium-16m-batch16-256k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm-small-medium-16m-batch16-256k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm-small-medium-16m-batch16-256k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm-small-medium-16m-batch16-256k-2m-v1/native/*/test.parquet
- config_name: humaneval_sft_practice_32m_sft4m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-sft-practice-32m-sft4m-v1/sft_2m/*.parquet
- config_name: humaneval_sft_practice_32m_sft4m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-sft-practice-32m-sft4m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-sft-practice-32m-sft4m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-sft-practice-32m-sft4m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-sft-practice-32m-sft4m-v1/native/*/test.parquet
- config_name: gsm_small_medium_balanced_16m_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/gsm-small-medium-balanced-16m-ppo4-2m-v1/sft_2m/*.parquet
- config_name: gsm_small_medium_balanced_16m_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/gsm-small-medium-balanced-16m-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm-small-medium-balanced-16m-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm-small-medium-balanced-16m-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm-small-medium-balanced-16m-ppo4-2m-v1/native/*/test.parquet
- config_name: language_original_16m_dense_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/language-original-16m-dense-ppo4-2m-v1/sft_2m/*.parquet
- config_name: language_original_16m_dense_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/language-original-16m-dense-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/language-original-16m-dense-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/language-original-16m-dense-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/language-original-16m-dense-ppo4-2m-v1/native/*/test.parquet
- config_name: humaneval_syntax_reward_32m_sft4m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-syntax-reward-32m-sft4m-v1/sft_2m/*.parquet
- config_name: humaneval_syntax_reward_32m_sft4m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-syntax-reward-32m-sft4m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-syntax-reward-32m-sft4m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-syntax-reward-32m-sft4m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-syntax-reward-32m-sft4m-v1/native/*/test.parquet
- config_name: mbpp_syntax_reward_32m_2m_v1_sft
  data_files:
  - split: train
    path: variants/mbpp-syntax-reward-32m-2m-v1/sft_2m/*.parquet
- config_name: mbpp_syntax_reward_32m_2m_v1_envs
  data_files:
  - split: train
    path: variants/mbpp-syntax-reward-32m-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/mbpp-syntax-reward-32m-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/mbpp-syntax-reward-32m-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/mbpp-syntax-reward-32m-2m-v1/native/*/test.parquet
- config_name: code_window8_rl64k_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-window8-rl64k-2m-v1/sft_2m/*.parquet
- config_name: code_window8_rl64k_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-window8-rl64k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-window8-rl64k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-window8-rl64k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-window8-rl64k-2m-v1/native/*/test.parquet
- config_name: code_window8_ppo4_rl64k_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-window8-ppo4-rl64k-2m-v1/sft_2m/*.parquet
- config_name: code_window8_ppo4_rl64k_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-window8-ppo4-rl64k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-window8-ppo4-rl64k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-window8-ppo4-rl64k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-window8-ppo4-rl64k-2m-v1/native/*/test.parquet
- config_name: math_onetime003_16m_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/math-onetime003-16m-ppo4-2m-v1/sft_2m/*.parquet
- config_name: math_onetime003_16m_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/math-onetime003-16m-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/math-onetime003-16m-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/math-onetime003-16m-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/math-onetime003-16m-ppo4-2m-v1/native/*/test.parquet
- config_name: code_relative_32m_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-relative-32m-ppo4-2m-v1/sft_2m/*.parquet
- config_name: code_relative_32m_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-relative-32m-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-relative-32m-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-relative-32m-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-relative-32m-ppo4-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_syntax_ppo4_32m_sft4m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-syntax-ppo4-32m-sft4m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_syntax_ppo4_32m_sft4m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-syntax-ppo4-32m-sft4m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-syntax-ppo4-32m-sft4m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-syntax-ppo4-32m-sft4m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-syntax-ppo4-32m-sft4m-v1/native/*/test.parquet
- config_name: code_relative_32m_ppo4_2m_v2_sft
  data_files:
  - split: train
    path: variants/code-relative-32m-ppo4-2m-v2/sft_2m/*.parquet
- config_name: code_relative_32m_ppo4_2m_v2_envs
  data_files:
  - split: train
    path: variants/code-relative-32m-ppo4-2m-v2/native/*/rl.parquet
  - split: calibration
    path: variants/code-relative-32m-ppo4-2m-v2/native/*/calibration.parquet
  - split: dev
    path: variants/code-relative-32m-ppo4-2m-v2/native/*/dev.parquet
  - split: test
    path: variants/code-relative-32m-ppo4-2m-v2/native/*/test.parquet
- config_name: code_window6_ppo4_rl64k_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-window6-ppo4-rl64k-2m-v1/sft_2m/*.parquet
- config_name: code_window6_ppo4_rl64k_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-window6-ppo4-rl64k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-window6-ppo4-rl64k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-window6-ppo4-rl64k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-window6-ppo4-rl64k-2m-v1/native/*/test.parquet
- config_name: math_onetime003_16m_lowrate_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/math-onetime003-16m-lowrate-ppo4-2m-v1/sft_2m/*.parquet
- config_name: math_onetime003_16m_lowrate_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/math-onetime003-16m-lowrate-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/math-onetime003-16m-lowrate-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/math-onetime003-16m-lowrate-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/math-onetime003-16m-lowrate-ppo4-2m-v1/native/*/test.parquet
- config_name: language_onetime003_16m_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/language-onetime003-16m-ppo4-2m-v1/sft_2m/*.parquet
- config_name: language_onetime003_16m_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/language-onetime003-16m-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/language-onetime003-16m-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/language-onetime003-16m-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/language-onetime003-16m-ppo4-2m-v1/native/*/test.parquet
- config_name: humaneval_practice_window6_ppo4_sft4m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-practice-window6-ppo4-sft4m-v1/sft_2m/*.parquet
- config_name: humaneval_practice_window6_ppo4_sft4m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-practice-window6-ppo4-sft4m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-practice-window6-ppo4-sft4m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-practice-window6-ppo4-sft4m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-practice-window6-ppo4-sft4m-v1/native/*/test.parquet
- config_name: math_onetime003_32m_lowrate_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/math-onetime003-32m-lowrate-ppo4-2m-v1/sft_2m/*.parquet
- config_name: math_onetime003_32m_lowrate_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/math-onetime003-32m-lowrate-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/math-onetime003-32m-lowrate-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/math-onetime003-32m-lowrate-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/math-onetime003-32m-lowrate-ppo4-2m-v1/native/*/test.parquet
- config_name: language_original_16m_generation_credit_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/language-original-16m-generation-credit-ppo4-2m-v1/sft_2m/*.parquet
- config_name: language_original_16m_generation_credit_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/language-original-16m-generation-credit-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/language-original-16m-generation-credit-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/language-original-16m-generation-credit-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/language-original-16m-generation-credit-ppo4-2m-v1/native/*/test.parquet
- config_name: humaneval_practice_zero_demo_window6_ppo4_sft4m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-practice-zero-demo-window6-ppo4-sft4m-v1/sft_2m/*.parquet
- config_name: humaneval_practice_zero_demo_window6_ppo4_sft4m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-practice-zero-demo-window6-ppo4-sft4m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-practice-zero-demo-window6-ppo4-sft4m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-practice-zero-demo-window6-ppo4-sft4m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-practice-zero-demo-window6-ppo4-sft4m-v1/native/*/test.parquet
- config_name: code_window16_lowrate_ppo4_rl64k_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-window16-lowrate-ppo4-rl64k-2m-v1/sft_2m/*.parquet
- config_name: code_window16_lowrate_ppo4_rl64k_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-window16-lowrate-ppo4-rl64k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-window16-lowrate-ppo4-rl64k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-window16-lowrate-ppo4-rl64k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-window16-lowrate-ppo4-rl64k-2m-v1/native/*/test.parquet
- config_name: code_window8_lowrate_ppo4_rl64k_2m_v1_sft
  data_files:
  - split: train
    path: variants/code-window8-lowrate-ppo4-rl64k-2m-v1/sft_2m/*.parquet
- config_name: code_window8_lowrate_ppo4_rl64k_2m_v1_envs
  data_files:
  - split: train
    path: variants/code-window8-lowrate-ppo4-rl64k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-window8-lowrate-ppo4-rl64k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-window8-lowrate-ppo4-rl64k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-window8-lowrate-ppo4-rl64k-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_window8_ppo4_allsize_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-window8-ppo4-allsize-2m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_window8_ppo4_allsize_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-window8-ppo4-allsize-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-window8-ppo4-allsize-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-window8-ppo4-allsize-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-window8-ppo4-allsize-2m-v1/native/*/test.parquet
- config_name: math_onetime003_32m_originalrate_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/math-onetime003-32m-originalrate-ppo4-2m-v1/sft_2m/*.parquet
- config_name: math_onetime003_32m_originalrate_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/math-onetime003-32m-originalrate-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/math-onetime003-32m-originalrate-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/math-onetime003-32m-originalrate-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/math-onetime003-32m-originalrate-ppo4-2m-v1/native/*/test.parquet
- config_name: language_native_ending16_16m_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/language-native-ending16-16m-ppo4-2m-v1/sft_2m/*.parquet
- config_name: language_native_ending16_16m_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/language-native-ending16-16m-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/language-native-ending16-16m-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/language-native-ending16-16m-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/language-native-ending16-16m-ppo4-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_uniform_window6_batch16_rl256k_sft4m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-uniform-window6-batch16-rl256k-sft4m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_uniform_window6_batch16_rl256k_sft4m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-uniform-window6-batch16-rl256k-sft4m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-uniform-window6-batch16-rl256k-sft4m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-uniform-window6-batch16-rl256k-sft4m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-uniform-window6-batch16-rl256k-sft4m-v1/native/*/test.parquet
- config_name: humaneval_docstring_uniform_window6_rl64k_sft4m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-uniform-window6-rl64k-sft4m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_uniform_window6_rl64k_sft4m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-uniform-window6-rl64k-sft4m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-uniform-window6-rl64k-sft4m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-uniform-window6-rl64k-sft4m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-uniform-window6-rl64k-sft4m-v1/native/*/test.parquet
- config_name: humaneval_docstring_constant16_window8_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-constant16-window8-ppo4-2m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_constant16_window8_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-constant16-window8-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-constant16-window8-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-constant16-window8-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-constant16-window8-ppo4-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_window8_batch16_rl256k_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-window8-batch16-rl256k-2m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_window8_batch16_rl256k_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-window8-batch16-rl256k-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-window8-batch16-rl256k-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-window8-batch16-rl256k-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-window8-batch16-rl256k-2m-v1/native/*/test.parquet
- config_name: math_onetime003_32m_constant16_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/math-onetime003-32m-constant16-ppo4-2m-v1/sft_2m/*.parquet
- config_name: math_onetime003_32m_constant16_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/math-onetime003-32m-constant16-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/math-onetime003-32m-constant16-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/math-onetime003-32m-constant16-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/math-onetime003-32m-constant16-ppo4-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_suite_units_window8_ppo4_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-suite-units-window8-ppo4-2m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_suite_units_window8_ppo4_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-suite-units-window8-ppo4-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-suite-units-window8-ppo4-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-suite-units-window8-ppo4-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-suite-units-window8-ppo4-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_suite_units_window8_rl32k_16m_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-suite-units-window8-rl32k-16m-2m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_suite_units_window8_rl32k_16m_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-suite-units-window8-rl32k-16m-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-suite-units-window8-rl32k-16m-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-suite-units-window8-rl32k-16m-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-suite-units-window8-rl32k-16m-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_window8_rl32k_64m_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-window8-rl32k-64m-2m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_window8_rl32k_64m_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-window8-rl32k-64m-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-window8-rl32k-64m-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-window8-rl32k-64m-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-window8-rl32k-64m-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_binary_lowrate_16m_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-binary-lowrate-16m-2m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_binary_lowrate_16m_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-binary-lowrate-16m-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-binary-lowrate-16m-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-binary-lowrate-16m-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-binary-lowrate-16m-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_practice_units_16m_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-practice-units-16m-2m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_practice_units_16m_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-practice-units-16m-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-practice-units-16m-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-practice-units-16m-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-practice-units-16m-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_suite_units_lowrate_16m_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-suite-units-lowrate-16m-2m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_suite_units_lowrate_16m_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-suite-units-lowrate-16m-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-suite-units-lowrate-16m-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-suite-units-lowrate-16m-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-suite-units-lowrate-16m-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_practice_units_lowrate_16m_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-practice-units-lowrate-16m-2m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_practice_units_lowrate_16m_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-practice-units-lowrate-16m-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-practice-units-lowrate-16m-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-practice-units-lowrate-16m-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-practice-units-lowrate-16m-2m-v1/native/*/test.parquet
- config_name: humaneval_docstring_practice_units_matched_16m_2m_v1_sft
  data_files:
  - split: train
    path: variants/humaneval-docstring-practice-units-matched-16m-2m-v1/sft_2m/*.parquet
- config_name: humaneval_docstring_practice_units_matched_16m_2m_v1_envs
  data_files:
  - split: train
    path: variants/humaneval-docstring-practice-units-matched-16m-2m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/humaneval-docstring-practice-units-matched-16m-2m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/humaneval-docstring-practice-units-matched-16m-2m-v1/native/*/dev.parquet
  - split: test
    path: variants/humaneval-docstring-practice-units-matched-16m-2m-v1/native/*/test.parquet
- config_name: arithmetic_full16m_64m_balanced_ppo4_rl64k_v1_sft
  data_files:
  - split: train
    path: variants/arithmetic-full16m-64m-balanced-ppo4-rl64k-v1/sft_2m/*.parquet
- config_name: arithmetic_full16m_64m_balanced_ppo4_rl64k_v1_envs
  data_files:
  - split: train
    path: variants/arithmetic-full16m-64m-balanced-ppo4-rl64k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/arithmetic-full16m-64m-balanced-ppo4-rl64k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/arithmetic-full16m-64m-balanced-ppo4-rl64k-v1/native/*/dev.parquet
  - split: test
    path: variants/arithmetic-full16m-64m-balanced-ppo4-rl64k-v1/native/*/test.parquet
- config_name: arithmetic_full16m_64m_ppo4_rl64k_v1_sft
  data_files:
  - split: train
    path: variants/arithmetic-full16m-64m-ppo4-rl64k-v1/sft_2m/*.parquet
- config_name: arithmetic_full16m_64m_ppo4_rl64k_v1_envs
  data_files:
  - split: train
    path: variants/arithmetic-full16m-64m-ppo4-rl64k-v1/native/*/rl.parquet
  - split: calibration
    path: variants/arithmetic-full16m-64m-ppo4-rl64k-v1/native/*/calibration.parquet
  - split: dev
    path: variants/arithmetic-full16m-64m-ppo4-rl64k-v1/native/*/dev.parquet
  - split: test
    path: variants/arithmetic-full16m-64m-ppo4-rl64k-v1/native/*/test.parquet
- config_name: controlled_mix_base_native_v1_sft
  data_files:
  - split: train
    path: variants/controlled-mix-base-native-v1/sft_2m/*.parquet
- config_name: controlled_mix_base_native_v1_envs
  data_files:
  - split: train
    path: variants/controlled-mix-base-native-v1/native/*/rl.parquet
  - split: calibration
    path: variants/controlled-mix-base-native-v1/native/*/calibration.parquet
  - split: dev
    path: variants/controlled-mix-base-native-v1/native/*/dev.parquet
  - split: test
    path: variants/controlled-mix-base-native-v1/native/*/test.parquet
- config_name: controlled_mix_code_heavy_native_v1_sft
  data_files:
  - split: train
    path: variants/controlled-mix-code-heavy-native-v1/sft_2m/*.parquet
- config_name: controlled_mix_code_heavy_native_v1_envs
  data_files:
  - split: train
    path: variants/controlled-mix-code-heavy-native-v1/native/*/rl.parquet
  - split: calibration
    path: variants/controlled-mix-code-heavy-native-v1/native/*/calibration.parquet
  - split: dev
    path: variants/controlled-mix-code-heavy-native-v1/native/*/dev.parquet
  - split: test
    path: variants/controlled-mix-code-heavy-native-v1/native/*/test.parquet
- config_name: controlled_mix_math_heavy_native_v1_sft
  data_files:
  - split: train
    path: variants/controlled-mix-math-heavy-native-v1/sft_2m/*.parquet
- config_name: controlled_mix_math_heavy_native_v1_envs
  data_files:
  - split: train
    path: variants/controlled-mix-math-heavy-native-v1/native/*/rl.parquet
  - split: calibration
    path: variants/controlled-mix-math-heavy-native-v1/native/*/calibration.parquet
  - split: dev
    path: variants/controlled-mix-math-heavy-native-v1/native/*/dev.parquet
  - split: test
    path: variants/controlled-mix-math-heavy-native-v1/native/*/test.parquet
- config_name: controlled_mix_web_heavy_native_v1_sft
  data_files:
  - split: train
    path: variants/controlled-mix-web-heavy-native-v1/sft_2m/*.parquet
- config_name: controlled_mix_web_heavy_native_v1_envs
  data_files:
  - split: train
    path: variants/controlled-mix-web-heavy-native-v1/native/*/rl.parquet
  - split: calibration
    path: variants/controlled-mix-web-heavy-native-v1/native/*/calibration.parquet
  - split: dev
    path: variants/controlled-mix-web-heavy-native-v1/native/*/dev.parquet
  - split: test
    path: variants/controlled-mix-web-heavy-native-v1/native/*/test.parquet
- config_name: controlled_sizes_native_v1_sft
  data_files:
  - split: train
    path: variants/controlled-sizes-native-v1/sft_2m/*.parquet
- config_name: controlled_sizes_native_v1_envs
  data_files:
  - split: train
    path: variants/controlled-sizes-native-v1/native/*/rl.parquet
  - split: calibration
    path: variants/controlled-sizes-native-v1/native/*/calibration.parquet
  - split: dev
    path: variants/controlled-sizes-native-v1/native/*/dev.parquet
  - split: test
    path: variants/controlled-sizes-native-v1/native/*/test.parquet
- config_name: gsm_small_medium_balanced_32m_native_v1_sft
  data_files:
  - split: train
    path: variants/gsm-small-medium-balanced-32m-native-v1/sft_2m/*.parquet
- config_name: gsm_small_medium_balanced_32m_native_v1_envs
  data_files:
  - split: train
    path: variants/gsm-small-medium-balanced-32m-native-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm-small-medium-balanced-32m-native-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm-small-medium-balanced-32m-native-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm-small-medium-balanced-32m-native-v1/native/*/test.parquet
- config_name: gsm_small_medium_balanced_64m_native_v1_sft
  data_files:
  - split: train
    path: variants/gsm-small-medium-balanced-64m-native-v1/sft_2m/*.parquet
- config_name: gsm_small_medium_balanced_64m_native_v1_envs
  data_files:
  - split: train
    path: variants/gsm-small-medium-balanced-64m-native-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm-small-medium-balanced-64m-native-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm-small-medium-balanced-64m-native-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm-small-medium-balanced-64m-native-v1/native/*/test.parquet
- config_name: gsm_small_medium_batch16_32m_native_v1_sft
  data_files:
  - split: train
    path: variants/gsm-small-medium-batch16-32m-native-v1/sft_2m/*.parquet
- config_name: gsm_small_medium_batch16_32m_native_v1_envs
  data_files:
  - split: train
    path: variants/gsm-small-medium-batch16-32m-native-v1/native/*/rl.parquet
  - split: calibration
    path: variants/gsm-small-medium-batch16-32m-native-v1/native/*/calibration.parquet
  - split: dev
    path: variants/gsm-small-medium-batch16-32m-native-v1/native/*/dev.parquet
  - split: test
    path: variants/gsm-small-medium-batch16-32m-native-v1/native/*/test.parquet
- config_name: code_sft_batch4096_16m_32m_v1_sft
  data_files:
  - split: train
    path: variants/code-sft-batch4096-16m-32m-v1/sft_2m/*.parquet
- config_name: code_sft_batch4096_16m_32m_v1_envs
  data_files:
  - split: train
    path: variants/code-sft-batch4096-16m-32m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-sft-batch4096-16m-32m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-sft-batch4096-16m-32m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-sft-batch4096-16m-32m-v1/native/*/test.parquet
- config_name: code_sft_batch4096_2m_32m_v1_sft
  data_files:
  - split: train
    path: variants/code-sft-batch4096-2m-32m-v1/sft_2m/*.parquet
- config_name: code_sft_batch4096_2m_32m_v1_envs
  data_files:
  - split: train
    path: variants/code-sft-batch4096-2m-32m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/code-sft-batch4096-2m-32m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/code-sft-batch4096-2m-32m-v1/native/*/dev.parquet
  - split: test
    path: variants/code-sft-batch4096-2m-32m-v1/native/*/test.parquet
- config_name: rl_batch16_64m_controls_v1_sft
  data_files:
  - split: train
    path: variants/rl-batch16-64m-controls-v1/sft_2m/*.parquet
- config_name: rl_batch16_64m_controls_v1_envs
  data_files:
  - split: train
    path: variants/rl-batch16-64m-controls-v1/native/*/rl.parquet
  - split: calibration
    path: variants/rl-batch16-64m-controls-v1/native/*/calibration.parquet
  - split: dev
    path: variants/rl-batch16-64m-controls-v1/native/*/dev.parquet
  - split: test
    path: variants/rl-batch16-64m-controls-v1/native/*/test.parquet
- config_name: mbpp_docstring_long_window8_16m_sft_32m_v1_sft
  data_files:
  - split: train
    path: variants/mbpp-docstring-long-window8-16m-sft-32m-v1/sft_2m/*.parquet
- config_name: mbpp_docstring_long_window8_16m_sft_32m_v1_envs
  data_files:
  - split: train
    path: variants/mbpp-docstring-long-window8-16m-sft-32m-v1/native/*/rl.parquet
  - split: calibration
    path: variants/mbpp-docstring-long-window8-16m-sft-32m-v1/native/*/calibration.parquet
  - split: dev
    path: variants/mbpp-docstring-long-window8-16m-sft-32m-v1/native/*/dev.parquet
  - split: test
    path: variants/mbpp-docstring-long-window8-16m-sft-32m-v1/native/*/test.parquet
- config_name: rl_fourpass_64m_simple_v1_sft
  data_files:
  - split: train
    path: variants/rl-fourpass-64m-simple-v1/sft_2m/*.parquet
- config_name: rl_fourpass_64m_simple_v1_envs
  data_files:
  - split: train
    path: variants/rl-fourpass-64m-simple-v1/native/*/rl.parquet
  - split: calibration
    path: variants/rl-fourpass-64m-simple-v1/native/*/calibration.parquet
  - split: dev
    path: variants/rl-fourpass-64m-simple-v1/native/*/dev.parquet
  - split: test
    path: variants/rl-fourpass-64m-simple-v1/native/*/test.parquet
- config_name: candidate_current_2m_sft
  data_files:
  - split: train
    path:
    - sft_2m/basic_python.parquet
    - variants/math-small-medium-2m-v1/sft_2m/gsm8k.parquet
    - variants/math-small-medium-2m-v1/sft_2m/partial_gsm8k.parquet
    - sft_2m/arithmetic.parquet
    - sft_2m/arithmetic_simple.parquet
    - variants/mbpp-calibrated-2m-v1/sft_2m/mbpp.parquet
    - variants/mbpp-calibrated-2m-v1/sft_2m/mbpp_docstring.parquet
    - variants/humaneval-original-calibrated-2m-v1/sft_2m/humaneval.parquet
    - variants/humaneval-original-calibrated-2m-v1/sft_2m/humaneval_docstring.parquet
    - variants/language-original-ppo4-2m-v1/sft_2m/chat.parquet
    - variants/language-original-ppo4-2m-v1/sft_2m/preference.parquet
    - sft_2m/python_syntax.parquet
    - sft_2m/latex.parquet
    - sft_2m/sentence_if.parquet
    - sft_2m/make_sentence.parquet
- config_name: candidate_current_2m_envs
  data_files:
  - split: train
    path:
    - native/basic_python/rl.parquet
    - variants/math-small-medium-2m-v1/native/gsm8k/rl.parquet
    - variants/math-small-medium-2m-v1/native/partial_gsm8k/rl.parquet
    - native/arithmetic/rl.parquet
    - native/arithmetic_simple/rl.parquet
    - variants/mbpp-calibrated-2m-v1/native/mbpp/rl.parquet
    - variants/mbpp-calibrated-2m-v1/native/mbpp_docstring/rl.parquet
    - variants/humaneval-original-calibrated-2m-v1/native/humaneval/rl.parquet
    - variants/humaneval-original-calibrated-2m-v1/native/humaneval_docstring/rl.parquet
    - variants/language-original-ppo4-2m-v1/native/chat/rl.parquet
    - variants/language-original-ppo4-2m-v1/native/preference/rl.parquet
    - native/python_syntax/rl.parquet
    - native/latex/rl.parquet
    - native/sentence_if/rl.parquet
    - native/make_sentence/rl.parquet
  - split: calibration
    path:
    - variants/math-small-medium-2m-v1/native/gsm8k/calibration.parquet
    - variants/math-small-medium-2m-v1/native/partial_gsm8k/calibration.parquet
    - native/arithmetic/calibration.parquet
    - native/arithmetic_simple/calibration.parquet
    - variants/mbpp-calibrated-2m-v1/native/mbpp/calibration.parquet
    - variants/mbpp-calibrated-2m-v1/native/mbpp_docstring/calibration.parquet
    - variants/humaneval-original-calibrated-2m-v1/native/humaneval/calibration.parquet
    - variants/humaneval-original-calibrated-2m-v1/native/humaneval_docstring/calibration.parquet
    - variants/language-original-ppo4-2m-v1/native/chat/calibration.parquet
    - variants/language-original-ppo4-2m-v1/native/preference/calibration.parquet
    - native/python_syntax/calibration.parquet
    - native/latex/calibration.parquet
    - native/sentence_if/calibration.parquet
    - native/make_sentence/calibration.parquet
  - split: dev
    path:
    - native/basic_python/dev.parquet
    - variants/math-small-medium-2m-v1/native/gsm8k/dev.parquet
    - variants/math-small-medium-2m-v1/native/partial_gsm8k/dev.parquet
    - native/arithmetic/dev.parquet
    - native/arithmetic_simple/dev.parquet
    - variants/mbpp-calibrated-2m-v1/native/mbpp/dev.parquet
    - variants/mbpp-calibrated-2m-v1/native/mbpp_docstring/dev.parquet
    - variants/humaneval-original-calibrated-2m-v1/native/humaneval/dev.parquet
    - variants/humaneval-original-calibrated-2m-v1/native/humaneval_docstring/dev.parquet
    - variants/language-original-ppo4-2m-v1/native/chat/dev.parquet
    - variants/language-original-ppo4-2m-v1/native/preference/dev.parquet
    - native/python_syntax/dev.parquet
    - native/latex/dev.parquet
    - native/sentence_if/dev.parquet
    - native/make_sentence/dev.parquet
  - split: test
    path:
    - native/basic_python/test.parquet
    - variants/math-small-medium-2m-v1/native/gsm8k/test.parquet
    - variants/math-small-medium-2m-v1/native/partial_gsm8k/test.parquet
    - native/arithmetic/test.parquet
    - native/arithmetic_simple/test.parquet
    - variants/mbpp-calibrated-2m-v1/native/mbpp/test.parquet
    - variants/mbpp-calibrated-2m-v1/native/mbpp_docstring/test.parquet
    - variants/humaneval-original-calibrated-2m-v1/native/humaneval/test.parquet
    - variants/humaneval-original-calibrated-2m-v1/native/humaneval_docstring/test.parquet
    - variants/language-original-ppo4-2m-v1/native/chat/test.parquet
    - variants/language-original-ppo4-2m-v1/native/preference/test.parquet
    - native/python_syntax/test.parquet
    - native/latex/test.parquet
    - native/sentence_if/test.parquet
    - native/make_sentence/test.parquet
- config_name: candidate_core_2m_sft
  data_files:
  - split: train
    path:
    - sft_2m/basic_python.parquet
    - variants/math-small-medium-2m-v1/sft_2m/gsm8k.parquet
    - variants/math-small-medium-2m-v1/sft_2m/partial_gsm8k.parquet
    - sft_2m/arithmetic.parquet
    - sft_2m/arithmetic_simple.parquet
    - variants/mbpp-calibrated-2m-v1/sft_2m/mbpp_docstring.parquet
    - variants/humaneval-original-calibrated-2m-v1/sft_2m/humaneval_docstring.parquet
    - variants/language-original-ppo4-2m-v1/sft_2m/chat.parquet
    - variants/language-original-ppo4-2m-v1/sft_2m/preference.parquet
- config_name: candidate_core_2m_envs
  data_files:
  - split: train
    path:
    - native/basic_python/rl.parquet
    - variants/math-small-medium-2m-v1/native/gsm8k/rl.parquet
    - variants/math-small-medium-2m-v1/native/partial_gsm8k/rl.parquet
    - native/arithmetic/rl.parquet
    - native/arithmetic_simple/rl.parquet
    - variants/mbpp-calibrated-2m-v1/native/mbpp_docstring/rl.parquet
    - variants/humaneval-original-calibrated-2m-v1/native/humaneval_docstring/rl.parquet
    - variants/language-original-ppo4-2m-v1/native/chat/rl.parquet
    - variants/language-original-ppo4-2m-v1/native/preference/rl.parquet
  - split: calibration
    path:
    - variants/math-small-medium-2m-v1/native/gsm8k/calibration.parquet
    - variants/math-small-medium-2m-v1/native/partial_gsm8k/calibration.parquet
    - native/arithmetic/calibration.parquet
    - native/arithmetic_simple/calibration.parquet
    - variants/mbpp-calibrated-2m-v1/native/mbpp_docstring/calibration.parquet
    - variants/humaneval-original-calibrated-2m-v1/native/humaneval_docstring/calibration.parquet
    - variants/language-original-ppo4-2m-v1/native/chat/calibration.parquet
    - variants/language-original-ppo4-2m-v1/native/preference/calibration.parquet
  - split: dev
    path:
    - native/basic_python/dev.parquet
    - variants/math-small-medium-2m-v1/native/gsm8k/dev.parquet
    - variants/math-small-medium-2m-v1/native/partial_gsm8k/dev.parquet
    - native/arithmetic/dev.parquet
    - native/arithmetic_simple/dev.parquet
    - variants/mbpp-calibrated-2m-v1/native/mbpp_docstring/dev.parquet
    - variants/humaneval-original-calibrated-2m-v1/native/humaneval_docstring/dev.parquet
    - variants/language-original-ppo4-2m-v1/native/chat/dev.parquet
    - variants/language-original-ppo4-2m-v1/native/preference/dev.parquet
  - split: test
    path:
    - native/basic_python/test.parquet
    - variants/math-small-medium-2m-v1/native/gsm8k/test.parquet
    - variants/math-small-medium-2m-v1/native/partial_gsm8k/test.parquet
    - native/arithmetic/test.parquet
    - native/arithmetic_simple/test.parquet
    - variants/mbpp-calibrated-2m-v1/native/mbpp_docstring/test.parquet
    - variants/humaneval-original-calibrated-2m-v1/native/humaneval_docstring/test.parquet
    - variants/language-original-ppo4-2m-v1/native/chat/test.parquet
    - variants/language-original-ppo4-2m-v1/native/preference/test.parquet
---
# Tiny RL refined tasks v5

Development study with 16M, 32M and 64M policies. Each initial task has exactly 2,097,152 SFT input prediction tokens followed by 65,536 RL samples. SFT supervision depends on the recipe; masks, weights and exact budgets are recorded in the training profiles. Whole-response Chat/DPO quality and the pinned Skywork 3B reward model score entire replies, including the supplied prefix. Noun endings are inherited teacher-data construction, never a policy-output rule. These are pilot results; useful learning across all tasks is not established.

```python
from datasets import load_dataset
data = load_dataset("davidheineman/tiny-rl-refined-tasks-v5", "candidate_core_2m_sft")
```

Full native rows are preserved in `row_json`; SFT document metadata is in `document_json`. Source licenses continue to apply; no single new license is granted. Dataset/source hashes and per-task origins are in `dataset.json`.

The `candidate_current_2m_sft` and `candidate_current_2m_envs` configurations assemble the current per-task 2M candidates. Exact revisions and recipes are in `results/current-task-set.json`. This assembly is still under development; task quality is not established. The original `sft_2m` configuration preserves the initial baseline.

Benchmark reference provenance correction: the `code-original-*` and derived `humaneval-original-*` development families inherit upstream clear implementation rewrites for 139 of 144 official HumanEval functions. Original contracts/signatures/tests are retained; these are not canonical reference bodies. Exact row provenance and the correction are preserved in [protocol errata](results/protocol-errata.json). Existing data and measurements remain unchanged. A separately labeled canonical-reference control restores the recorded original reference hashes.

Use `candidate_core_2m_sft` and `candidate_core_2m_envs` for the nine current task families, with docstring code formats. Each SFT pilot supplies2,097,152 input prediction positions; some recommended training profiles use longer budgets, recorded in [training profiles](results/task-training-profiles.json). The core remains a development candidate; HumanEval is unresolved. [Selected curves](results/sft_and_rl_selected.png), [full16 challenges](results/by_hint_selected.png), and [pinned SFT/RL checkpoints](results/selected-policy-checkpoints.json). Current code profiles supervise all input positions with normalized extra weight on implementation endings; initial suffix-only pilots remain separate.

[Selected terminal metrics](results/selected-terminal-metrics.csv) list the per-model SFT/RL results, primary windows and training budgets. [Evidence and uncertainty](results/selected-terminal-metrics.json) retain the source folds, confidence intervals and policy hashes. These are development measurements, separate from the native learning curves and final-test or controlled-size confirmation.

Completed controlled and follow-up round: **49 training cases and 101 matched endpoint panels**, with no pending comparisons in this round. Selected development profiles show positive RL point gains in all 27 task/size pairs; 24 have source-cluster 95% confidence intervals above zero. Their recipes and training budgets differ. [Round results and remaining performance gaps](results/study-outcome.json), [matched batch/window follow-ups](results/batch-budget-followup-comparison.json), and [independent publication verification](results/final-round-publication-verified.json). Long code completion, consistent model-size ordering, mixture benefits, and uniformly smooth curves remain unresolved. Basic Python uses the documented fallback with shared implementations and inputs.

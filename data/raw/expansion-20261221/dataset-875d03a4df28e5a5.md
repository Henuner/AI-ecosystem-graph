---
pretty_name: Latents for coco2017 (timm)
license: cc-by-nc-4.0
task_categories:
- feature-extraction
tags:
- semantic-communication
- explainability
- latent-space-alignment
- interpretability
- image-classification
- timm
configs:
- config_name: aimv2_1b_patch14_224.apple_pt
  data_files:
  - split: train
    path: train/aimv2_1b_patch14_224.apple_pt/*.parquet
  - split: validation
    path: validation/aimv2_1b_patch14_224.apple_pt/*.parquet
- config_name: aimv2_1b_patch14_336.apple_pt
  data_files:
  - split: train
    path: train/aimv2_1b_patch14_336.apple_pt/*.parquet
  - split: validation
    path: validation/aimv2_1b_patch14_336.apple_pt/*.parquet
- config_name: aimv2_1b_patch14_448.apple_pt
  data_files:
  - split: train
    path: train/aimv2_1b_patch14_448.apple_pt/*.parquet
  - split: validation
    path: validation/aimv2_1b_patch14_448.apple_pt/*.parquet
- config_name: aimv2_3b_patch14_224.apple_pt
  data_files:
  - split: train
    path: train/aimv2_3b_patch14_224.apple_pt/*.parquet
  - split: validation
    path: validation/aimv2_3b_patch14_224.apple_pt/*.parquet
- config_name: aimv2_3b_patch14_336.apple_pt
  data_files:
  - split: train
    path: train/aimv2_3b_patch14_336.apple_pt/*.parquet
  - split: validation
    path: validation/aimv2_3b_patch14_336.apple_pt/*.parquet
- config_name: aimv2_3b_patch14_448.apple_pt
  data_files:
  - split: train
    path: train/aimv2_3b_patch14_448.apple_pt/*.parquet
  - split: validation
    path: validation/aimv2_3b_patch14_448.apple_pt/*.parquet
- config_name: aimv2_huge_patch14_224.apple_pt
  data_files:
  - split: train
    path: train/aimv2_huge_patch14_224.apple_pt/*.parquet
  - split: validation
    path: validation/aimv2_huge_patch14_224.apple_pt/*.parquet
- config_name: aimv2_huge_patch14_336.apple_pt
  data_files:
  - split: train
    path: train/aimv2_huge_patch14_336.apple_pt/*.parquet
  - split: validation
    path: validation/aimv2_huge_patch14_336.apple_pt/*.parquet
- config_name: aimv2_huge_patch14_448.apple_pt
  data_files:
  - split: train
    path: train/aimv2_huge_patch14_448.apple_pt/*.parquet
  - split: validation
    path: validation/aimv2_huge_patch14_448.apple_pt/*.parquet
- config_name: aimv2_large_patch14_224.apple_pt
  data_files:
  - split: train
    path: train/aimv2_large_patch14_224.apple_pt/*.parquet
  - split: validation
    path: validation/aimv2_large_patch14_224.apple_pt/*.parquet
- config_name: aimv2_large_patch14_224.apple_pt_dist
  data_files:
  - split: train
    path: train/aimv2_large_patch14_224.apple_pt_dist/*.parquet
  - split: validation
    path: validation/aimv2_large_patch14_224.apple_pt_dist/*.parquet
- config_name: aimv2_large_patch14_336.apple_pt
  data_files:
  - split: train
    path: train/aimv2_large_patch14_336.apple_pt/*.parquet
  - split: validation
    path: validation/aimv2_large_patch14_336.apple_pt/*.parquet
- config_name: aimv2_large_patch14_336.apple_pt_dist
  data_files:
  - split: train
    path: train/aimv2_large_patch14_336.apple_pt_dist/*.parquet
  - split: validation
    path: validation/aimv2_large_patch14_336.apple_pt_dist/*.parquet
- config_name: aimv2_large_patch14_448.apple_pt
  data_files:
  - split: train
    path: train/aimv2_large_patch14_448.apple_pt/*.parquet
  - split: validation
    path: validation/aimv2_large_patch14_448.apple_pt/*.parquet
- config_name: bat_resnext26ts.ch_in1k
  data_files:
  - split: train
    path: train/bat_resnext26ts.ch_in1k/*.parquet
  - split: validation
    path: validation/bat_resnext26ts.ch_in1k/*.parquet
- config_name: beit3_base_patch16_224.in22k_ft_in1k
  data_files:
  - split: train
    path: train/beit3_base_patch16_224.in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/beit3_base_patch16_224.in22k_ft_in1k/*.parquet
- config_name: beit3_base_patch16_224.indomain_in22k_ft_in1k
  data_files:
  - split: train
    path: train/beit3_base_patch16_224.indomain_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/beit3_base_patch16_224.indomain_in22k_ft_in1k/*.parquet
- config_name: beit3_base_patch16_224.indomain_pt
  data_files:
  - split: train
    path: train/beit3_base_patch16_224.indomain_pt/*.parquet
  - split: validation
    path: validation/beit3_base_patch16_224.indomain_pt/*.parquet
- config_name: beit3_base_patch16_224.pt
  data_files:
  - split: train
    path: train/beit3_base_patch16_224.pt/*.parquet
  - split: validation
    path: validation/beit3_base_patch16_224.pt/*.parquet
- config_name: beit3_large_patch16_224.in22k_ft_in1k
  data_files:
  - split: train
    path: train/beit3_large_patch16_224.in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/beit3_large_patch16_224.in22k_ft_in1k/*.parquet
- config_name: beit3_large_patch16_224.indomain_in22k_ft_in1k
  data_files:
  - split: train
    path: train/beit3_large_patch16_224.indomain_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/beit3_large_patch16_224.indomain_in22k_ft_in1k/*.parquet
- config_name: beit3_large_patch16_224.indomain_pt
  data_files:
  - split: train
    path: train/beit3_large_patch16_224.indomain_pt/*.parquet
  - split: validation
    path: validation/beit3_large_patch16_224.indomain_pt/*.parquet
- config_name: beit3_large_patch16_224.pt
  data_files:
  - split: train
    path: train/beit3_large_patch16_224.pt/*.parquet
  - split: validation
    path: validation/beit3_large_patch16_224.pt/*.parquet
- config_name: beit_base_patch16_224.in22k_ft_in22k
  data_files:
  - split: train
    path: train/beit_base_patch16_224.in22k_ft_in22k/*.parquet
  - split: validation
    path: validation/beit_base_patch16_224.in22k_ft_in22k/*.parquet
- config_name: beit_base_patch16_224.in22k_ft_in22k_in1k
  data_files:
  - split: train
    path: train/beit_base_patch16_224.in22k_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/beit_base_patch16_224.in22k_ft_in22k_in1k/*.parquet
- config_name: beit_base_patch16_384.in22k_ft_in22k_in1k
  data_files:
  - split: train
    path: train/beit_base_patch16_384.in22k_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/beit_base_patch16_384.in22k_ft_in22k_in1k/*.parquet
- config_name: beit_large_patch16_224.in22k_ft_in22k
  data_files:
  - split: train
    path: train/beit_large_patch16_224.in22k_ft_in22k/*.parquet
  - split: validation
    path: validation/beit_large_patch16_224.in22k_ft_in22k/*.parquet
- config_name: beit_large_patch16_224.in22k_ft_in22k_in1k
  data_files:
  - split: train
    path: train/beit_large_patch16_224.in22k_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/beit_large_patch16_224.in22k_ft_in22k_in1k/*.parquet
- config_name: beit_large_patch16_384.in22k_ft_in22k_in1k
  data_files:
  - split: train
    path: train/beit_large_patch16_384.in22k_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/beit_large_patch16_384.in22k_ft_in22k_in1k/*.parquet
- config_name: beit_large_patch16_512.in22k_ft_in22k_in1k
  data_files:
  - split: train
    path: train/beit_large_patch16_512.in22k_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/beit_large_patch16_512.in22k_ft_in22k_in1k/*.parquet
- config_name: beitv2_base_patch16_224.in1k_ft_in1k
  data_files:
  - split: train
    path: train/beitv2_base_patch16_224.in1k_ft_in1k/*.parquet
  - split: validation
    path: validation/beitv2_base_patch16_224.in1k_ft_in1k/*.parquet
- config_name: beitv2_base_patch16_224.in1k_ft_in22k
  data_files:
  - split: train
    path: train/beitv2_base_patch16_224.in1k_ft_in22k/*.parquet
  - split: validation
    path: validation/beitv2_base_patch16_224.in1k_ft_in22k/*.parquet
- config_name: beitv2_base_patch16_224.in1k_ft_in22k_in1k
  data_files:
  - split: train
    path: train/beitv2_base_patch16_224.in1k_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/beitv2_base_patch16_224.in1k_ft_in22k_in1k/*.parquet
- config_name: beitv2_large_patch16_224.in1k_ft_in1k
  data_files:
  - split: train
    path: train/beitv2_large_patch16_224.in1k_ft_in1k/*.parquet
  - split: validation
    path: validation/beitv2_large_patch16_224.in1k_ft_in1k/*.parquet
- config_name: beitv2_large_patch16_224.in1k_ft_in22k
  data_files:
  - split: train
    path: train/beitv2_large_patch16_224.in1k_ft_in22k/*.parquet
  - split: validation
    path: validation/beitv2_large_patch16_224.in1k_ft_in22k/*.parquet
- config_name: beitv2_large_patch16_224.in1k_ft_in22k_in1k
  data_files:
  - split: train
    path: train/beitv2_large_patch16_224.in1k_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/beitv2_large_patch16_224.in1k_ft_in22k_in1k/*.parquet
- config_name: botnet26t_256.c1_in1k
  data_files:
  - split: train
    path: train/botnet26t_256.c1_in1k/*.parquet
  - split: validation
    path: validation/botnet26t_256.c1_in1k/*.parquet
- config_name: caformer_b36.sail_in1k
  data_files:
  - split: train
    path: train/caformer_b36.sail_in1k/*.parquet
  - split: validation
    path: validation/caformer_b36.sail_in1k/*.parquet
- config_name: caformer_b36.sail_in1k_384
  data_files:
  - split: train
    path: train/caformer_b36.sail_in1k_384/*.parquet
  - split: validation
    path: validation/caformer_b36.sail_in1k_384/*.parquet
- config_name: caformer_b36.sail_in22k
  data_files:
  - split: train
    path: train/caformer_b36.sail_in22k/*.parquet
  - split: validation
    path: validation/caformer_b36.sail_in22k/*.parquet
- config_name: caformer_b36.sail_in22k_ft_in1k
  data_files:
  - split: train
    path: train/caformer_b36.sail_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/caformer_b36.sail_in22k_ft_in1k/*.parquet
- config_name: caformer_b36.sail_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/caformer_b36.sail_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/caformer_b36.sail_in22k_ft_in1k_384/*.parquet
- config_name: caformer_m36.sail_in1k
  data_files:
  - split: train
    path: train/caformer_m36.sail_in1k/*.parquet
  - split: validation
    path: validation/caformer_m36.sail_in1k/*.parquet
- config_name: caformer_m36.sail_in1k_384
  data_files:
  - split: train
    path: train/caformer_m36.sail_in1k_384/*.parquet
  - split: validation
    path: validation/caformer_m36.sail_in1k_384/*.parquet
- config_name: caformer_m36.sail_in22k
  data_files:
  - split: train
    path: train/caformer_m36.sail_in22k/*.parquet
  - split: validation
    path: validation/caformer_m36.sail_in22k/*.parquet
- config_name: caformer_m36.sail_in22k_ft_in1k
  data_files:
  - split: train
    path: train/caformer_m36.sail_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/caformer_m36.sail_in22k_ft_in1k/*.parquet
- config_name: caformer_m36.sail_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/caformer_m36.sail_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/caformer_m36.sail_in22k_ft_in1k_384/*.parquet
- config_name: caformer_s18.sail_in1k
  data_files:
  - split: train
    path: train/caformer_s18.sail_in1k/*.parquet
  - split: validation
    path: validation/caformer_s18.sail_in1k/*.parquet
- config_name: caformer_s18.sail_in1k_384
  data_files:
  - split: train
    path: train/caformer_s18.sail_in1k_384/*.parquet
  - split: validation
    path: validation/caformer_s18.sail_in1k_384/*.parquet
- config_name: caformer_s18.sail_in22k
  data_files:
  - split: train
    path: train/caformer_s18.sail_in22k/*.parquet
  - split: validation
    path: validation/caformer_s18.sail_in22k/*.parquet
- config_name: caformer_s18.sail_in22k_ft_in1k
  data_files:
  - split: train
    path: train/caformer_s18.sail_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/caformer_s18.sail_in22k_ft_in1k/*.parquet
- config_name: caformer_s18.sail_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/caformer_s18.sail_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/caformer_s18.sail_in22k_ft_in1k_384/*.parquet
- config_name: caformer_s36.sail_in1k
  data_files:
  - split: train
    path: train/caformer_s36.sail_in1k/*.parquet
  - split: validation
    path: validation/caformer_s36.sail_in1k/*.parquet
- config_name: caformer_s36.sail_in1k_384
  data_files:
  - split: train
    path: train/caformer_s36.sail_in1k_384/*.parquet
  - split: validation
    path: validation/caformer_s36.sail_in1k_384/*.parquet
- config_name: caformer_s36.sail_in22k
  data_files:
  - split: train
    path: train/caformer_s36.sail_in22k/*.parquet
  - split: validation
    path: validation/caformer_s36.sail_in22k/*.parquet
- config_name: caformer_s36.sail_in22k_ft_in1k
  data_files:
  - split: train
    path: train/caformer_s36.sail_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/caformer_s36.sail_in22k_ft_in1k/*.parquet
- config_name: caformer_s36.sail_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/caformer_s36.sail_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/caformer_s36.sail_in22k_ft_in1k_384/*.parquet
- config_name: cait_m36_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/cait_m36_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/cait_m36_384.fb_dist_in1k/*.parquet
- config_name: cait_m48_448.fb_dist_in1k
  data_files:
  - split: train
    path: train/cait_m48_448.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/cait_m48_448.fb_dist_in1k/*.parquet
- config_name: cait_s24_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/cait_s24_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/cait_s24_224.fb_dist_in1k/*.parquet
- config_name: cait_s24_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/cait_s24_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/cait_s24_384.fb_dist_in1k/*.parquet
- config_name: cait_s36_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/cait_s36_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/cait_s36_384.fb_dist_in1k/*.parquet
- config_name: cait_xs24_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/cait_xs24_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/cait_xs24_384.fb_dist_in1k/*.parquet
- config_name: cait_xxs24_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/cait_xxs24_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/cait_xxs24_224.fb_dist_in1k/*.parquet
- config_name: cait_xxs24_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/cait_xxs24_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/cait_xxs24_384.fb_dist_in1k/*.parquet
- config_name: cait_xxs36_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/cait_xxs36_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/cait_xxs36_224.fb_dist_in1k/*.parquet
- config_name: cait_xxs36_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/cait_xxs36_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/cait_xxs36_384.fb_dist_in1k/*.parquet
- config_name: coat_lite_medium.in1k
  data_files:
  - split: train
    path: train/coat_lite_medium.in1k/*.parquet
  - split: validation
    path: validation/coat_lite_medium.in1k/*.parquet
- config_name: coat_lite_medium_384.in1k
  data_files:
  - split: train
    path: train/coat_lite_medium_384.in1k/*.parquet
  - split: validation
    path: validation/coat_lite_medium_384.in1k/*.parquet
- config_name: coat_lite_mini.in1k
  data_files:
  - split: train
    path: train/coat_lite_mini.in1k/*.parquet
  - split: validation
    path: validation/coat_lite_mini.in1k/*.parquet
- config_name: coat_lite_small.in1k
  data_files:
  - split: train
    path: train/coat_lite_small.in1k/*.parquet
  - split: validation
    path: validation/coat_lite_small.in1k/*.parquet
- config_name: coat_lite_tiny.in1k
  data_files:
  - split: train
    path: train/coat_lite_tiny.in1k/*.parquet
  - split: validation
    path: validation/coat_lite_tiny.in1k/*.parquet
- config_name: coat_mini.in1k
  data_files:
  - split: train
    path: train/coat_mini.in1k/*.parquet
  - split: validation
    path: validation/coat_mini.in1k/*.parquet
- config_name: coat_small.in1k
  data_files:
  - split: train
    path: train/coat_small.in1k/*.parquet
  - split: validation
    path: validation/coat_small.in1k/*.parquet
- config_name: coat_tiny.in1k
  data_files:
  - split: train
    path: train/coat_tiny.in1k/*.parquet
  - split: validation
    path: validation/coat_tiny.in1k/*.parquet
- config_name: coatnet_0_rw_224.sw_in1k
  data_files:
  - split: train
    path: train/coatnet_0_rw_224.sw_in1k/*.parquet
  - split: validation
    path: validation/coatnet_0_rw_224.sw_in1k/*.parquet
- config_name: coatnet_1_rw_224.sw_in1k
  data_files:
  - split: train
    path: train/coatnet_1_rw_224.sw_in1k/*.parquet
  - split: validation
    path: validation/coatnet_1_rw_224.sw_in1k/*.parquet
- config_name: coatnet_2_rw_224.sw_in12k
  data_files:
  - split: train
    path: train/coatnet_2_rw_224.sw_in12k/*.parquet
  - split: validation
    path: validation/coatnet_2_rw_224.sw_in12k/*.parquet
- config_name: coatnet_2_rw_224.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/coatnet_2_rw_224.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/coatnet_2_rw_224.sw_in12k_ft_in1k/*.parquet
- config_name: coatnet_3_rw_224.sw_in12k
  data_files:
  - split: train
    path: train/coatnet_3_rw_224.sw_in12k/*.parquet
  - split: validation
    path: validation/coatnet_3_rw_224.sw_in12k/*.parquet
- config_name: coatnet_bn_0_rw_224.sw_in1k
  data_files:
  - split: train
    path: train/coatnet_bn_0_rw_224.sw_in1k/*.parquet
  - split: validation
    path: validation/coatnet_bn_0_rw_224.sw_in1k/*.parquet
- config_name: coatnet_nano_rw_224.sw_in1k
  data_files:
  - split: train
    path: train/coatnet_nano_rw_224.sw_in1k/*.parquet
  - split: validation
    path: validation/coatnet_nano_rw_224.sw_in1k/*.parquet
- config_name: coatnet_rmlp_1_rw2_224.sw_in12k
  data_files:
  - split: train
    path: train/coatnet_rmlp_1_rw2_224.sw_in12k/*.parquet
  - split: validation
    path: validation/coatnet_rmlp_1_rw2_224.sw_in12k/*.parquet
- config_name: coatnet_rmlp_1_rw2_224.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/coatnet_rmlp_1_rw2_224.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/coatnet_rmlp_1_rw2_224.sw_in12k_ft_in1k/*.parquet
- config_name: coatnet_rmlp_1_rw_224.sw_in1k
  data_files:
  - split: train
    path: train/coatnet_rmlp_1_rw_224.sw_in1k/*.parquet
  - split: validation
    path: validation/coatnet_rmlp_1_rw_224.sw_in1k/*.parquet
- config_name: coatnet_rmlp_2_rw_224.sw_in12k
  data_files:
  - split: train
    path: train/coatnet_rmlp_2_rw_224.sw_in12k/*.parquet
  - split: validation
    path: validation/coatnet_rmlp_2_rw_224.sw_in12k/*.parquet
- config_name: coatnet_rmlp_2_rw_224.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/coatnet_rmlp_2_rw_224.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/coatnet_rmlp_2_rw_224.sw_in12k_ft_in1k/*.parquet
- config_name: coatnet_rmlp_2_rw_224.sw_in1k
  data_files:
  - split: train
    path: train/coatnet_rmlp_2_rw_224.sw_in1k/*.parquet
  - split: validation
    path: validation/coatnet_rmlp_2_rw_224.sw_in1k/*.parquet
- config_name: coatnet_rmlp_2_rw_384.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/coatnet_rmlp_2_rw_384.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/coatnet_rmlp_2_rw_384.sw_in12k_ft_in1k/*.parquet
- config_name: coatnet_rmlp_nano_rw_224.sw_in1k
  data_files:
  - split: train
    path: train/coatnet_rmlp_nano_rw_224.sw_in1k/*.parquet
  - split: validation
    path: validation/coatnet_rmlp_nano_rw_224.sw_in1k/*.parquet
- config_name: coatnext_nano_rw_224.sw_in1k
  data_files:
  - split: train
    path: train/coatnext_nano_rw_224.sw_in1k/*.parquet
  - split: validation
    path: validation/coatnext_nano_rw_224.sw_in1k/*.parquet
- config_name: convformer_b36.sail_in1k
  data_files:
  - split: train
    path: train/convformer_b36.sail_in1k/*.parquet
  - split: validation
    path: validation/convformer_b36.sail_in1k/*.parquet
- config_name: convformer_b36.sail_in1k_384
  data_files:
  - split: train
    path: train/convformer_b36.sail_in1k_384/*.parquet
  - split: validation
    path: validation/convformer_b36.sail_in1k_384/*.parquet
- config_name: convformer_b36.sail_in22k
  data_files:
  - split: train
    path: train/convformer_b36.sail_in22k/*.parquet
  - split: validation
    path: validation/convformer_b36.sail_in22k/*.parquet
- config_name: convformer_b36.sail_in22k_ft_in1k
  data_files:
  - split: train
    path: train/convformer_b36.sail_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/convformer_b36.sail_in22k_ft_in1k/*.parquet
- config_name: convformer_b36.sail_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/convformer_b36.sail_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convformer_b36.sail_in22k_ft_in1k_384/*.parquet
- config_name: convformer_m36.sail_in1k
  data_files:
  - split: train
    path: train/convformer_m36.sail_in1k/*.parquet
  - split: validation
    path: validation/convformer_m36.sail_in1k/*.parquet
- config_name: convformer_m36.sail_in1k_384
  data_files:
  - split: train
    path: train/convformer_m36.sail_in1k_384/*.parquet
  - split: validation
    path: validation/convformer_m36.sail_in1k_384/*.parquet
- config_name: convformer_m36.sail_in22k
  data_files:
  - split: train
    path: train/convformer_m36.sail_in22k/*.parquet
  - split: validation
    path: validation/convformer_m36.sail_in22k/*.parquet
- config_name: convformer_m36.sail_in22k_ft_in1k
  data_files:
  - split: train
    path: train/convformer_m36.sail_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/convformer_m36.sail_in22k_ft_in1k/*.parquet
- config_name: convformer_m36.sail_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/convformer_m36.sail_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convformer_m36.sail_in22k_ft_in1k_384/*.parquet
- config_name: convformer_s18.sail_in1k
  data_files:
  - split: train
    path: train/convformer_s18.sail_in1k/*.parquet
  - split: validation
    path: validation/convformer_s18.sail_in1k/*.parquet
- config_name: convformer_s18.sail_in1k_384
  data_files:
  - split: train
    path: train/convformer_s18.sail_in1k_384/*.parquet
  - split: validation
    path: validation/convformer_s18.sail_in1k_384/*.parquet
- config_name: convformer_s18.sail_in22k
  data_files:
  - split: train
    path: train/convformer_s18.sail_in22k/*.parquet
  - split: validation
    path: validation/convformer_s18.sail_in22k/*.parquet
- config_name: convformer_s18.sail_in22k_ft_in1k
  data_files:
  - split: train
    path: train/convformer_s18.sail_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/convformer_s18.sail_in22k_ft_in1k/*.parquet
- config_name: convformer_s18.sail_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/convformer_s18.sail_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convformer_s18.sail_in22k_ft_in1k_384/*.parquet
- config_name: convformer_s36.sail_in1k
  data_files:
  - split: train
    path: train/convformer_s36.sail_in1k/*.parquet
  - split: validation
    path: validation/convformer_s36.sail_in1k/*.parquet
- config_name: convformer_s36.sail_in1k_384
  data_files:
  - split: train
    path: train/convformer_s36.sail_in1k_384/*.parquet
  - split: validation
    path: validation/convformer_s36.sail_in1k_384/*.parquet
- config_name: convformer_s36.sail_in22k
  data_files:
  - split: train
    path: train/convformer_s36.sail_in22k/*.parquet
  - split: validation
    path: validation/convformer_s36.sail_in22k/*.parquet
- config_name: convformer_s36.sail_in22k_ft_in1k
  data_files:
  - split: train
    path: train/convformer_s36.sail_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/convformer_s36.sail_in22k_ft_in1k/*.parquet
- config_name: convformer_s36.sail_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/convformer_s36.sail_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convformer_s36.sail_in22k_ft_in1k_384/*.parquet
- config_name: convit_base.fb_in1k
  data_files:
  - split: train
    path: train/convit_base.fb_in1k/*.parquet
  - split: validation
    path: validation/convit_base.fb_in1k/*.parquet
- config_name: convit_small.fb_in1k
  data_files:
  - split: train
    path: train/convit_small.fb_in1k/*.parquet
  - split: validation
    path: validation/convit_small.fb_in1k/*.parquet
- config_name: convit_tiny.fb_in1k
  data_files:
  - split: train
    path: train/convit_tiny.fb_in1k/*.parquet
  - split: validation
    path: validation/convit_tiny.fb_in1k/*.parquet
- config_name: convmixer_1024_20_ks9_p14.in1k
  data_files:
  - split: train
    path: train/convmixer_1024_20_ks9_p14.in1k/*.parquet
  - split: validation
    path: validation/convmixer_1024_20_ks9_p14.in1k/*.parquet
- config_name: convmixer_1536_20.in1k
  data_files:
  - split: train
    path: train/convmixer_1536_20.in1k/*.parquet
  - split: validation
    path: validation/convmixer_1536_20.in1k/*.parquet
- config_name: convmixer_768_32.in1k
  data_files:
  - split: train
    path: train/convmixer_768_32.in1k/*.parquet
  - split: validation
    path: validation/convmixer_768_32.in1k/*.parquet
- config_name: convnext_atto.d2_in1k
  data_files:
  - split: train
    path: train/convnext_atto.d2_in1k/*.parquet
  - split: validation
    path: validation/convnext_atto.d2_in1k/*.parquet
- config_name: convnext_atto_ols.a2_in1k
  data_files:
  - split: train
    path: train/convnext_atto_ols.a2_in1k/*.parquet
  - split: validation
    path: validation/convnext_atto_ols.a2_in1k/*.parquet
- config_name: convnext_base.clip_laion2b
  data_files:
  - split: train
    path: train/convnext_base.clip_laion2b/*.parquet
  - split: validation
    path: validation/convnext_base.clip_laion2b/*.parquet
- config_name: convnext_base.clip_laion2b_augreg
  data_files:
  - split: train
    path: train/convnext_base.clip_laion2b_augreg/*.parquet
  - split: validation
    path: validation/convnext_base.clip_laion2b_augreg/*.parquet
- config_name: convnext_base.clip_laion2b_augreg_ft_in12k
  data_files:
  - split: train
    path: train/convnext_base.clip_laion2b_augreg_ft_in12k/*.parquet
  - split: validation
    path: validation/convnext_base.clip_laion2b_augreg_ft_in12k/*.parquet
- config_name: convnext_base.clip_laion2b_augreg_ft_in12k_in1k
  data_files:
  - split: train
    path: train/convnext_base.clip_laion2b_augreg_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/convnext_base.clip_laion2b_augreg_ft_in12k_in1k/*.parquet
- config_name: convnext_base.clip_laion2b_augreg_ft_in12k_in1k_384
  data_files:
  - split: train
    path: train/convnext_base.clip_laion2b_augreg_ft_in12k_in1k_384/*.parquet
  - split: validation
    path: validation/convnext_base.clip_laion2b_augreg_ft_in12k_in1k_384/*.parquet
- config_name: convnext_base.clip_laion2b_augreg_ft_in1k
  data_files:
  - split: train
    path: train/convnext_base.clip_laion2b_augreg_ft_in1k/*.parquet
  - split: validation
    path: validation/convnext_base.clip_laion2b_augreg_ft_in1k/*.parquet
- config_name: convnext_base.clip_laiona
  data_files:
  - split: train
    path: train/convnext_base.clip_laiona/*.parquet
  - split: validation
    path: validation/convnext_base.clip_laiona/*.parquet
- config_name: convnext_base.clip_laiona_320
  data_files:
  - split: train
    path: train/convnext_base.clip_laiona_320/*.parquet
  - split: validation
    path: validation/convnext_base.clip_laiona_320/*.parquet
- config_name: convnext_base.clip_laiona_augreg_320
  data_files:
  - split: train
    path: train/convnext_base.clip_laiona_augreg_320/*.parquet
  - split: validation
    path: validation/convnext_base.clip_laiona_augreg_320/*.parquet
- config_name: convnext_base.clip_laiona_augreg_ft_in1k_384
  data_files:
  - split: train
    path: train/convnext_base.clip_laiona_augreg_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convnext_base.clip_laiona_augreg_ft_in1k_384/*.parquet
- config_name: convnext_base.dinov3_lvd1689m
  data_files:
  - split: train
    path: train/convnext_base.dinov3_lvd1689m/*.parquet
  - split: validation
    path: validation/convnext_base.dinov3_lvd1689m/*.parquet
- config_name: convnext_base.fb_in1k
  data_files:
  - split: train
    path: train/convnext_base.fb_in1k/*.parquet
  - split: validation
    path: validation/convnext_base.fb_in1k/*.parquet
- config_name: convnext_base.fb_in22k
  data_files:
  - split: train
    path: train/convnext_base.fb_in22k/*.parquet
  - split: validation
    path: validation/convnext_base.fb_in22k/*.parquet
- config_name: convnext_base.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/convnext_base.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/convnext_base.fb_in22k_ft_in1k/*.parquet
- config_name: convnext_base.fb_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/convnext_base.fb_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convnext_base.fb_in22k_ft_in1k_384/*.parquet
- config_name: convnext_femto.d1_in1k
  data_files:
  - split: train
    path: train/convnext_femto.d1_in1k/*.parquet
  - split: validation
    path: validation/convnext_femto.d1_in1k/*.parquet
- config_name: convnext_femto_ols.d1_in1k
  data_files:
  - split: train
    path: train/convnext_femto_ols.d1_in1k/*.parquet
  - split: validation
    path: validation/convnext_femto_ols.d1_in1k/*.parquet
- config_name: convnext_large.dinov3_lvd1689m
  data_files:
  - split: train
    path: train/convnext_large.dinov3_lvd1689m/*.parquet
  - split: validation
    path: validation/convnext_large.dinov3_lvd1689m/*.parquet
- config_name: convnext_large.fb_in1k
  data_files:
  - split: train
    path: train/convnext_large.fb_in1k/*.parquet
  - split: validation
    path: validation/convnext_large.fb_in1k/*.parquet
- config_name: convnext_large.fb_in22k
  data_files:
  - split: train
    path: train/convnext_large.fb_in22k/*.parquet
  - split: validation
    path: validation/convnext_large.fb_in22k/*.parquet
- config_name: convnext_large.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/convnext_large.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/convnext_large.fb_in22k_ft_in1k/*.parquet
- config_name: convnext_large.fb_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/convnext_large.fb_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convnext_large.fb_in22k_ft_in1k_384/*.parquet
- config_name: convnext_large_mlp.clip_laion2b_augreg
  data_files:
  - split: train
    path: train/convnext_large_mlp.clip_laion2b_augreg/*.parquet
  - split: validation
    path: validation/convnext_large_mlp.clip_laion2b_augreg/*.parquet
- config_name: convnext_large_mlp.clip_laion2b_augreg_ft_in12k_384
  data_files:
  - split: train
    path: train/convnext_large_mlp.clip_laion2b_augreg_ft_in12k_384/*.parquet
  - split: validation
    path: validation/convnext_large_mlp.clip_laion2b_augreg_ft_in12k_384/*.parquet
- config_name: convnext_large_mlp.clip_laion2b_augreg_ft_in1k
  data_files:
  - split: train
    path: train/convnext_large_mlp.clip_laion2b_augreg_ft_in1k/*.parquet
  - split: validation
    path: validation/convnext_large_mlp.clip_laion2b_augreg_ft_in1k/*.parquet
- config_name: convnext_large_mlp.clip_laion2b_augreg_ft_in1k_384
  data_files:
  - split: train
    path: train/convnext_large_mlp.clip_laion2b_augreg_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convnext_large_mlp.clip_laion2b_augreg_ft_in1k_384/*.parquet
- config_name: convnext_large_mlp.clip_laion2b_ft_320
  data_files:
  - split: train
    path: train/convnext_large_mlp.clip_laion2b_ft_320/*.parquet
  - split: validation
    path: validation/convnext_large_mlp.clip_laion2b_ft_320/*.parquet
- config_name: convnext_large_mlp.clip_laion2b_ft_soup_320
  data_files:
  - split: train
    path: train/convnext_large_mlp.clip_laion2b_ft_soup_320/*.parquet
  - split: validation
    path: validation/convnext_large_mlp.clip_laion2b_ft_soup_320/*.parquet
- config_name: convnext_large_mlp.clip_laion2b_soup_ft_in12k_320
  data_files:
  - split: train
    path: train/convnext_large_mlp.clip_laion2b_soup_ft_in12k_320/*.parquet
  - split: validation
    path: validation/convnext_large_mlp.clip_laion2b_soup_ft_in12k_320/*.parquet
- config_name: convnext_large_mlp.clip_laion2b_soup_ft_in12k_384
  data_files:
  - split: train
    path: train/convnext_large_mlp.clip_laion2b_soup_ft_in12k_384/*.parquet
  - split: validation
    path: validation/convnext_large_mlp.clip_laion2b_soup_ft_in12k_384/*.parquet
- config_name: convnext_large_mlp.clip_laion2b_soup_ft_in12k_in1k_320
  data_files:
  - split: train
    path: train/convnext_large_mlp.clip_laion2b_soup_ft_in12k_in1k_320/*.parquet
  - split: validation
    path: validation/convnext_large_mlp.clip_laion2b_soup_ft_in12k_in1k_320/*.parquet
- config_name: convnext_large_mlp.clip_laion2b_soup_ft_in12k_in1k_384
  data_files:
  - split: train
    path: train/convnext_large_mlp.clip_laion2b_soup_ft_in12k_in1k_384/*.parquet
  - split: validation
    path: validation/convnext_large_mlp.clip_laion2b_soup_ft_in12k_in1k_384/*.parquet
- config_name: convnext_nano.d1h_in1k
  data_files:
  - split: train
    path: train/convnext_nano.d1h_in1k/*.parquet
  - split: validation
    path: validation/convnext_nano.d1h_in1k/*.parquet
- config_name: convnext_nano.in12k
  data_files:
  - split: train
    path: train/convnext_nano.in12k/*.parquet
  - split: validation
    path: validation/convnext_nano.in12k/*.parquet
- config_name: convnext_nano.in12k_ft_in1k
  data_files:
  - split: train
    path: train/convnext_nano.in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/convnext_nano.in12k_ft_in1k/*.parquet
- config_name: convnext_nano.r384_ad_in12k
  data_files:
  - split: train
    path: train/convnext_nano.r384_ad_in12k/*.parquet
  - split: validation
    path: validation/convnext_nano.r384_ad_in12k/*.parquet
- config_name: convnext_nano.r384_in12k
  data_files:
  - split: train
    path: train/convnext_nano.r384_in12k/*.parquet
  - split: validation
    path: validation/convnext_nano.r384_in12k/*.parquet
- config_name: convnext_nano.r384_in12k_ft_in1k
  data_files:
  - split: train
    path: train/convnext_nano.r384_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/convnext_nano.r384_in12k_ft_in1k/*.parquet
- config_name: convnext_nano_ols.d1h_in1k
  data_files:
  - split: train
    path: train/convnext_nano_ols.d1h_in1k/*.parquet
  - split: validation
    path: validation/convnext_nano_ols.d1h_in1k/*.parquet
- config_name: convnext_pico.d1_in1k
  data_files:
  - split: train
    path: train/convnext_pico.d1_in1k/*.parquet
  - split: validation
    path: validation/convnext_pico.d1_in1k/*.parquet
- config_name: convnext_pico_ols.d1_in1k
  data_files:
  - split: train
    path: train/convnext_pico_ols.d1_in1k/*.parquet
  - split: validation
    path: validation/convnext_pico_ols.d1_in1k/*.parquet
- config_name: convnext_small.dinov3_lvd1689m
  data_files:
  - split: train
    path: train/convnext_small.dinov3_lvd1689m/*.parquet
  - split: validation
    path: validation/convnext_small.dinov3_lvd1689m/*.parquet
- config_name: convnext_small.fb_in1k
  data_files:
  - split: train
    path: train/convnext_small.fb_in1k/*.parquet
  - split: validation
    path: validation/convnext_small.fb_in1k/*.parquet
- config_name: convnext_small.fb_in22k
  data_files:
  - split: train
    path: train/convnext_small.fb_in22k/*.parquet
  - split: validation
    path: validation/convnext_small.fb_in22k/*.parquet
- config_name: convnext_small.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/convnext_small.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/convnext_small.fb_in22k_ft_in1k/*.parquet
- config_name: convnext_small.fb_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/convnext_small.fb_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convnext_small.fb_in22k_ft_in1k_384/*.parquet
- config_name: convnext_small.in12k
  data_files:
  - split: train
    path: train/convnext_small.in12k/*.parquet
  - split: validation
    path: validation/convnext_small.in12k/*.parquet
- config_name: convnext_small.in12k_ft_in1k
  data_files:
  - split: train
    path: train/convnext_small.in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/convnext_small.in12k_ft_in1k/*.parquet
- config_name: convnext_small.in12k_ft_in1k_384
  data_files:
  - split: train
    path: train/convnext_small.in12k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convnext_small.in12k_ft_in1k_384/*.parquet
- config_name: convnext_tiny.dinov3_lvd1689m
  data_files:
  - split: train
    path: train/convnext_tiny.dinov3_lvd1689m/*.parquet
  - split: validation
    path: validation/convnext_tiny.dinov3_lvd1689m/*.parquet
- config_name: convnext_tiny.fb_in1k
  data_files:
  - split: train
    path: train/convnext_tiny.fb_in1k/*.parquet
  - split: validation
    path: validation/convnext_tiny.fb_in1k/*.parquet
- config_name: convnext_tiny.fb_in22k
  data_files:
  - split: train
    path: train/convnext_tiny.fb_in22k/*.parquet
  - split: validation
    path: validation/convnext_tiny.fb_in22k/*.parquet
- config_name: convnext_tiny.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/convnext_tiny.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/convnext_tiny.fb_in22k_ft_in1k/*.parquet
- config_name: convnext_tiny.fb_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/convnext_tiny.fb_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convnext_tiny.fb_in22k_ft_in1k_384/*.parquet
- config_name: convnext_tiny.in12k
  data_files:
  - split: train
    path: train/convnext_tiny.in12k/*.parquet
  - split: validation
    path: validation/convnext_tiny.in12k/*.parquet
- config_name: convnext_tiny.in12k_ft_in1k
  data_files:
  - split: train
    path: train/convnext_tiny.in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/convnext_tiny.in12k_ft_in1k/*.parquet
- config_name: convnext_tiny.in12k_ft_in1k_384
  data_files:
  - split: train
    path: train/convnext_tiny.in12k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convnext_tiny.in12k_ft_in1k_384/*.parquet
- config_name: convnext_tiny_hnf.a2h_in1k
  data_files:
  - split: train
    path: train/convnext_tiny_hnf.a2h_in1k/*.parquet
  - split: validation
    path: validation/convnext_tiny_hnf.a2h_in1k/*.parquet
- config_name: convnext_xlarge.fb_in22k
  data_files:
  - split: train
    path: train/convnext_xlarge.fb_in22k/*.parquet
  - split: validation
    path: validation/convnext_xlarge.fb_in22k/*.parquet
- config_name: convnext_xlarge.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/convnext_xlarge.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/convnext_xlarge.fb_in22k_ft_in1k/*.parquet
- config_name: convnext_xlarge.fb_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/convnext_xlarge.fb_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/convnext_xlarge.fb_in22k_ft_in1k_384/*.parquet
- config_name: convnext_xxlarge.clip_laion2b_rewind
  data_files:
  - split: train
    path: train/convnext_xxlarge.clip_laion2b_rewind/*.parquet
  - split: validation
    path: validation/convnext_xxlarge.clip_laion2b_rewind/*.parquet
- config_name: convnext_xxlarge.clip_laion2b_soup
  data_files:
  - split: train
    path: train/convnext_xxlarge.clip_laion2b_soup/*.parquet
  - split: validation
    path: validation/convnext_xxlarge.clip_laion2b_soup/*.parquet
- config_name: convnext_xxlarge.clip_laion2b_soup_ft_in12k
  data_files:
  - split: train
    path: train/convnext_xxlarge.clip_laion2b_soup_ft_in12k/*.parquet
  - split: validation
    path: validation/convnext_xxlarge.clip_laion2b_soup_ft_in12k/*.parquet
- config_name: convnext_xxlarge.clip_laion2b_soup_ft_in1k
  data_files:
  - split: train
    path: train/convnext_xxlarge.clip_laion2b_soup_ft_in1k/*.parquet
  - split: validation
    path: validation/convnext_xxlarge.clip_laion2b_soup_ft_in1k/*.parquet
- config_name: convnext_zepto_rms.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/convnext_zepto_rms.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/convnext_zepto_rms.ra4_e3600_r224_in1k/*.parquet
- config_name: convnext_zepto_rms_ols.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/convnext_zepto_rms_ols.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/convnext_zepto_rms_ols.ra4_e3600_r224_in1k/*.parquet
- config_name: convnextv2_atto.fcmae
  data_files:
  - split: train
    path: train/convnextv2_atto.fcmae/*.parquet
  - split: validation
    path: validation/convnextv2_atto.fcmae/*.parquet
- config_name: convnextv2_atto.fcmae_ft_in1k
  data_files:
  - split: train
    path: train/convnextv2_atto.fcmae_ft_in1k/*.parquet
  - split: validation
    path: validation/convnextv2_atto.fcmae_ft_in1k/*.parquet
- config_name: convnextv2_base.fcmae
  data_files:
  - split: train
    path: train/convnextv2_base.fcmae/*.parquet
  - split: validation
    path: validation/convnextv2_base.fcmae/*.parquet
- config_name: convnextv2_base.fcmae_ft_in1k
  data_files:
  - split: train
    path: train/convnextv2_base.fcmae_ft_in1k/*.parquet
  - split: validation
    path: validation/convnextv2_base.fcmae_ft_in1k/*.parquet
- config_name: convnextv2_base.fcmae_ft_in22k_in1k
  data_files:
  - split: train
    path: train/convnextv2_base.fcmae_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/convnextv2_base.fcmae_ft_in22k_in1k/*.parquet
- config_name: convnextv2_base.fcmae_ft_in22k_in1k_384
  data_files:
  - split: train
    path: train/convnextv2_base.fcmae_ft_in22k_in1k_384/*.parquet
  - split: validation
    path: validation/convnextv2_base.fcmae_ft_in22k_in1k_384/*.parquet
- config_name: convnextv2_femto.fcmae
  data_files:
  - split: train
    path: train/convnextv2_femto.fcmae/*.parquet
  - split: validation
    path: validation/convnextv2_femto.fcmae/*.parquet
- config_name: convnextv2_femto.fcmae_ft_in1k
  data_files:
  - split: train
    path: train/convnextv2_femto.fcmae_ft_in1k/*.parquet
  - split: validation
    path: validation/convnextv2_femto.fcmae_ft_in1k/*.parquet
- config_name: convnextv2_huge.fcmae
  data_files:
  - split: train
    path: train/convnextv2_huge.fcmae/*.parquet
  - split: validation
    path: validation/convnextv2_huge.fcmae/*.parquet
- config_name: convnextv2_huge.fcmae_ft_in1k
  data_files:
  - split: train
    path: train/convnextv2_huge.fcmae_ft_in1k/*.parquet
  - split: validation
    path: validation/convnextv2_huge.fcmae_ft_in1k/*.parquet
- config_name: convnextv2_huge.fcmae_ft_in22k_in1k_384
  data_files:
  - split: train
    path: train/convnextv2_huge.fcmae_ft_in22k_in1k_384/*.parquet
  - split: validation
    path: validation/convnextv2_huge.fcmae_ft_in22k_in1k_384/*.parquet
- config_name: convnextv2_huge.fcmae_ft_in22k_in1k_512
  data_files:
  - split: train
    path: train/convnextv2_huge.fcmae_ft_in22k_in1k_512/*.parquet
  - split: validation
    path: validation/convnextv2_huge.fcmae_ft_in22k_in1k_512/*.parquet
- config_name: convnextv2_large.fcmae
  data_files:
  - split: train
    path: train/convnextv2_large.fcmae/*.parquet
  - split: validation
    path: validation/convnextv2_large.fcmae/*.parquet
- config_name: convnextv2_large.fcmae_ft_in1k
  data_files:
  - split: train
    path: train/convnextv2_large.fcmae_ft_in1k/*.parquet
  - split: validation
    path: validation/convnextv2_large.fcmae_ft_in1k/*.parquet
- config_name: convnextv2_large.fcmae_ft_in22k_in1k
  data_files:
  - split: train
    path: train/convnextv2_large.fcmae_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/convnextv2_large.fcmae_ft_in22k_in1k/*.parquet
- config_name: convnextv2_large.fcmae_ft_in22k_in1k_384
  data_files:
  - split: train
    path: train/convnextv2_large.fcmae_ft_in22k_in1k_384/*.parquet
  - split: validation
    path: validation/convnextv2_large.fcmae_ft_in22k_in1k_384/*.parquet
- config_name: convnextv2_nano.fcmae
  data_files:
  - split: train
    path: train/convnextv2_nano.fcmae/*.parquet
  - split: validation
    path: validation/convnextv2_nano.fcmae/*.parquet
- config_name: convnextv2_nano.fcmae_ft_in1k
  data_files:
  - split: train
    path: train/convnextv2_nano.fcmae_ft_in1k/*.parquet
  - split: validation
    path: validation/convnextv2_nano.fcmae_ft_in1k/*.parquet
- config_name: convnextv2_nano.fcmae_ft_in22k_in1k
  data_files:
  - split: train
    path: train/convnextv2_nano.fcmae_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/convnextv2_nano.fcmae_ft_in22k_in1k/*.parquet
- config_name: convnextv2_nano.fcmae_ft_in22k_in1k_384
  data_files:
  - split: train
    path: train/convnextv2_nano.fcmae_ft_in22k_in1k_384/*.parquet
  - split: validation
    path: validation/convnextv2_nano.fcmae_ft_in22k_in1k_384/*.parquet
- config_name: convnextv2_pico.fcmae
  data_files:
  - split: train
    path: train/convnextv2_pico.fcmae/*.parquet
  - split: validation
    path: validation/convnextv2_pico.fcmae/*.parquet
- config_name: convnextv2_pico.fcmae_ft_in1k
  data_files:
  - split: train
    path: train/convnextv2_pico.fcmae_ft_in1k/*.parquet
  - split: validation
    path: validation/convnextv2_pico.fcmae_ft_in1k/*.parquet
- config_name: convnextv2_tiny.fcmae
  data_files:
  - split: train
    path: train/convnextv2_tiny.fcmae/*.parquet
  - split: validation
    path: validation/convnextv2_tiny.fcmae/*.parquet
- config_name: convnextv2_tiny.fcmae_ft_in1k
  data_files:
  - split: train
    path: train/convnextv2_tiny.fcmae_ft_in1k/*.parquet
  - split: validation
    path: validation/convnextv2_tiny.fcmae_ft_in1k/*.parquet
- config_name: convnextv2_tiny.fcmae_ft_in22k_in1k
  data_files:
  - split: train
    path: train/convnextv2_tiny.fcmae_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/convnextv2_tiny.fcmae_ft_in22k_in1k/*.parquet
- config_name: convnextv2_tiny.fcmae_ft_in22k_in1k_384
  data_files:
  - split: train
    path: train/convnextv2_tiny.fcmae_ft_in22k_in1k_384/*.parquet
  - split: validation
    path: validation/convnextv2_tiny.fcmae_ft_in22k_in1k_384/*.parquet
- config_name: crossvit_15_240.in1k
  data_files:
  - split: train
    path: train/crossvit_15_240.in1k/*.parquet
  - split: validation
    path: validation/crossvit_15_240.in1k/*.parquet
- config_name: crossvit_15_dagger_240.in1k
  data_files:
  - split: train
    path: train/crossvit_15_dagger_240.in1k/*.parquet
  - split: validation
    path: validation/crossvit_15_dagger_240.in1k/*.parquet
- config_name: crossvit_15_dagger_408.in1k
  data_files:
  - split: train
    path: train/crossvit_15_dagger_408.in1k/*.parquet
  - split: validation
    path: validation/crossvit_15_dagger_408.in1k/*.parquet
- config_name: crossvit_18_240.in1k
  data_files:
  - split: train
    path: train/crossvit_18_240.in1k/*.parquet
  - split: validation
    path: validation/crossvit_18_240.in1k/*.parquet
- config_name: crossvit_18_dagger_240.in1k
  data_files:
  - split: train
    path: train/crossvit_18_dagger_240.in1k/*.parquet
  - split: validation
    path: validation/crossvit_18_dagger_240.in1k/*.parquet
- config_name: crossvit_18_dagger_408.in1k
  data_files:
  - split: train
    path: train/crossvit_18_dagger_408.in1k/*.parquet
  - split: validation
    path: validation/crossvit_18_dagger_408.in1k/*.parquet
- config_name: crossvit_9_240.in1k
  data_files:
  - split: train
    path: train/crossvit_9_240.in1k/*.parquet
  - split: validation
    path: validation/crossvit_9_240.in1k/*.parquet
- config_name: crossvit_9_dagger_240.in1k
  data_files:
  - split: train
    path: train/crossvit_9_dagger_240.in1k/*.parquet
  - split: validation
    path: validation/crossvit_9_dagger_240.in1k/*.parquet
- config_name: crossvit_base_240.in1k
  data_files:
  - split: train
    path: train/crossvit_base_240.in1k/*.parquet
  - split: validation
    path: validation/crossvit_base_240.in1k/*.parquet
- config_name: crossvit_small_240.in1k
  data_files:
  - split: train
    path: train/crossvit_small_240.in1k/*.parquet
  - split: validation
    path: validation/crossvit_small_240.in1k/*.parquet
- config_name: crossvit_tiny_240.in1k
  data_files:
  - split: train
    path: train/crossvit_tiny_240.in1k/*.parquet
  - split: validation
    path: validation/crossvit_tiny_240.in1k/*.parquet
- config_name: cs3darknet_focus_l.c2ns_in1k
  data_files:
  - split: train
    path: train/cs3darknet_focus_l.c2ns_in1k/*.parquet
  - split: validation
    path: validation/cs3darknet_focus_l.c2ns_in1k/*.parquet
- config_name: cs3darknet_focus_m.c2ns_in1k
  data_files:
  - split: train
    path: train/cs3darknet_focus_m.c2ns_in1k/*.parquet
  - split: validation
    path: validation/cs3darknet_focus_m.c2ns_in1k/*.parquet
- config_name: cs3darknet_focus_s.ra4_e3600_r256_in1k
  data_files:
  - split: train
    path: train/cs3darknet_focus_s.ra4_e3600_r256_in1k/*.parquet
  - split: validation
    path: validation/cs3darknet_focus_s.ra4_e3600_r256_in1k/*.parquet
- config_name: cs3darknet_l.c2ns_in1k
  data_files:
  - split: train
    path: train/cs3darknet_l.c2ns_in1k/*.parquet
  - split: validation
    path: validation/cs3darknet_l.c2ns_in1k/*.parquet
- config_name: cs3darknet_m.c2ns_in1k
  data_files:
  - split: train
    path: train/cs3darknet_m.c2ns_in1k/*.parquet
  - split: validation
    path: validation/cs3darknet_m.c2ns_in1k/*.parquet
- config_name: cs3darknet_x.c2ns_in1k
  data_files:
  - split: train
    path: train/cs3darknet_x.c2ns_in1k/*.parquet
  - split: validation
    path: validation/cs3darknet_x.c2ns_in1k/*.parquet
- config_name: cs3edgenet_x.c2_in1k
  data_files:
  - split: train
    path: train/cs3edgenet_x.c2_in1k/*.parquet
  - split: validation
    path: validation/cs3edgenet_x.c2_in1k/*.parquet
- config_name: cs3se_edgenet_x.c2ns_in1k
  data_files:
  - split: train
    path: train/cs3se_edgenet_x.c2ns_in1k/*.parquet
  - split: validation
    path: validation/cs3se_edgenet_x.c2ns_in1k/*.parquet
- config_name: cs3sedarknet_l.c2ns_in1k
  data_files:
  - split: train
    path: train/cs3sedarknet_l.c2ns_in1k/*.parquet
  - split: validation
    path: validation/cs3sedarknet_l.c2ns_in1k/*.parquet
- config_name: cs3sedarknet_x.c2ns_in1k
  data_files:
  - split: train
    path: train/cs3sedarknet_x.c2ns_in1k/*.parquet
  - split: validation
    path: validation/cs3sedarknet_x.c2ns_in1k/*.parquet
- config_name: csatv2.r512_in1k
  data_files:
  - split: train
    path: train/csatv2.r512_in1k/*.parquet
  - split: validation
    path: validation/csatv2.r512_in1k/*.parquet
- config_name: csatv2_21m.sw_r512_in1k
  data_files:
  - split: train
    path: train/csatv2_21m.sw_r512_in1k/*.parquet
  - split: validation
    path: validation/csatv2_21m.sw_r512_in1k/*.parquet
- config_name: csatv2_21m.sw_r640_in1k
  data_files:
  - split: train
    path: train/csatv2_21m.sw_r640_in1k/*.parquet
  - split: validation
    path: validation/csatv2_21m.sw_r640_in1k/*.parquet
- config_name: cspdarknet53.ra_in1k
  data_files:
  - split: train
    path: train/cspdarknet53.ra_in1k/*.parquet
  - split: validation
    path: validation/cspdarknet53.ra_in1k/*.parquet
- config_name: cspresnet50.ra_in1k
  data_files:
  - split: train
    path: train/cspresnet50.ra_in1k/*.parquet
  - split: validation
    path: validation/cspresnet50.ra_in1k/*.parquet
- config_name: cspresnext50.ra_in1k
  data_files:
  - split: train
    path: train/cspresnext50.ra_in1k/*.parquet
  - split: validation
    path: validation/cspresnext50.ra_in1k/*.parquet
- config_name: darknet53.c2ns_in1k
  data_files:
  - split: train
    path: train/darknet53.c2ns_in1k/*.parquet
  - split: validation
    path: validation/darknet53.c2ns_in1k/*.parquet
- config_name: darknetaa53.c2ns_in1k
  data_files:
  - split: train
    path: train/darknetaa53.c2ns_in1k/*.parquet
  - split: validation
    path: validation/darknetaa53.c2ns_in1k/*.parquet
- config_name: davit_base.msft_in1k
  data_files:
  - split: train
    path: train/davit_base.msft_in1k/*.parquet
  - split: validation
    path: validation/davit_base.msft_in1k/*.parquet
- config_name: davit_base_fl.msft_florence2
  data_files:
  - split: train
    path: train/davit_base_fl.msft_florence2/*.parquet
  - split: validation
    path: validation/davit_base_fl.msft_florence2/*.parquet
- config_name: davit_huge_fl.msft_florence2
  data_files:
  - split: train
    path: train/davit_huge_fl.msft_florence2/*.parquet
  - split: validation
    path: validation/davit_huge_fl.msft_florence2/*.parquet
- config_name: davit_small.msft_in1k
  data_files:
  - split: train
    path: train/davit_small.msft_in1k/*.parquet
  - split: validation
    path: validation/davit_small.msft_in1k/*.parquet
- config_name: davit_tiny.msft_in1k
  data_files:
  - split: train
    path: train/davit_tiny.msft_in1k/*.parquet
  - split: validation
    path: validation/davit_tiny.msft_in1k/*.parquet
- config_name: deit3_base_patch16_224.fb_in1k
  data_files:
  - split: train
    path: train/deit3_base_patch16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/deit3_base_patch16_224.fb_in1k/*.parquet
- config_name: deit3_base_patch16_224.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/deit3_base_patch16_224.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/deit3_base_patch16_224.fb_in22k_ft_in1k/*.parquet
- config_name: deit3_base_patch16_384.fb_in1k
  data_files:
  - split: train
    path: train/deit3_base_patch16_384.fb_in1k/*.parquet
  - split: validation
    path: validation/deit3_base_patch16_384.fb_in1k/*.parquet
- config_name: deit3_base_patch16_384.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/deit3_base_patch16_384.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/deit3_base_patch16_384.fb_in22k_ft_in1k/*.parquet
- config_name: deit3_huge_patch14_224.fb_in1k
  data_files:
  - split: train
    path: train/deit3_huge_patch14_224.fb_in1k/*.parquet
  - split: validation
    path: validation/deit3_huge_patch14_224.fb_in1k/*.parquet
- config_name: deit3_huge_patch14_224.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/deit3_huge_patch14_224.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/deit3_huge_patch14_224.fb_in22k_ft_in1k/*.parquet
- config_name: deit3_large_patch16_224.fb_in1k
  data_files:
  - split: train
    path: train/deit3_large_patch16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/deit3_large_patch16_224.fb_in1k/*.parquet
- config_name: deit3_large_patch16_224.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/deit3_large_patch16_224.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/deit3_large_patch16_224.fb_in22k_ft_in1k/*.parquet
- config_name: deit3_large_patch16_384.fb_in1k
  data_files:
  - split: train
    path: train/deit3_large_patch16_384.fb_in1k/*.parquet
  - split: validation
    path: validation/deit3_large_patch16_384.fb_in1k/*.parquet
- config_name: deit3_large_patch16_384.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/deit3_large_patch16_384.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/deit3_large_patch16_384.fb_in22k_ft_in1k/*.parquet
- config_name: deit3_medium_patch16_224.fb_in1k
  data_files:
  - split: train
    path: train/deit3_medium_patch16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/deit3_medium_patch16_224.fb_in1k/*.parquet
- config_name: deit3_medium_patch16_224.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/deit3_medium_patch16_224.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/deit3_medium_patch16_224.fb_in22k_ft_in1k/*.parquet
- config_name: deit3_small_patch16_224.fb_in1k
  data_files:
  - split: train
    path: train/deit3_small_patch16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/deit3_small_patch16_224.fb_in1k/*.parquet
- config_name: deit3_small_patch16_224.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/deit3_small_patch16_224.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/deit3_small_patch16_224.fb_in22k_ft_in1k/*.parquet
- config_name: deit3_small_patch16_384.fb_in1k
  data_files:
  - split: train
    path: train/deit3_small_patch16_384.fb_in1k/*.parquet
  - split: validation
    path: validation/deit3_small_patch16_384.fb_in1k/*.parquet
- config_name: deit3_small_patch16_384.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/deit3_small_patch16_384.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/deit3_small_patch16_384.fb_in22k_ft_in1k/*.parquet
- config_name: deit_base_distilled_patch16_224.fb_in1k
  data_files:
  - split: train
    path: train/deit_base_distilled_patch16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/deit_base_distilled_patch16_224.fb_in1k/*.parquet
- config_name: deit_base_distilled_patch16_384.fb_in1k
  data_files:
  - split: train
    path: train/deit_base_distilled_patch16_384.fb_in1k/*.parquet
  - split: validation
    path: validation/deit_base_distilled_patch16_384.fb_in1k/*.parquet
- config_name: deit_base_patch16_224.fb_in1k
  data_files:
  - split: train
    path: train/deit_base_patch16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/deit_base_patch16_224.fb_in1k/*.parquet
- config_name: deit_base_patch16_384.fb_in1k
  data_files:
  - split: train
    path: train/deit_base_patch16_384.fb_in1k/*.parquet
  - split: validation
    path: validation/deit_base_patch16_384.fb_in1k/*.parquet
- config_name: deit_small_distilled_patch16_224.fb_in1k
  data_files:
  - split: train
    path: train/deit_small_distilled_patch16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/deit_small_distilled_patch16_224.fb_in1k/*.parquet
- config_name: deit_small_patch16_224.fb_in1k
  data_files:
  - split: train
    path: train/deit_small_patch16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/deit_small_patch16_224.fb_in1k/*.parquet
- config_name: deit_tiny_distilled_patch16_224.fb_in1k
  data_files:
  - split: train
    path: train/deit_tiny_distilled_patch16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/deit_tiny_distilled_patch16_224.fb_in1k/*.parquet
- config_name: deit_tiny_patch16_224.fb_in1k
  data_files:
  - split: train
    path: train/deit_tiny_patch16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/deit_tiny_patch16_224.fb_in1k/*.parquet
- config_name: densenet121.ra_in1k
  data_files:
  - split: train
    path: train/densenet121.ra_in1k/*.parquet
  - split: validation
    path: validation/densenet121.ra_in1k/*.parquet
- config_name: densenet121.tv_in1k
  data_files:
  - split: train
    path: train/densenet121.tv_in1k/*.parquet
  - split: validation
    path: validation/densenet121.tv_in1k/*.parquet
- config_name: densenet161.tv_in1k
  data_files:
  - split: train
    path: train/densenet161.tv_in1k/*.parquet
  - split: validation
    path: validation/densenet161.tv_in1k/*.parquet
- config_name: densenet169.tv_in1k
  data_files:
  - split: train
    path: train/densenet169.tv_in1k/*.parquet
  - split: validation
    path: validation/densenet169.tv_in1k/*.parquet
- config_name: densenet201.tv_in1k
  data_files:
  - split: train
    path: train/densenet201.tv_in1k/*.parquet
  - split: validation
    path: validation/densenet201.tv_in1k/*.parquet
- config_name: densenetblur121d.ra_in1k
  data_files:
  - split: train
    path: train/densenetblur121d.ra_in1k/*.parquet
  - split: validation
    path: validation/densenetblur121d.ra_in1k/*.parquet
- config_name: dla102.in1k
  data_files:
  - split: train
    path: train/dla102.in1k/*.parquet
  - split: validation
    path: validation/dla102.in1k/*.parquet
- config_name: dla102x.in1k
  data_files:
  - split: train
    path: train/dla102x.in1k/*.parquet
  - split: validation
    path: validation/dla102x.in1k/*.parquet
- config_name: dla102x2.in1k
  data_files:
  - split: train
    path: train/dla102x2.in1k/*.parquet
  - split: validation
    path: validation/dla102x2.in1k/*.parquet
- config_name: dla169.in1k
  data_files:
  - split: train
    path: train/dla169.in1k/*.parquet
  - split: validation
    path: validation/dla169.in1k/*.parquet
- config_name: dla34.in1k
  data_files:
  - split: train
    path: train/dla34.in1k/*.parquet
  - split: validation
    path: validation/dla34.in1k/*.parquet
- config_name: dla46_c.in1k
  data_files:
  - split: train
    path: train/dla46_c.in1k/*.parquet
  - split: validation
    path: validation/dla46_c.in1k/*.parquet
- config_name: dla46x_c.in1k
  data_files:
  - split: train
    path: train/dla46x_c.in1k/*.parquet
  - split: validation
    path: validation/dla46x_c.in1k/*.parquet
- config_name: dla60.in1k
  data_files:
  - split: train
    path: train/dla60.in1k/*.parquet
  - split: validation
    path: validation/dla60.in1k/*.parquet
- config_name: dla60_res2net.in1k
  data_files:
  - split: train
    path: train/dla60_res2net.in1k/*.parquet
  - split: validation
    path: validation/dla60_res2net.in1k/*.parquet
- config_name: dla60_res2next.in1k
  data_files:
  - split: train
    path: train/dla60_res2next.in1k/*.parquet
  - split: validation
    path: validation/dla60_res2next.in1k/*.parquet
- config_name: dla60x.in1k
  data_files:
  - split: train
    path: train/dla60x.in1k/*.parquet
  - split: validation
    path: validation/dla60x.in1k/*.parquet
- config_name: dla60x_c.in1k
  data_files:
  - split: train
    path: train/dla60x_c.in1k/*.parquet
  - split: validation
    path: validation/dla60x_c.in1k/*.parquet
- config_name: dm_nfnet_f0.dm_in1k
  data_files:
  - split: train
    path: train/dm_nfnet_f0.dm_in1k/*.parquet
  - split: validation
    path: validation/dm_nfnet_f0.dm_in1k/*.parquet
- config_name: dm_nfnet_f1.dm_in1k
  data_files:
  - split: train
    path: train/dm_nfnet_f1.dm_in1k/*.parquet
  - split: validation
    path: validation/dm_nfnet_f1.dm_in1k/*.parquet
- config_name: dm_nfnet_f2.dm_in1k
  data_files:
  - split: train
    path: train/dm_nfnet_f2.dm_in1k/*.parquet
  - split: validation
    path: validation/dm_nfnet_f2.dm_in1k/*.parquet
- config_name: dm_nfnet_f3.dm_in1k
  data_files:
  - split: train
    path: train/dm_nfnet_f3.dm_in1k/*.parquet
  - split: validation
    path: validation/dm_nfnet_f3.dm_in1k/*.parquet
- config_name: dm_nfnet_f4.dm_in1k
  data_files:
  - split: train
    path: train/dm_nfnet_f4.dm_in1k/*.parquet
  - split: validation
    path: validation/dm_nfnet_f4.dm_in1k/*.parquet
- config_name: dm_nfnet_f5.dm_in1k
  data_files:
  - split: train
    path: train/dm_nfnet_f5.dm_in1k/*.parquet
  - split: validation
    path: validation/dm_nfnet_f5.dm_in1k/*.parquet
- config_name: dm_nfnet_f6.dm_in1k
  data_files:
  - split: train
    path: train/dm_nfnet_f6.dm_in1k/*.parquet
  - split: validation
    path: validation/dm_nfnet_f6.dm_in1k/*.parquet
- config_name: dpn107.mx_in1k
  data_files:
  - split: train
    path: train/dpn107.mx_in1k/*.parquet
  - split: validation
    path: validation/dpn107.mx_in1k/*.parquet
- config_name: dpn131.mx_in1k
  data_files:
  - split: train
    path: train/dpn131.mx_in1k/*.parquet
  - split: validation
    path: validation/dpn131.mx_in1k/*.parquet
- config_name: dpn68.mx_in1k
  data_files:
  - split: train
    path: train/dpn68.mx_in1k/*.parquet
  - split: validation
    path: validation/dpn68.mx_in1k/*.parquet
- config_name: dpn68b.mx_in1k
  data_files:
  - split: train
    path: train/dpn68b.mx_in1k/*.parquet
  - split: validation
    path: validation/dpn68b.mx_in1k/*.parquet
- config_name: dpn68b.ra_in1k
  data_files:
  - split: train
    path: train/dpn68b.ra_in1k/*.parquet
  - split: validation
    path: validation/dpn68b.ra_in1k/*.parquet
- config_name: dpn92.mx_in1k
  data_files:
  - split: train
    path: train/dpn92.mx_in1k/*.parquet
  - split: validation
    path: validation/dpn92.mx_in1k/*.parquet
- config_name: dpn98.mx_in1k
  data_files:
  - split: train
    path: train/dpn98.mx_in1k/*.parquet
  - split: validation
    path: validation/dpn98.mx_in1k/*.parquet
- config_name: eca_botnext26ts_256.c1_in1k
  data_files:
  - split: train
    path: train/eca_botnext26ts_256.c1_in1k/*.parquet
  - split: validation
    path: validation/eca_botnext26ts_256.c1_in1k/*.parquet
- config_name: eca_halonext26ts.c1_in1k
  data_files:
  - split: train
    path: train/eca_halonext26ts.c1_in1k/*.parquet
  - split: validation
    path: validation/eca_halonext26ts.c1_in1k/*.parquet
- config_name: eca_nfnet_l0.ra2_in1k
  data_files:
  - split: train
    path: train/eca_nfnet_l0.ra2_in1k/*.parquet
  - split: validation
    path: validation/eca_nfnet_l0.ra2_in1k/*.parquet
- config_name: eca_nfnet_l1.ra2_in1k
  data_files:
  - split: train
    path: train/eca_nfnet_l1.ra2_in1k/*.parquet
  - split: validation
    path: validation/eca_nfnet_l1.ra2_in1k/*.parquet
- config_name: eca_nfnet_l2.ra3_in1k
  data_files:
  - split: train
    path: train/eca_nfnet_l2.ra3_in1k/*.parquet
  - split: validation
    path: validation/eca_nfnet_l2.ra3_in1k/*.parquet
- config_name: eca_resnet33ts.ra2_in1k
  data_files:
  - split: train
    path: train/eca_resnet33ts.ra2_in1k/*.parquet
  - split: validation
    path: validation/eca_resnet33ts.ra2_in1k/*.parquet
- config_name: eca_resnext26ts.ch_in1k
  data_files:
  - split: train
    path: train/eca_resnext26ts.ch_in1k/*.parquet
  - split: validation
    path: validation/eca_resnext26ts.ch_in1k/*.parquet
- config_name: ecaresnet101d.miil_in1k
  data_files:
  - split: train
    path: train/ecaresnet101d.miil_in1k/*.parquet
  - split: validation
    path: validation/ecaresnet101d.miil_in1k/*.parquet
- config_name: ecaresnet101d_pruned.miil_in1k
  data_files:
  - split: train
    path: train/ecaresnet101d_pruned.miil_in1k/*.parquet
  - split: validation
    path: validation/ecaresnet101d_pruned.miil_in1k/*.parquet
- config_name: ecaresnet269d.ra2_in1k
  data_files:
  - split: train
    path: train/ecaresnet269d.ra2_in1k/*.parquet
  - split: validation
    path: validation/ecaresnet269d.ra2_in1k/*.parquet
- config_name: ecaresnet26t.ra2_in1k
  data_files:
  - split: train
    path: train/ecaresnet26t.ra2_in1k/*.parquet
  - split: validation
    path: validation/ecaresnet26t.ra2_in1k/*.parquet
- config_name: ecaresnet50d.miil_in1k
  data_files:
  - split: train
    path: train/ecaresnet50d.miil_in1k/*.parquet
  - split: validation
    path: validation/ecaresnet50d.miil_in1k/*.parquet
- config_name: ecaresnet50d_pruned.miil_in1k
  data_files:
  - split: train
    path: train/ecaresnet50d_pruned.miil_in1k/*.parquet
  - split: validation
    path: validation/ecaresnet50d_pruned.miil_in1k/*.parquet
- config_name: ecaresnet50t.a1_in1k
  data_files:
  - split: train
    path: train/ecaresnet50t.a1_in1k/*.parquet
  - split: validation
    path: validation/ecaresnet50t.a1_in1k/*.parquet
- config_name: ecaresnet50t.a2_in1k
  data_files:
  - split: train
    path: train/ecaresnet50t.a2_in1k/*.parquet
  - split: validation
    path: validation/ecaresnet50t.a2_in1k/*.parquet
- config_name: ecaresnet50t.a3_in1k
  data_files:
  - split: train
    path: train/ecaresnet50t.a3_in1k/*.parquet
  - split: validation
    path: validation/ecaresnet50t.a3_in1k/*.parquet
- config_name: ecaresnet50t.ra2_in1k
  data_files:
  - split: train
    path: train/ecaresnet50t.ra2_in1k/*.parquet
  - split: validation
    path: validation/ecaresnet50t.ra2_in1k/*.parquet
- config_name: ecaresnetlight.miil_in1k
  data_files:
  - split: train
    path: train/ecaresnetlight.miil_in1k/*.parquet
  - split: validation
    path: validation/ecaresnetlight.miil_in1k/*.parquet
- config_name: edgenext_base.in21k_ft_in1k
  data_files:
  - split: train
    path: train/edgenext_base.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/edgenext_base.in21k_ft_in1k/*.parquet
- config_name: edgenext_base.usi_in1k
  data_files:
  - split: train
    path: train/edgenext_base.usi_in1k/*.parquet
  - split: validation
    path: validation/edgenext_base.usi_in1k/*.parquet
- config_name: edgenext_small.usi_in1k
  data_files:
  - split: train
    path: train/edgenext_small.usi_in1k/*.parquet
  - split: validation
    path: validation/edgenext_small.usi_in1k/*.parquet
- config_name: edgenext_small_rw.sw_in1k
  data_files:
  - split: train
    path: train/edgenext_small_rw.sw_in1k/*.parquet
  - split: validation
    path: validation/edgenext_small_rw.sw_in1k/*.parquet
- config_name: edgenext_x_small.in1k
  data_files:
  - split: train
    path: train/edgenext_x_small.in1k/*.parquet
  - split: validation
    path: validation/edgenext_x_small.in1k/*.parquet
- config_name: edgenext_xx_small.in1k
  data_files:
  - split: train
    path: train/edgenext_xx_small.in1k/*.parquet
  - split: validation
    path: validation/edgenext_xx_small.in1k/*.parquet
- config_name: efficientformer_l1.snap_dist_in1k
  data_files:
  - split: train
    path: train/efficientformer_l1.snap_dist_in1k/*.parquet
  - split: validation
    path: validation/efficientformer_l1.snap_dist_in1k/*.parquet
- config_name: efficientformer_l3.snap_dist_in1k
  data_files:
  - split: train
    path: train/efficientformer_l3.snap_dist_in1k/*.parquet
  - split: validation
    path: validation/efficientformer_l3.snap_dist_in1k/*.parquet
- config_name: efficientformer_l7.snap_dist_in1k
  data_files:
  - split: train
    path: train/efficientformer_l7.snap_dist_in1k/*.parquet
  - split: validation
    path: validation/efficientformer_l7.snap_dist_in1k/*.parquet
- config_name: efficientformerv2_l.snap_dist_in1k
  data_files:
  - split: train
    path: train/efficientformerv2_l.snap_dist_in1k/*.parquet
  - split: validation
    path: validation/efficientformerv2_l.snap_dist_in1k/*.parquet
- config_name: efficientformerv2_s0.snap_dist_in1k
  data_files:
  - split: train
    path: train/efficientformerv2_s0.snap_dist_in1k/*.parquet
  - split: validation
    path: validation/efficientformerv2_s0.snap_dist_in1k/*.parquet
- config_name: efficientformerv2_s1.snap_dist_in1k
  data_files:
  - split: train
    path: train/efficientformerv2_s1.snap_dist_in1k/*.parquet
  - split: validation
    path: validation/efficientformerv2_s1.snap_dist_in1k/*.parquet
- config_name: efficientformerv2_s2.snap_dist_in1k
  data_files:
  - split: train
    path: train/efficientformerv2_s2.snap_dist_in1k/*.parquet
  - split: validation
    path: validation/efficientformerv2_s2.snap_dist_in1k/*.parquet
- config_name: efficientnet_b0.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/efficientnet_b0.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_b0.ra4_e3600_r224_in1k/*.parquet
- config_name: efficientnet_b0.ra_in1k
  data_files:
  - split: train
    path: train/efficientnet_b0.ra_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_b0.ra_in1k/*.parquet
- config_name: efficientnet_b1.ft_in1k
  data_files:
  - split: train
    path: train/efficientnet_b1.ft_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_b1.ft_in1k/*.parquet
- config_name: efficientnet_b1.ra4_e3600_r240_in1k
  data_files:
  - split: train
    path: train/efficientnet_b1.ra4_e3600_r240_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_b1.ra4_e3600_r240_in1k/*.parquet
- config_name: efficientnet_b1_pruned.in1k
  data_files:
  - split: train
    path: train/efficientnet_b1_pruned.in1k/*.parquet
  - split: validation
    path: validation/efficientnet_b1_pruned.in1k/*.parquet
- config_name: efficientnet_b2.ra_in1k
  data_files:
  - split: train
    path: train/efficientnet_b2.ra_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_b2.ra_in1k/*.parquet
- config_name: efficientnet_b2_pruned.in1k
  data_files:
  - split: train
    path: train/efficientnet_b2_pruned.in1k/*.parquet
  - split: validation
    path: validation/efficientnet_b2_pruned.in1k/*.parquet
- config_name: efficientnet_b3.ra2_in1k
  data_files:
  - split: train
    path: train/efficientnet_b3.ra2_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_b3.ra2_in1k/*.parquet
- config_name: efficientnet_b3_pruned.in1k
  data_files:
  - split: train
    path: train/efficientnet_b3_pruned.in1k/*.parquet
  - split: validation
    path: validation/efficientnet_b3_pruned.in1k/*.parquet
- config_name: efficientnet_b4.ra2_in1k
  data_files:
  - split: train
    path: train/efficientnet_b4.ra2_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_b4.ra2_in1k/*.parquet
- config_name: efficientnet_b5.sw_in12k
  data_files:
  - split: train
    path: train/efficientnet_b5.sw_in12k/*.parquet
  - split: validation
    path: validation/efficientnet_b5.sw_in12k/*.parquet
- config_name: efficientnet_b5.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/efficientnet_b5.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_b5.sw_in12k_ft_in1k/*.parquet
- config_name: efficientnet_el.ra_in1k
  data_files:
  - split: train
    path: train/efficientnet_el.ra_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_el.ra_in1k/*.parquet
- config_name: efficientnet_el_pruned.in1k
  data_files:
  - split: train
    path: train/efficientnet_el_pruned.in1k/*.parquet
  - split: validation
    path: validation/efficientnet_el_pruned.in1k/*.parquet
- config_name: efficientnet_em.ra2_in1k
  data_files:
  - split: train
    path: train/efficientnet_em.ra2_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_em.ra2_in1k/*.parquet
- config_name: efficientnet_es.ra_in1k
  data_files:
  - split: train
    path: train/efficientnet_es.ra_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_es.ra_in1k/*.parquet
- config_name: efficientnet_es_pruned.in1k
  data_files:
  - split: train
    path: train/efficientnet_es_pruned.in1k/*.parquet
  - split: validation
    path: validation/efficientnet_es_pruned.in1k/*.parquet
- config_name: efficientnet_h_b5.sw_r448_e450_in1k
  data_files:
  - split: train
    path: train/efficientnet_h_b5.sw_r448_e450_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_h_b5.sw_r448_e450_in1k/*.parquet
- config_name: efficientnet_lite0.ra_in1k
  data_files:
  - split: train
    path: train/efficientnet_lite0.ra_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_lite0.ra_in1k/*.parquet
- config_name: efficientnet_x_b5.sw_r448_e450_in1k
  data_files:
  - split: train
    path: train/efficientnet_x_b5.sw_r448_e450_in1k/*.parquet
  - split: validation
    path: validation/efficientnet_x_b5.sw_r448_e450_in1k/*.parquet
- config_name: efficientnetv2_rw_m.agc_in1k
  data_files:
  - split: train
    path: train/efficientnetv2_rw_m.agc_in1k/*.parquet
  - split: validation
    path: validation/efficientnetv2_rw_m.agc_in1k/*.parquet
- config_name: efficientnetv2_rw_s.ra2_in1k
  data_files:
  - split: train
    path: train/efficientnetv2_rw_s.ra2_in1k/*.parquet
  - split: validation
    path: validation/efficientnetv2_rw_s.ra2_in1k/*.parquet
- config_name: efficientnetv2_rw_t.ra2_in1k
  data_files:
  - split: train
    path: train/efficientnetv2_rw_t.ra2_in1k/*.parquet
  - split: validation
    path: validation/efficientnetv2_rw_t.ra2_in1k/*.parquet
- config_name: efficientvit_b0.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_b0.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_b0.r224_in1k/*.parquet
- config_name: efficientvit_b1.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_b1.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_b1.r224_in1k/*.parquet
- config_name: efficientvit_b1.r256_in1k
  data_files:
  - split: train
    path: train/efficientvit_b1.r256_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_b1.r256_in1k/*.parquet
- config_name: efficientvit_b1.r288_in1k
  data_files:
  - split: train
    path: train/efficientvit_b1.r288_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_b1.r288_in1k/*.parquet
- config_name: efficientvit_b2.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_b2.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_b2.r224_in1k/*.parquet
- config_name: efficientvit_b2.r256_in1k
  data_files:
  - split: train
    path: train/efficientvit_b2.r256_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_b2.r256_in1k/*.parquet
- config_name: efficientvit_b2.r288_in1k
  data_files:
  - split: train
    path: train/efficientvit_b2.r288_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_b2.r288_in1k/*.parquet
- config_name: efficientvit_b3.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_b3.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_b3.r224_in1k/*.parquet
- config_name: efficientvit_b3.r256_in1k
  data_files:
  - split: train
    path: train/efficientvit_b3.r256_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_b3.r256_in1k/*.parquet
- config_name: efficientvit_b3.r288_in1k
  data_files:
  - split: train
    path: train/efficientvit_b3.r288_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_b3.r288_in1k/*.parquet
- config_name: efficientvit_l1.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_l1.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_l1.r224_in1k/*.parquet
- config_name: efficientvit_l2.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_l2.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_l2.r224_in1k/*.parquet
- config_name: efficientvit_l2.r256_in1k
  data_files:
  - split: train
    path: train/efficientvit_l2.r256_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_l2.r256_in1k/*.parquet
- config_name: efficientvit_l2.r288_in1k
  data_files:
  - split: train
    path: train/efficientvit_l2.r288_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_l2.r288_in1k/*.parquet
- config_name: efficientvit_l2.r384_in1k
  data_files:
  - split: train
    path: train/efficientvit_l2.r384_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_l2.r384_in1k/*.parquet
- config_name: efficientvit_l3.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_l3.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_l3.r224_in1k/*.parquet
- config_name: efficientvit_l3.r256_in1k
  data_files:
  - split: train
    path: train/efficientvit_l3.r256_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_l3.r256_in1k/*.parquet
- config_name: efficientvit_l3.r320_in1k
  data_files:
  - split: train
    path: train/efficientvit_l3.r320_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_l3.r320_in1k/*.parquet
- config_name: efficientvit_l3.r384_in1k
  data_files:
  - split: train
    path: train/efficientvit_l3.r384_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_l3.r384_in1k/*.parquet
- config_name: efficientvit_m0.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_m0.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_m0.r224_in1k/*.parquet
- config_name: efficientvit_m1.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_m1.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_m1.r224_in1k/*.parquet
- config_name: efficientvit_m2.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_m2.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_m2.r224_in1k/*.parquet
- config_name: efficientvit_m3.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_m3.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_m3.r224_in1k/*.parquet
- config_name: efficientvit_m4.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_m4.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_m4.r224_in1k/*.parquet
- config_name: efficientvit_m5.r224_in1k
  data_files:
  - split: train
    path: train/efficientvit_m5.r224_in1k/*.parquet
  - split: validation
    path: validation/efficientvit_m5.r224_in1k/*.parquet
- config_name: ese_vovnet19b_dw.ra_in1k
  data_files:
  - split: train
    path: train/ese_vovnet19b_dw.ra_in1k/*.parquet
  - split: validation
    path: validation/ese_vovnet19b_dw.ra_in1k/*.parquet
- config_name: ese_vovnet39b.ra_in1k
  data_files:
  - split: train
    path: train/ese_vovnet39b.ra_in1k/*.parquet
  - split: validation
    path: validation/ese_vovnet39b.ra_in1k/*.parquet
- config_name: ese_vovnet57b.ra4_e3600_r256_in1k
  data_files:
  - split: train
    path: train/ese_vovnet57b.ra4_e3600_r256_in1k/*.parquet
  - split: validation
    path: validation/ese_vovnet57b.ra4_e3600_r256_in1k/*.parquet
- config_name: eva02_base_patch14_224.mim_in22k
  data_files:
  - split: train
    path: train/eva02_base_patch14_224.mim_in22k/*.parquet
  - split: validation
    path: validation/eva02_base_patch14_224.mim_in22k/*.parquet
- config_name: eva02_base_patch14_448.mim_in22k_ft_in1k
  data_files:
  - split: train
    path: train/eva02_base_patch14_448.mim_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/eva02_base_patch14_448.mim_in22k_ft_in1k/*.parquet
- config_name: eva02_base_patch14_448.mim_in22k_ft_in22k
  data_files:
  - split: train
    path: train/eva02_base_patch14_448.mim_in22k_ft_in22k/*.parquet
  - split: validation
    path: validation/eva02_base_patch14_448.mim_in22k_ft_in22k/*.parquet
- config_name: eva02_base_patch14_448.mim_in22k_ft_in22k_in1k
  data_files:
  - split: train
    path: train/eva02_base_patch14_448.mim_in22k_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/eva02_base_patch14_448.mim_in22k_ft_in22k_in1k/*.parquet
- config_name: eva02_base_patch16_clip_224.merged2b
  data_files:
  - split: train
    path: train/eva02_base_patch16_clip_224.merged2b/*.parquet
  - split: validation
    path: validation/eva02_base_patch16_clip_224.merged2b/*.parquet
- config_name: eva02_enormous_patch14_clip_224.laion2b
  data_files:
  - split: train
    path: train/eva02_enormous_patch14_clip_224.laion2b/*.parquet
  - split: validation
    path: validation/eva02_enormous_patch14_clip_224.laion2b/*.parquet
- config_name: eva02_enormous_patch14_clip_224.laion2b_plus
  data_files:
  - split: train
    path: train/eva02_enormous_patch14_clip_224.laion2b_plus/*.parquet
  - split: validation
    path: validation/eva02_enormous_patch14_clip_224.laion2b_plus/*.parquet
- config_name: eva02_large_patch14_224.mim_in22k
  data_files:
  - split: train
    path: train/eva02_large_patch14_224.mim_in22k/*.parquet
  - split: validation
    path: validation/eva02_large_patch14_224.mim_in22k/*.parquet
- config_name: eva02_large_patch14_224.mim_m38m
  data_files:
  - split: train
    path: train/eva02_large_patch14_224.mim_m38m/*.parquet
  - split: validation
    path: validation/eva02_large_patch14_224.mim_m38m/*.parquet
- config_name: eva02_large_patch14_448.mim_in22k_ft_in1k
  data_files:
  - split: train
    path: train/eva02_large_patch14_448.mim_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/eva02_large_patch14_448.mim_in22k_ft_in1k/*.parquet
- config_name: eva02_large_patch14_448.mim_in22k_ft_in22k
  data_files:
  - split: train
    path: train/eva02_large_patch14_448.mim_in22k_ft_in22k/*.parquet
  - split: validation
    path: validation/eva02_large_patch14_448.mim_in22k_ft_in22k/*.parquet
- config_name: eva02_large_patch14_448.mim_in22k_ft_in22k_in1k
  data_files:
  - split: train
    path: train/eva02_large_patch14_448.mim_in22k_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/eva02_large_patch14_448.mim_in22k_ft_in22k_in1k/*.parquet
- config_name: eva02_large_patch14_448.mim_m38m_ft_in1k
  data_files:
  - split: train
    path: train/eva02_large_patch14_448.mim_m38m_ft_in1k/*.parquet
  - split: validation
    path: validation/eva02_large_patch14_448.mim_m38m_ft_in1k/*.parquet
- config_name: eva02_large_patch14_448.mim_m38m_ft_in22k
  data_files:
  - split: train
    path: train/eva02_large_patch14_448.mim_m38m_ft_in22k/*.parquet
  - split: validation
    path: validation/eva02_large_patch14_448.mim_m38m_ft_in22k/*.parquet
- config_name: eva02_large_patch14_448.mim_m38m_ft_in22k_in1k
  data_files:
  - split: train
    path: train/eva02_large_patch14_448.mim_m38m_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/eva02_large_patch14_448.mim_m38m_ft_in22k_in1k/*.parquet
- config_name: eva02_large_patch14_clip_224.merged2b
  data_files:
  - split: train
    path: train/eva02_large_patch14_clip_224.merged2b/*.parquet
  - split: validation
    path: validation/eva02_large_patch14_clip_224.merged2b/*.parquet
- config_name: eva02_large_patch14_clip_336.merged2b
  data_files:
  - split: train
    path: train/eva02_large_patch14_clip_336.merged2b/*.parquet
  - split: validation
    path: validation/eva02_large_patch14_clip_336.merged2b/*.parquet
- config_name: eva02_small_patch14_224.mim_in22k
  data_files:
  - split: train
    path: train/eva02_small_patch14_224.mim_in22k/*.parquet
  - split: validation
    path: validation/eva02_small_patch14_224.mim_in22k/*.parquet
- config_name: eva02_small_patch14_336.mim_in22k_ft_in1k
  data_files:
  - split: train
    path: train/eva02_small_patch14_336.mim_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/eva02_small_patch14_336.mim_in22k_ft_in1k/*.parquet
- config_name: eva02_tiny_patch14_224.mim_in22k
  data_files:
  - split: train
    path: train/eva02_tiny_patch14_224.mim_in22k/*.parquet
  - split: validation
    path: validation/eva02_tiny_patch14_224.mim_in22k/*.parquet
- config_name: eva02_tiny_patch14_336.mim_in22k_ft_in1k
  data_files:
  - split: train
    path: train/eva02_tiny_patch14_336.mim_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/eva02_tiny_patch14_336.mim_in22k_ft_in1k/*.parquet
- config_name: eva_giant_patch14_224.clip_ft_in1k
  data_files:
  - split: train
    path: train/eva_giant_patch14_224.clip_ft_in1k/*.parquet
  - split: validation
    path: validation/eva_giant_patch14_224.clip_ft_in1k/*.parquet
- config_name: eva_giant_patch14_336.clip_ft_in1k
  data_files:
  - split: train
    path: train/eva_giant_patch14_336.clip_ft_in1k/*.parquet
  - split: validation
    path: validation/eva_giant_patch14_336.clip_ft_in1k/*.parquet
- config_name: eva_giant_patch14_336.m30m_ft_in22k_in1k
  data_files:
  - split: train
    path: train/eva_giant_patch14_336.m30m_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/eva_giant_patch14_336.m30m_ft_in22k_in1k/*.parquet
- config_name: eva_giant_patch14_560.m30m_ft_in22k_in1k
  data_files:
  - split: train
    path: train/eva_giant_patch14_560.m30m_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/eva_giant_patch14_560.m30m_ft_in22k_in1k/*.parquet
- config_name: eva_giant_patch14_clip_224.laion400m
  data_files:
  - split: train
    path: train/eva_giant_patch14_clip_224.laion400m/*.parquet
  - split: validation
    path: validation/eva_giant_patch14_clip_224.laion400m/*.parquet
- config_name: eva_giant_patch14_clip_224.merged2b
  data_files:
  - split: train
    path: train/eva_giant_patch14_clip_224.merged2b/*.parquet
  - split: validation
    path: validation/eva_giant_patch14_clip_224.merged2b/*.parquet
- config_name: eva_large_patch14_196.in22k_ft_in1k
  data_files:
  - split: train
    path: train/eva_large_patch14_196.in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/eva_large_patch14_196.in22k_ft_in1k/*.parquet
- config_name: eva_large_patch14_196.in22k_ft_in22k_in1k
  data_files:
  - split: train
    path: train/eva_large_patch14_196.in22k_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/eva_large_patch14_196.in22k_ft_in22k_in1k/*.parquet
- config_name: eva_large_patch14_336.in22k_ft_in1k
  data_files:
  - split: train
    path: train/eva_large_patch14_336.in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/eva_large_patch14_336.in22k_ft_in1k/*.parquet
- config_name: eva_large_patch14_336.in22k_ft_in22k_in1k
  data_files:
  - split: train
    path: train/eva_large_patch14_336.in22k_ft_in22k_in1k/*.parquet
  - split: validation
    path: validation/eva_large_patch14_336.in22k_ft_in22k_in1k/*.parquet
- config_name: fasternet_l.in1k
  data_files:
  - split: train
    path: train/fasternet_l.in1k/*.parquet
  - split: validation
    path: validation/fasternet_l.in1k/*.parquet
- config_name: fasternet_m.in1k
  data_files:
  - split: train
    path: train/fasternet_m.in1k/*.parquet
  - split: validation
    path: validation/fasternet_m.in1k/*.parquet
- config_name: fasternet_s.in1k
  data_files:
  - split: train
    path: train/fasternet_s.in1k/*.parquet
  - split: validation
    path: validation/fasternet_s.in1k/*.parquet
- config_name: fasternet_t0.in1k
  data_files:
  - split: train
    path: train/fasternet_t0.in1k/*.parquet
  - split: validation
    path: validation/fasternet_t0.in1k/*.parquet
- config_name: fasternet_t1.in1k
  data_files:
  - split: train
    path: train/fasternet_t1.in1k/*.parquet
  - split: validation
    path: validation/fasternet_t1.in1k/*.parquet
- config_name: fasternet_t2.in1k
  data_files:
  - split: train
    path: train/fasternet_t2.in1k/*.parquet
  - split: validation
    path: validation/fasternet_t2.in1k/*.parquet
- config_name: fastvit_ma36.apple_dist_in1k
  data_files:
  - split: train
    path: train/fastvit_ma36.apple_dist_in1k/*.parquet
  - split: validation
    path: validation/fastvit_ma36.apple_dist_in1k/*.parquet
- config_name: fastvit_ma36.apple_in1k
  data_files:
  - split: train
    path: train/fastvit_ma36.apple_in1k/*.parquet
  - split: validation
    path: validation/fastvit_ma36.apple_in1k/*.parquet
- config_name: fastvit_mci0.apple_mclip
  data_files:
  - split: train
    path: train/fastvit_mci0.apple_mclip/*.parquet
  - split: validation
    path: validation/fastvit_mci0.apple_mclip/*.parquet
- config_name: fastvit_mci0.apple_mclip2_dfndr2b
  data_files:
  - split: train
    path: train/fastvit_mci0.apple_mclip2_dfndr2b/*.parquet
  - split: validation
    path: validation/fastvit_mci0.apple_mclip2_dfndr2b/*.parquet
- config_name: fastvit_mci1.apple_mclip
  data_files:
  - split: train
    path: train/fastvit_mci1.apple_mclip/*.parquet
  - split: validation
    path: validation/fastvit_mci1.apple_mclip/*.parquet
- config_name: fastvit_mci2.apple_mclip
  data_files:
  - split: train
    path: train/fastvit_mci2.apple_mclip/*.parquet
  - split: validation
    path: validation/fastvit_mci2.apple_mclip/*.parquet
- config_name: fastvit_mci2.apple_mclip2_dfndr2b
  data_files:
  - split: train
    path: train/fastvit_mci2.apple_mclip2_dfndr2b/*.parquet
  - split: validation
    path: validation/fastvit_mci2.apple_mclip2_dfndr2b/*.parquet
- config_name: fastvit_mci3.apple_mclip2_dfndr2b
  data_files:
  - split: train
    path: train/fastvit_mci3.apple_mclip2_dfndr2b/*.parquet
  - split: validation
    path: validation/fastvit_mci3.apple_mclip2_dfndr2b/*.parquet
- config_name: fastvit_mci4.apple_mclip2_dfndr2b
  data_files:
  - split: train
    path: train/fastvit_mci4.apple_mclip2_dfndr2b/*.parquet
  - split: validation
    path: validation/fastvit_mci4.apple_mclip2_dfndr2b/*.parquet
- config_name: fastvit_s12.apple_dist_in1k
  data_files:
  - split: train
    path: train/fastvit_s12.apple_dist_in1k/*.parquet
  - split: validation
    path: validation/fastvit_s12.apple_dist_in1k/*.parquet
- config_name: fastvit_s12.apple_in1k
  data_files:
  - split: train
    path: train/fastvit_s12.apple_in1k/*.parquet
  - split: validation
    path: validation/fastvit_s12.apple_in1k/*.parquet
- config_name: fastvit_sa12.apple_dist_in1k
  data_files:
  - split: train
    path: train/fastvit_sa12.apple_dist_in1k/*.parquet
  - split: validation
    path: validation/fastvit_sa12.apple_dist_in1k/*.parquet
- config_name: fastvit_sa12.apple_in1k
  data_files:
  - split: train
    path: train/fastvit_sa12.apple_in1k/*.parquet
  - split: validation
    path: validation/fastvit_sa12.apple_in1k/*.parquet
- config_name: fastvit_sa24.apple_dist_in1k
  data_files:
  - split: train
    path: train/fastvit_sa24.apple_dist_in1k/*.parquet
  - split: validation
    path: validation/fastvit_sa24.apple_dist_in1k/*.parquet
- config_name: fastvit_sa24.apple_in1k
  data_files:
  - split: train
    path: train/fastvit_sa24.apple_in1k/*.parquet
  - split: validation
    path: validation/fastvit_sa24.apple_in1k/*.parquet
- config_name: fastvit_sa36.apple_dist_in1k
  data_files:
  - split: train
    path: train/fastvit_sa36.apple_dist_in1k/*.parquet
  - split: validation
    path: validation/fastvit_sa36.apple_dist_in1k/*.parquet
- config_name: fastvit_sa36.apple_in1k
  data_files:
  - split: train
    path: train/fastvit_sa36.apple_in1k/*.parquet
  - split: validation
    path: validation/fastvit_sa36.apple_in1k/*.parquet
- config_name: fastvit_t12.apple_dist_in1k
  data_files:
  - split: train
    path: train/fastvit_t12.apple_dist_in1k/*.parquet
  - split: validation
    path: validation/fastvit_t12.apple_dist_in1k/*.parquet
- config_name: fastvit_t12.apple_in1k
  data_files:
  - split: train
    path: train/fastvit_t12.apple_in1k/*.parquet
  - split: validation
    path: validation/fastvit_t12.apple_in1k/*.parquet
- config_name: fastvit_t8.apple_dist_in1k
  data_files:
  - split: train
    path: train/fastvit_t8.apple_dist_in1k/*.parquet
  - split: validation
    path: validation/fastvit_t8.apple_dist_in1k/*.parquet
- config_name: fastvit_t8.apple_in1k
  data_files:
  - split: train
    path: train/fastvit_t8.apple_in1k/*.parquet
  - split: validation
    path: validation/fastvit_t8.apple_in1k/*.parquet
- config_name: fbnetc_100.rmsp_in1k
  data_files:
  - split: train
    path: train/fbnetc_100.rmsp_in1k/*.parquet
  - split: validation
    path: validation/fbnetc_100.rmsp_in1k/*.parquet
- config_name: fbnetv3_b.ra2_in1k
  data_files:
  - split: train
    path: train/fbnetv3_b.ra2_in1k/*.parquet
  - split: validation
    path: validation/fbnetv3_b.ra2_in1k/*.parquet
- config_name: fbnetv3_d.ra2_in1k
  data_files:
  - split: train
    path: train/fbnetv3_d.ra2_in1k/*.parquet
  - split: validation
    path: validation/fbnetv3_d.ra2_in1k/*.parquet
- config_name: fbnetv3_g.ra2_in1k
  data_files:
  - split: train
    path: train/fbnetv3_g.ra2_in1k/*.parquet
  - split: validation
    path: validation/fbnetv3_g.ra2_in1k/*.parquet
- config_name: flexivit_base.1000ep_in21k
  data_files:
  - split: train
    path: train/flexivit_base.1000ep_in21k/*.parquet
  - split: validation
    path: validation/flexivit_base.1000ep_in21k/*.parquet
- config_name: flexivit_base.1200ep_in1k
  data_files:
  - split: train
    path: train/flexivit_base.1200ep_in1k/*.parquet
  - split: validation
    path: validation/flexivit_base.1200ep_in1k/*.parquet
- config_name: flexivit_base.300ep_in1k
  data_files:
  - split: train
    path: train/flexivit_base.300ep_in1k/*.parquet
  - split: validation
    path: validation/flexivit_base.300ep_in1k/*.parquet
- config_name: flexivit_base.300ep_in21k
  data_files:
  - split: train
    path: train/flexivit_base.300ep_in21k/*.parquet
  - split: validation
    path: validation/flexivit_base.300ep_in21k/*.parquet
- config_name: flexivit_base.600ep_in1k
  data_files:
  - split: train
    path: train/flexivit_base.600ep_in1k/*.parquet
  - split: validation
    path: validation/flexivit_base.600ep_in1k/*.parquet
- config_name: flexivit_base.patch16_in21k
  data_files:
  - split: train
    path: train/flexivit_base.patch16_in21k/*.parquet
  - split: validation
    path: validation/flexivit_base.patch16_in21k/*.parquet
- config_name: flexivit_base.patch30_in21k
  data_files:
  - split: train
    path: train/flexivit_base.patch30_in21k/*.parquet
  - split: validation
    path: validation/flexivit_base.patch30_in21k/*.parquet
- config_name: flexivit_large.1200ep_in1k
  data_files:
  - split: train
    path: train/flexivit_large.1200ep_in1k/*.parquet
  - split: validation
    path: validation/flexivit_large.1200ep_in1k/*.parquet
- config_name: flexivit_large.300ep_in1k
  data_files:
  - split: train
    path: train/flexivit_large.300ep_in1k/*.parquet
  - split: validation
    path: validation/flexivit_large.300ep_in1k/*.parquet
- config_name: flexivit_large.600ep_in1k
  data_files:
  - split: train
    path: train/flexivit_large.600ep_in1k/*.parquet
  - split: validation
    path: validation/flexivit_large.600ep_in1k/*.parquet
- config_name: flexivit_small.1200ep_in1k
  data_files:
  - split: train
    path: train/flexivit_small.1200ep_in1k/*.parquet
  - split: validation
    path: validation/flexivit_small.1200ep_in1k/*.parquet
- config_name: flexivit_small.300ep_in1k
  data_files:
  - split: train
    path: train/flexivit_small.300ep_in1k/*.parquet
  - split: validation
    path: validation/flexivit_small.300ep_in1k/*.parquet
- config_name: flexivit_small.600ep_in1k
  data_files:
  - split: train
    path: train/flexivit_small.600ep_in1k/*.parquet
  - split: validation
    path: validation/flexivit_small.600ep_in1k/*.parquet
- config_name: focalnet_base_lrf.ms_in1k
  data_files:
  - split: train
    path: train/focalnet_base_lrf.ms_in1k/*.parquet
  - split: validation
    path: validation/focalnet_base_lrf.ms_in1k/*.parquet
- config_name: focalnet_base_srf.ms_in1k
  data_files:
  - split: train
    path: train/focalnet_base_srf.ms_in1k/*.parquet
  - split: validation
    path: validation/focalnet_base_srf.ms_in1k/*.parquet
- config_name: focalnet_huge_fl3.ms_in22k
  data_files:
  - split: train
    path: train/focalnet_huge_fl3.ms_in22k/*.parquet
  - split: validation
    path: validation/focalnet_huge_fl3.ms_in22k/*.parquet
- config_name: focalnet_huge_fl4.ms_in22k
  data_files:
  - split: train
    path: train/focalnet_huge_fl4.ms_in22k/*.parquet
  - split: validation
    path: validation/focalnet_huge_fl4.ms_in22k/*.parquet
- config_name: focalnet_large_fl3.ms_in22k
  data_files:
  - split: train
    path: train/focalnet_large_fl3.ms_in22k/*.parquet
  - split: validation
    path: validation/focalnet_large_fl3.ms_in22k/*.parquet
- config_name: focalnet_large_fl4.ms_in22k
  data_files:
  - split: train
    path: train/focalnet_large_fl4.ms_in22k/*.parquet
  - split: validation
    path: validation/focalnet_large_fl4.ms_in22k/*.parquet
- config_name: focalnet_small_lrf.ms_in1k
  data_files:
  - split: train
    path: train/focalnet_small_lrf.ms_in1k/*.parquet
  - split: validation
    path: validation/focalnet_small_lrf.ms_in1k/*.parquet
- config_name: focalnet_small_srf.ms_in1k
  data_files:
  - split: train
    path: train/focalnet_small_srf.ms_in1k/*.parquet
  - split: validation
    path: validation/focalnet_small_srf.ms_in1k/*.parquet
- config_name: focalnet_tiny_lrf.ms_in1k
  data_files:
  - split: train
    path: train/focalnet_tiny_lrf.ms_in1k/*.parquet
  - split: validation
    path: validation/focalnet_tiny_lrf.ms_in1k/*.parquet
- config_name: focalnet_tiny_srf.ms_in1k
  data_files:
  - split: train
    path: train/focalnet_tiny_srf.ms_in1k/*.parquet
  - split: validation
    path: validation/focalnet_tiny_srf.ms_in1k/*.parquet
- config_name: focalnet_xlarge_fl3.ms_in22k
  data_files:
  - split: train
    path: train/focalnet_xlarge_fl3.ms_in22k/*.parquet
  - split: validation
    path: validation/focalnet_xlarge_fl3.ms_in22k/*.parquet
- config_name: focalnet_xlarge_fl4.ms_in22k
  data_files:
  - split: train
    path: train/focalnet_xlarge_fl4.ms_in22k/*.parquet
  - split: validation
    path: validation/focalnet_xlarge_fl4.ms_in22k/*.parquet
- config_name: gc_efficientnetv2_rw_t.agc_in1k
  data_files:
  - split: train
    path: train/gc_efficientnetv2_rw_t.agc_in1k/*.parquet
  - split: validation
    path: validation/gc_efficientnetv2_rw_t.agc_in1k/*.parquet
- config_name: gcresnet33ts.ra2_in1k
  data_files:
  - split: train
    path: train/gcresnet33ts.ra2_in1k/*.parquet
  - split: validation
    path: validation/gcresnet33ts.ra2_in1k/*.parquet
- config_name: gcresnet50t.ra2_in1k
  data_files:
  - split: train
    path: train/gcresnet50t.ra2_in1k/*.parquet
  - split: validation
    path: validation/gcresnet50t.ra2_in1k/*.parquet
- config_name: gcresnext26ts.ch_in1k
  data_files:
  - split: train
    path: train/gcresnext26ts.ch_in1k/*.parquet
  - split: validation
    path: validation/gcresnext26ts.ch_in1k/*.parquet
- config_name: gcresnext50ts.ch_in1k
  data_files:
  - split: train
    path: train/gcresnext50ts.ch_in1k/*.parquet
  - split: validation
    path: validation/gcresnext50ts.ch_in1k/*.parquet
- config_name: gcvit_base.in1k
  data_files:
  - split: train
    path: train/gcvit_base.in1k/*.parquet
  - split: validation
    path: validation/gcvit_base.in1k/*.parquet
- config_name: gcvit_small.in1k
  data_files:
  - split: train
    path: train/gcvit_small.in1k/*.parquet
  - split: validation
    path: validation/gcvit_small.in1k/*.parquet
- config_name: gcvit_tiny.in1k
  data_files:
  - split: train
    path: train/gcvit_tiny.in1k/*.parquet
  - split: validation
    path: validation/gcvit_tiny.in1k/*.parquet
- config_name: gcvit_xtiny.in1k
  data_files:
  - split: train
    path: train/gcvit_xtiny.in1k/*.parquet
  - split: validation
    path: validation/gcvit_xtiny.in1k/*.parquet
- config_name: gcvit_xxtiny.in1k
  data_files:
  - split: train
    path: train/gcvit_xxtiny.in1k/*.parquet
  - split: validation
    path: validation/gcvit_xxtiny.in1k/*.parquet
- config_name: gernet_l.idstcv_in1k
  data_files:
  - split: train
    path: train/gernet_l.idstcv_in1k/*.parquet
  - split: validation
    path: validation/gernet_l.idstcv_in1k/*.parquet
- config_name: gernet_m.idstcv_in1k
  data_files:
  - split: train
    path: train/gernet_m.idstcv_in1k/*.parquet
  - split: validation
    path: validation/gernet_m.idstcv_in1k/*.parquet
- config_name: gernet_s.idstcv_in1k
  data_files:
  - split: train
    path: train/gernet_s.idstcv_in1k/*.parquet
  - split: validation
    path: validation/gernet_s.idstcv_in1k/*.parquet
- config_name: ghostnet_100.in1k
  data_files:
  - split: train
    path: train/ghostnet_100.in1k/*.parquet
  - split: validation
    path: validation/ghostnet_100.in1k/*.parquet
- config_name: ghostnetv2_100.in1k
  data_files:
  - split: train
    path: train/ghostnetv2_100.in1k/*.parquet
  - split: validation
    path: validation/ghostnetv2_100.in1k/*.parquet
- config_name: ghostnetv2_130.in1k
  data_files:
  - split: train
    path: train/ghostnetv2_130.in1k/*.parquet
  - split: validation
    path: validation/ghostnetv2_130.in1k/*.parquet
- config_name: ghostnetv2_160.in1k
  data_files:
  - split: train
    path: train/ghostnetv2_160.in1k/*.parquet
  - split: validation
    path: validation/ghostnetv2_160.in1k/*.parquet
- config_name: ghostnetv3_100.in1k
  data_files:
  - split: train
    path: train/ghostnetv3_100.in1k/*.parquet
  - split: validation
    path: validation/ghostnetv3_100.in1k/*.parquet
- config_name: gmixer_24_224.ra3_in1k
  data_files:
  - split: train
    path: train/gmixer_24_224.ra3_in1k/*.parquet
  - split: validation
    path: validation/gmixer_24_224.ra3_in1k/*.parquet
- config_name: gmlp_s16_224.ra3_in1k
  data_files:
  - split: train
    path: train/gmlp_s16_224.ra3_in1k/*.parquet
  - split: validation
    path: validation/gmlp_s16_224.ra3_in1k/*.parquet
- config_name: halo2botnet50ts_256.a1h_in1k
  data_files:
  - split: train
    path: train/halo2botnet50ts_256.a1h_in1k/*.parquet
  - split: validation
    path: validation/halo2botnet50ts_256.a1h_in1k/*.parquet
- config_name: halonet26t.a1h_in1k
  data_files:
  - split: train
    path: train/halonet26t.a1h_in1k/*.parquet
  - split: validation
    path: validation/halonet26t.a1h_in1k/*.parquet
- config_name: halonet50ts.a1h_in1k
  data_files:
  - split: train
    path: train/halonet50ts.a1h_in1k/*.parquet
  - split: validation
    path: validation/halonet50ts.a1h_in1k/*.parquet
- config_name: haloregnetz_b.ra3_in1k
  data_files:
  - split: train
    path: train/haloregnetz_b.ra3_in1k/*.parquet
  - split: validation
    path: validation/haloregnetz_b.ra3_in1k/*.parquet
- config_name: hardcorenas_a.miil_green_in1k
  data_files:
  - split: train
    path: train/hardcorenas_a.miil_green_in1k/*.parquet
  - split: validation
    path: validation/hardcorenas_a.miil_green_in1k/*.parquet
- config_name: hardcorenas_b.miil_green_in1k
  data_files:
  - split: train
    path: train/hardcorenas_b.miil_green_in1k/*.parquet
  - split: validation
    path: validation/hardcorenas_b.miil_green_in1k/*.parquet
- config_name: hardcorenas_c.miil_green_in1k
  data_files:
  - split: train
    path: train/hardcorenas_c.miil_green_in1k/*.parquet
  - split: validation
    path: validation/hardcorenas_c.miil_green_in1k/*.parquet
- config_name: hardcorenas_d.miil_green_in1k
  data_files:
  - split: train
    path: train/hardcorenas_d.miil_green_in1k/*.parquet
  - split: validation
    path: validation/hardcorenas_d.miil_green_in1k/*.parquet
- config_name: hardcorenas_e.miil_green_in1k
  data_files:
  - split: train
    path: train/hardcorenas_e.miil_green_in1k/*.parquet
  - split: validation
    path: validation/hardcorenas_e.miil_green_in1k/*.parquet
- config_name: hardcorenas_f.miil_green_in1k
  data_files:
  - split: train
    path: train/hardcorenas_f.miil_green_in1k/*.parquet
  - split: validation
    path: validation/hardcorenas_f.miil_green_in1k/*.parquet
- config_name: hgnet_base.ssld_in1k
  data_files:
  - split: train
    path: train/hgnet_base.ssld_in1k/*.parquet
  - split: validation
    path: validation/hgnet_base.ssld_in1k/*.parquet
- config_name: hgnet_small.paddle_in1k
  data_files:
  - split: train
    path: train/hgnet_small.paddle_in1k/*.parquet
  - split: validation
    path: validation/hgnet_small.paddle_in1k/*.parquet
- config_name: hgnet_small.ssld_in1k
  data_files:
  - split: train
    path: train/hgnet_small.ssld_in1k/*.parquet
  - split: validation
    path: validation/hgnet_small.ssld_in1k/*.parquet
- config_name: hgnet_tiny.paddle_in1k
  data_files:
  - split: train
    path: train/hgnet_tiny.paddle_in1k/*.parquet
  - split: validation
    path: validation/hgnet_tiny.paddle_in1k/*.parquet
- config_name: hgnet_tiny.ssld_in1k
  data_files:
  - split: train
    path: train/hgnet_tiny.ssld_in1k/*.parquet
  - split: validation
    path: validation/hgnet_tiny.ssld_in1k/*.parquet
- config_name: hgnetv2_b0.ssld_stage1_in22k_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b0.ssld_stage1_in22k_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b0.ssld_stage1_in22k_in1k/*.parquet
- config_name: hgnetv2_b0.ssld_stage2_ft_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b0.ssld_stage2_ft_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b0.ssld_stage2_ft_in1k/*.parquet
- config_name: hgnetv2_b1.ssld_stage1_in22k_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b1.ssld_stage1_in22k_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b1.ssld_stage1_in22k_in1k/*.parquet
- config_name: hgnetv2_b1.ssld_stage2_ft_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b1.ssld_stage2_ft_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b1.ssld_stage2_ft_in1k/*.parquet
- config_name: hgnetv2_b2.ssld_stage1_in22k_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b2.ssld_stage1_in22k_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b2.ssld_stage1_in22k_in1k/*.parquet
- config_name: hgnetv2_b2.ssld_stage2_ft_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b2.ssld_stage2_ft_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b2.ssld_stage2_ft_in1k/*.parquet
- config_name: hgnetv2_b3.ssld_stage1_in22k_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b3.ssld_stage1_in22k_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b3.ssld_stage1_in22k_in1k/*.parquet
- config_name: hgnetv2_b3.ssld_stage2_ft_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b3.ssld_stage2_ft_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b3.ssld_stage2_ft_in1k/*.parquet
- config_name: hgnetv2_b4.ssld_stage1_in22k_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b4.ssld_stage1_in22k_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b4.ssld_stage1_in22k_in1k/*.parquet
- config_name: hgnetv2_b4.ssld_stage2_ft_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b4.ssld_stage2_ft_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b4.ssld_stage2_ft_in1k/*.parquet
- config_name: hgnetv2_b5.ssld_stage1_in22k_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b5.ssld_stage1_in22k_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b5.ssld_stage1_in22k_in1k/*.parquet
- config_name: hgnetv2_b5.ssld_stage2_ft_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b5.ssld_stage2_ft_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b5.ssld_stage2_ft_in1k/*.parquet
- config_name: hgnetv2_b6.ssld_stage1_in22k_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b6.ssld_stage1_in22k_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b6.ssld_stage1_in22k_in1k/*.parquet
- config_name: hgnetv2_b6.ssld_stage2_ft_in1k
  data_files:
  - split: train
    path: train/hgnetv2_b6.ssld_stage2_ft_in1k/*.parquet
  - split: validation
    path: validation/hgnetv2_b6.ssld_stage2_ft_in1k/*.parquet
- config_name: hiera_base_224.mae
  data_files:
  - split: train
    path: train/hiera_base_224.mae/*.parquet
  - split: validation
    path: validation/hiera_base_224.mae/*.parquet
- config_name: hiera_base_224.mae_in1k_ft_in1k
  data_files:
  - split: train
    path: train/hiera_base_224.mae_in1k_ft_in1k/*.parquet
  - split: validation
    path: validation/hiera_base_224.mae_in1k_ft_in1k/*.parquet
- config_name: hiera_base_plus_224.mae
  data_files:
  - split: train
    path: train/hiera_base_plus_224.mae/*.parquet
  - split: validation
    path: validation/hiera_base_plus_224.mae/*.parquet
- config_name: hiera_base_plus_224.mae_in1k_ft_in1k
  data_files:
  - split: train
    path: train/hiera_base_plus_224.mae_in1k_ft_in1k/*.parquet
  - split: validation
    path: validation/hiera_base_plus_224.mae_in1k_ft_in1k/*.parquet
- config_name: hiera_huge_224.mae
  data_files:
  - split: train
    path: train/hiera_huge_224.mae/*.parquet
  - split: validation
    path: validation/hiera_huge_224.mae/*.parquet
- config_name: hiera_huge_224.mae_in1k_ft_in1k
  data_files:
  - split: train
    path: train/hiera_huge_224.mae_in1k_ft_in1k/*.parquet
  - split: validation
    path: validation/hiera_huge_224.mae_in1k_ft_in1k/*.parquet
- config_name: hiera_large_224.mae
  data_files:
  - split: train
    path: train/hiera_large_224.mae/*.parquet
  - split: validation
    path: validation/hiera_large_224.mae/*.parquet
- config_name: hiera_large_224.mae_in1k_ft_in1k
  data_files:
  - split: train
    path: train/hiera_large_224.mae_in1k_ft_in1k/*.parquet
  - split: validation
    path: validation/hiera_large_224.mae_in1k_ft_in1k/*.parquet
- config_name: hiera_small_224.mae
  data_files:
  - split: train
    path: train/hiera_small_224.mae/*.parquet
  - split: validation
    path: validation/hiera_small_224.mae/*.parquet
- config_name: hiera_small_224.mae_in1k_ft_in1k
  data_files:
  - split: train
    path: train/hiera_small_224.mae_in1k_ft_in1k/*.parquet
  - split: validation
    path: validation/hiera_small_224.mae_in1k_ft_in1k/*.parquet
- config_name: hiera_small_abswin_256.sbb2_e200_in12k
  data_files:
  - split: train
    path: train/hiera_small_abswin_256.sbb2_e200_in12k/*.parquet
  - split: validation
    path: validation/hiera_small_abswin_256.sbb2_e200_in12k/*.parquet
- config_name: hiera_small_abswin_256.sbb2_e200_in12k_ft_in1k
  data_files:
  - split: train
    path: train/hiera_small_abswin_256.sbb2_e200_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/hiera_small_abswin_256.sbb2_e200_in12k_ft_in1k/*.parquet
- config_name: hiera_small_abswin_256.sbb2_pd_e200_in12k
  data_files:
  - split: train
    path: train/hiera_small_abswin_256.sbb2_pd_e200_in12k/*.parquet
  - split: validation
    path: validation/hiera_small_abswin_256.sbb2_pd_e200_in12k/*.parquet
- config_name: hiera_small_abswin_256.sbb2_pd_e200_in12k_ft_in1k
  data_files:
  - split: train
    path: train/hiera_small_abswin_256.sbb2_pd_e200_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/hiera_small_abswin_256.sbb2_pd_e200_in12k_ft_in1k/*.parquet
- config_name: hiera_tiny_224.mae
  data_files:
  - split: train
    path: train/hiera_tiny_224.mae/*.parquet
  - split: validation
    path: validation/hiera_tiny_224.mae/*.parquet
- config_name: hiera_tiny_224.mae_in1k_ft_in1k
  data_files:
  - split: train
    path: train/hiera_tiny_224.mae_in1k_ft_in1k/*.parquet
  - split: validation
    path: validation/hiera_tiny_224.mae_in1k_ft_in1k/*.parquet
- config_name: hrnet_w18.ms_aug_in1k
  data_files:
  - split: train
    path: train/hrnet_w18.ms_aug_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w18.ms_aug_in1k/*.parquet
- config_name: hrnet_w18.ms_in1k
  data_files:
  - split: train
    path: train/hrnet_w18.ms_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w18.ms_in1k/*.parquet
- config_name: hrnet_w18_small.gluon_in1k
  data_files:
  - split: train
    path: train/hrnet_w18_small.gluon_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w18_small.gluon_in1k/*.parquet
- config_name: hrnet_w18_small.ms_in1k
  data_files:
  - split: train
    path: train/hrnet_w18_small.ms_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w18_small.ms_in1k/*.parquet
- config_name: hrnet_w18_small_v2.gluon_in1k
  data_files:
  - split: train
    path: train/hrnet_w18_small_v2.gluon_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w18_small_v2.gluon_in1k/*.parquet
- config_name: hrnet_w18_small_v2.ms_in1k
  data_files:
  - split: train
    path: train/hrnet_w18_small_v2.ms_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w18_small_v2.ms_in1k/*.parquet
- config_name: hrnet_w18_ssld.paddle_in1k
  data_files:
  - split: train
    path: train/hrnet_w18_ssld.paddle_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w18_ssld.paddle_in1k/*.parquet
- config_name: hrnet_w30.ms_in1k
  data_files:
  - split: train
    path: train/hrnet_w30.ms_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w30.ms_in1k/*.parquet
- config_name: hrnet_w32.ms_in1k
  data_files:
  - split: train
    path: train/hrnet_w32.ms_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w32.ms_in1k/*.parquet
- config_name: hrnet_w40.ms_in1k
  data_files:
  - split: train
    path: train/hrnet_w40.ms_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w40.ms_in1k/*.parquet
- config_name: hrnet_w44.ms_in1k
  data_files:
  - split: train
    path: train/hrnet_w44.ms_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w44.ms_in1k/*.parquet
- config_name: hrnet_w48.ms_in1k
  data_files:
  - split: train
    path: train/hrnet_w48.ms_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w48.ms_in1k/*.parquet
- config_name: hrnet_w48_ssld.paddle_in1k
  data_files:
  - split: train
    path: train/hrnet_w48_ssld.paddle_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w48_ssld.paddle_in1k/*.parquet
- config_name: hrnet_w64.ms_in1k
  data_files:
  - split: train
    path: train/hrnet_w64.ms_in1k/*.parquet
  - split: validation
    path: validation/hrnet_w64.ms_in1k/*.parquet
- config_name: inception_next_atto.sail_in1k
  data_files:
  - split: train
    path: train/inception_next_atto.sail_in1k/*.parquet
  - split: validation
    path: validation/inception_next_atto.sail_in1k/*.parquet
- config_name: inception_next_base.sail_in1k
  data_files:
  - split: train
    path: train/inception_next_base.sail_in1k/*.parquet
  - split: validation
    path: validation/inception_next_base.sail_in1k/*.parquet
- config_name: inception_next_base.sail_in1k_384
  data_files:
  - split: train
    path: train/inception_next_base.sail_in1k_384/*.parquet
  - split: validation
    path: validation/inception_next_base.sail_in1k_384/*.parquet
- config_name: inception_next_small.sail_in1k
  data_files:
  - split: train
    path: train/inception_next_small.sail_in1k/*.parquet
  - split: validation
    path: validation/inception_next_small.sail_in1k/*.parquet
- config_name: inception_next_tiny.sail_in1k
  data_files:
  - split: train
    path: train/inception_next_tiny.sail_in1k/*.parquet
  - split: validation
    path: validation/inception_next_tiny.sail_in1k/*.parquet
- config_name: inception_resnet_v2.tf_ens_adv_in1k
  data_files:
  - split: train
    path: train/inception_resnet_v2.tf_ens_adv_in1k/*.parquet
  - split: validation
    path: validation/inception_resnet_v2.tf_ens_adv_in1k/*.parquet
- config_name: inception_resnet_v2.tf_in1k
  data_files:
  - split: train
    path: train/inception_resnet_v2.tf_in1k/*.parquet
  - split: validation
    path: validation/inception_resnet_v2.tf_in1k/*.parquet
- config_name: inception_v3.gluon_in1k
  data_files:
  - split: train
    path: train/inception_v3.gluon_in1k/*.parquet
  - split: validation
    path: validation/inception_v3.gluon_in1k/*.parquet
- config_name: inception_v3.tf_adv_in1k
  data_files:
  - split: train
    path: train/inception_v3.tf_adv_in1k/*.parquet
  - split: validation
    path: validation/inception_v3.tf_adv_in1k/*.parquet
- config_name: inception_v3.tf_in1k
  data_files:
  - split: train
    path: train/inception_v3.tf_in1k/*.parquet
  - split: validation
    path: validation/inception_v3.tf_in1k/*.parquet
- config_name: inception_v3.tv_in1k
  data_files:
  - split: train
    path: train/inception_v3.tv_in1k/*.parquet
  - split: validation
    path: validation/inception_v3.tv_in1k/*.parquet
- config_name: inception_v4.tf_in1k
  data_files:
  - split: train
    path: train/inception_v4.tf_in1k/*.parquet
  - split: validation
    path: validation/inception_v4.tf_in1k/*.parquet
- config_name: lambda_resnet26rpt_256.c1_in1k
  data_files:
  - split: train
    path: train/lambda_resnet26rpt_256.c1_in1k/*.parquet
  - split: validation
    path: validation/lambda_resnet26rpt_256.c1_in1k/*.parquet
- config_name: lambda_resnet26t.c1_in1k
  data_files:
  - split: train
    path: train/lambda_resnet26t.c1_in1k/*.parquet
  - split: validation
    path: validation/lambda_resnet26t.c1_in1k/*.parquet
- config_name: lambda_resnet50ts.a1h_in1k
  data_files:
  - split: train
    path: train/lambda_resnet50ts.a1h_in1k/*.parquet
  - split: validation
    path: validation/lambda_resnet50ts.a1h_in1k/*.parquet
- config_name: lamhalobotnet50ts_256.a1h_in1k
  data_files:
  - split: train
    path: train/lamhalobotnet50ts_256.a1h_in1k/*.parquet
  - split: validation
    path: validation/lamhalobotnet50ts_256.a1h_in1k/*.parquet
- config_name: lcnet_050.ra2_in1k
  data_files:
  - split: train
    path: train/lcnet_050.ra2_in1k/*.parquet
  - split: validation
    path: validation/lcnet_050.ra2_in1k/*.parquet
- config_name: lcnet_075.ra2_in1k
  data_files:
  - split: train
    path: train/lcnet_075.ra2_in1k/*.parquet
  - split: validation
    path: validation/lcnet_075.ra2_in1k/*.parquet
- config_name: lcnet_100.ra2_in1k
  data_files:
  - split: train
    path: train/lcnet_100.ra2_in1k/*.parquet
  - split: validation
    path: validation/lcnet_100.ra2_in1k/*.parquet
- config_name: legacy_senet154.in1k
  data_files:
  - split: train
    path: train/legacy_senet154.in1k/*.parquet
  - split: validation
    path: validation/legacy_senet154.in1k/*.parquet
- config_name: legacy_seresnet101.in1k
  data_files:
  - split: train
    path: train/legacy_seresnet101.in1k/*.parquet
  - split: validation
    path: validation/legacy_seresnet101.in1k/*.parquet
- config_name: legacy_seresnet152.in1k
  data_files:
  - split: train
    path: train/legacy_seresnet152.in1k/*.parquet
  - split: validation
    path: validation/legacy_seresnet152.in1k/*.parquet
- config_name: legacy_seresnet18.in1k
  data_files:
  - split: train
    path: train/legacy_seresnet18.in1k/*.parquet
  - split: validation
    path: validation/legacy_seresnet18.in1k/*.parquet
- config_name: legacy_seresnet34.in1k
  data_files:
  - split: train
    path: train/legacy_seresnet34.in1k/*.parquet
  - split: validation
    path: validation/legacy_seresnet34.in1k/*.parquet
- config_name: legacy_seresnet50.in1k
  data_files:
  - split: train
    path: train/legacy_seresnet50.in1k/*.parquet
  - split: validation
    path: validation/legacy_seresnet50.in1k/*.parquet
- config_name: legacy_seresnext101_32x4d.in1k
  data_files:
  - split: train
    path: train/legacy_seresnext101_32x4d.in1k/*.parquet
  - split: validation
    path: validation/legacy_seresnext101_32x4d.in1k/*.parquet
- config_name: legacy_seresnext26_32x4d.in1k
  data_files:
  - split: train
    path: train/legacy_seresnext26_32x4d.in1k/*.parquet
  - split: validation
    path: validation/legacy_seresnext26_32x4d.in1k/*.parquet
- config_name: legacy_seresnext50_32x4d.in1k
  data_files:
  - split: train
    path: train/legacy_seresnext50_32x4d.in1k/*.parquet
  - split: validation
    path: validation/legacy_seresnext50_32x4d.in1k/*.parquet
- config_name: legacy_xception.tf_in1k
  data_files:
  - split: train
    path: train/legacy_xception.tf_in1k/*.parquet
  - split: validation
    path: validation/legacy_xception.tf_in1k/*.parquet
- config_name: levit_128.fb_dist_in1k
  data_files:
  - split: train
    path: train/levit_128.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/levit_128.fb_dist_in1k/*.parquet
- config_name: levit_128s.fb_dist_in1k
  data_files:
  - split: train
    path: train/levit_128s.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/levit_128s.fb_dist_in1k/*.parquet
- config_name: levit_192.fb_dist_in1k
  data_files:
  - split: train
    path: train/levit_192.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/levit_192.fb_dist_in1k/*.parquet
- config_name: levit_256.fb_dist_in1k
  data_files:
  - split: train
    path: train/levit_256.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/levit_256.fb_dist_in1k/*.parquet
- config_name: levit_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/levit_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/levit_384.fb_dist_in1k/*.parquet
- config_name: levit_conv_128.fb_dist_in1k
  data_files:
  - split: train
    path: train/levit_conv_128.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/levit_conv_128.fb_dist_in1k/*.parquet
- config_name: levit_conv_128s.fb_dist_in1k
  data_files:
  - split: train
    path: train/levit_conv_128s.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/levit_conv_128s.fb_dist_in1k/*.parquet
- config_name: levit_conv_192.fb_dist_in1k
  data_files:
  - split: train
    path: train/levit_conv_192.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/levit_conv_192.fb_dist_in1k/*.parquet
- config_name: levit_conv_256.fb_dist_in1k
  data_files:
  - split: train
    path: train/levit_conv_256.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/levit_conv_256.fb_dist_in1k/*.parquet
- config_name: levit_conv_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/levit_conv_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/levit_conv_384.fb_dist_in1k/*.parquet
- config_name: mambaout_base.in1k
  data_files:
  - split: train
    path: train/mambaout_base.in1k/*.parquet
  - split: validation
    path: validation/mambaout_base.in1k/*.parquet
- config_name: mambaout_base_plus_rw.sw_e150_in12k
  data_files:
  - split: train
    path: train/mambaout_base_plus_rw.sw_e150_in12k/*.parquet
  - split: validation
    path: validation/mambaout_base_plus_rw.sw_e150_in12k/*.parquet
- config_name: mambaout_base_plus_rw.sw_e150_in12k_ft_in1k
  data_files:
  - split: train
    path: train/mambaout_base_plus_rw.sw_e150_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/mambaout_base_plus_rw.sw_e150_in12k_ft_in1k/*.parquet
- config_name: mambaout_base_plus_rw.sw_e150_r384_in12k_ft_in1k
  data_files:
  - split: train
    path: train/mambaout_base_plus_rw.sw_e150_r384_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/mambaout_base_plus_rw.sw_e150_r384_in12k_ft_in1k/*.parquet
- config_name: mambaout_base_short_rw.sw_e500_in1k
  data_files:
  - split: train
    path: train/mambaout_base_short_rw.sw_e500_in1k/*.parquet
  - split: validation
    path: validation/mambaout_base_short_rw.sw_e500_in1k/*.parquet
- config_name: mambaout_base_tall_rw.sw_e500_in1k
  data_files:
  - split: train
    path: train/mambaout_base_tall_rw.sw_e500_in1k/*.parquet
  - split: validation
    path: validation/mambaout_base_tall_rw.sw_e500_in1k/*.parquet
- config_name: mambaout_base_wide_rw.sw_e500_in1k
  data_files:
  - split: train
    path: train/mambaout_base_wide_rw.sw_e500_in1k/*.parquet
  - split: validation
    path: validation/mambaout_base_wide_rw.sw_e500_in1k/*.parquet
- config_name: mambaout_femto.in1k
  data_files:
  - split: train
    path: train/mambaout_femto.in1k/*.parquet
  - split: validation
    path: validation/mambaout_femto.in1k/*.parquet
- config_name: mambaout_kobe.in1k
  data_files:
  - split: train
    path: train/mambaout_kobe.in1k/*.parquet
  - split: validation
    path: validation/mambaout_kobe.in1k/*.parquet
- config_name: mambaout_small.in1k
  data_files:
  - split: train
    path: train/mambaout_small.in1k/*.parquet
  - split: validation
    path: validation/mambaout_small.in1k/*.parquet
- config_name: mambaout_small_rw.sw_e450_in1k
  data_files:
  - split: train
    path: train/mambaout_small_rw.sw_e450_in1k/*.parquet
  - split: validation
    path: validation/mambaout_small_rw.sw_e450_in1k/*.parquet
- config_name: mambaout_tiny.in1k
  data_files:
  - split: train
    path: train/mambaout_tiny.in1k/*.parquet
  - split: validation
    path: validation/mambaout_tiny.in1k/*.parquet
- config_name: maxvit_base_tf_224.in1k
  data_files:
  - split: train
    path: train/maxvit_base_tf_224.in1k/*.parquet
  - split: validation
    path: validation/maxvit_base_tf_224.in1k/*.parquet
- config_name: maxvit_base_tf_224.in21k
  data_files:
  - split: train
    path: train/maxvit_base_tf_224.in21k/*.parquet
  - split: validation
    path: validation/maxvit_base_tf_224.in21k/*.parquet
- config_name: maxvit_base_tf_384.in1k
  data_files:
  - split: train
    path: train/maxvit_base_tf_384.in1k/*.parquet
  - split: validation
    path: validation/maxvit_base_tf_384.in1k/*.parquet
- config_name: maxvit_base_tf_384.in21k_ft_in1k
  data_files:
  - split: train
    path: train/maxvit_base_tf_384.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/maxvit_base_tf_384.in21k_ft_in1k/*.parquet
- config_name: maxvit_base_tf_512.in1k
  data_files:
  - split: train
    path: train/maxvit_base_tf_512.in1k/*.parquet
  - split: validation
    path: validation/maxvit_base_tf_512.in1k/*.parquet
- config_name: maxvit_base_tf_512.in21k_ft_in1k
  data_files:
  - split: train
    path: train/maxvit_base_tf_512.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/maxvit_base_tf_512.in21k_ft_in1k/*.parquet
- config_name: maxvit_large_tf_224.in1k
  data_files:
  - split: train
    path: train/maxvit_large_tf_224.in1k/*.parquet
  - split: validation
    path: validation/maxvit_large_tf_224.in1k/*.parquet
- config_name: maxvit_large_tf_224.in21k
  data_files:
  - split: train
    path: train/maxvit_large_tf_224.in21k/*.parquet
  - split: validation
    path: validation/maxvit_large_tf_224.in21k/*.parquet
- config_name: maxvit_large_tf_384.in1k
  data_files:
  - split: train
    path: train/maxvit_large_tf_384.in1k/*.parquet
  - split: validation
    path: validation/maxvit_large_tf_384.in1k/*.parquet
- config_name: maxvit_large_tf_384.in21k_ft_in1k
  data_files:
  - split: train
    path: train/maxvit_large_tf_384.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/maxvit_large_tf_384.in21k_ft_in1k/*.parquet
- config_name: maxvit_large_tf_512.in1k
  data_files:
  - split: train
    path: train/maxvit_large_tf_512.in1k/*.parquet
  - split: validation
    path: validation/maxvit_large_tf_512.in1k/*.parquet
- config_name: maxvit_large_tf_512.in21k_ft_in1k
  data_files:
  - split: train
    path: train/maxvit_large_tf_512.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/maxvit_large_tf_512.in21k_ft_in1k/*.parquet
- config_name: maxvit_nano_rw_256.sw_in1k
  data_files:
  - split: train
    path: train/maxvit_nano_rw_256.sw_in1k/*.parquet
  - split: validation
    path: validation/maxvit_nano_rw_256.sw_in1k/*.parquet
- config_name: maxvit_rmlp_base_rw_224.sw_in12k
  data_files:
  - split: train
    path: train/maxvit_rmlp_base_rw_224.sw_in12k/*.parquet
  - split: validation
    path: validation/maxvit_rmlp_base_rw_224.sw_in12k/*.parquet
- config_name: maxvit_rmlp_base_rw_224.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/maxvit_rmlp_base_rw_224.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/maxvit_rmlp_base_rw_224.sw_in12k_ft_in1k/*.parquet
- config_name: maxvit_rmlp_base_rw_384.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/maxvit_rmlp_base_rw_384.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/maxvit_rmlp_base_rw_384.sw_in12k_ft_in1k/*.parquet
- config_name: maxvit_rmlp_nano_rw_256.sw_in1k
  data_files:
  - split: train
    path: train/maxvit_rmlp_nano_rw_256.sw_in1k/*.parquet
  - split: validation
    path: validation/maxvit_rmlp_nano_rw_256.sw_in1k/*.parquet
- config_name: maxvit_rmlp_pico_rw_256.sw_in1k
  data_files:
  - split: train
    path: train/maxvit_rmlp_pico_rw_256.sw_in1k/*.parquet
  - split: validation
    path: validation/maxvit_rmlp_pico_rw_256.sw_in1k/*.parquet
- config_name: maxvit_rmlp_small_rw_224.sw_in1k
  data_files:
  - split: train
    path: train/maxvit_rmlp_small_rw_224.sw_in1k/*.parquet
  - split: validation
    path: validation/maxvit_rmlp_small_rw_224.sw_in1k/*.parquet
- config_name: maxvit_rmlp_tiny_rw_256.sw_in1k
  data_files:
  - split: train
    path: train/maxvit_rmlp_tiny_rw_256.sw_in1k/*.parquet
  - split: validation
    path: validation/maxvit_rmlp_tiny_rw_256.sw_in1k/*.parquet
- config_name: maxvit_small_tf_224.in1k
  data_files:
  - split: train
    path: train/maxvit_small_tf_224.in1k/*.parquet
  - split: validation
    path: validation/maxvit_small_tf_224.in1k/*.parquet
- config_name: maxvit_small_tf_384.in1k
  data_files:
  - split: train
    path: train/maxvit_small_tf_384.in1k/*.parquet
  - split: validation
    path: validation/maxvit_small_tf_384.in1k/*.parquet
- config_name: maxvit_small_tf_512.in1k
  data_files:
  - split: train
    path: train/maxvit_small_tf_512.in1k/*.parquet
  - split: validation
    path: validation/maxvit_small_tf_512.in1k/*.parquet
- config_name: maxvit_tiny_rw_224.sw_in1k
  data_files:
  - split: train
    path: train/maxvit_tiny_rw_224.sw_in1k/*.parquet
  - split: validation
    path: validation/maxvit_tiny_rw_224.sw_in1k/*.parquet
- config_name: maxvit_tiny_tf_224.in1k
  data_files:
  - split: train
    path: train/maxvit_tiny_tf_224.in1k/*.parquet
  - split: validation
    path: validation/maxvit_tiny_tf_224.in1k/*.parquet
- config_name: maxvit_tiny_tf_384.in1k
  data_files:
  - split: train
    path: train/maxvit_tiny_tf_384.in1k/*.parquet
  - split: validation
    path: validation/maxvit_tiny_tf_384.in1k/*.parquet
- config_name: maxvit_tiny_tf_512.in1k
  data_files:
  - split: train
    path: train/maxvit_tiny_tf_512.in1k/*.parquet
  - split: validation
    path: validation/maxvit_tiny_tf_512.in1k/*.parquet
- config_name: maxvit_xlarge_tf_224.in21k
  data_files:
  - split: train
    path: train/maxvit_xlarge_tf_224.in21k/*.parquet
  - split: validation
    path: validation/maxvit_xlarge_tf_224.in21k/*.parquet
- config_name: maxvit_xlarge_tf_384.in21k_ft_in1k
  data_files:
  - split: train
    path: train/maxvit_xlarge_tf_384.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/maxvit_xlarge_tf_384.in21k_ft_in1k/*.parquet
- config_name: maxvit_xlarge_tf_512.in21k_ft_in1k
  data_files:
  - split: train
    path: train/maxvit_xlarge_tf_512.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/maxvit_xlarge_tf_512.in21k_ft_in1k/*.parquet
- config_name: maxxvit_rmlp_nano_rw_256.sw_in1k
  data_files:
  - split: train
    path: train/maxxvit_rmlp_nano_rw_256.sw_in1k/*.parquet
  - split: validation
    path: validation/maxxvit_rmlp_nano_rw_256.sw_in1k/*.parquet
- config_name: maxxvit_rmlp_small_rw_256.sw_in1k
  data_files:
  - split: train
    path: train/maxxvit_rmlp_small_rw_256.sw_in1k/*.parquet
  - split: validation
    path: validation/maxxvit_rmlp_small_rw_256.sw_in1k/*.parquet
- config_name: maxxvitv2_nano_rw_256.sw_in1k
  data_files:
  - split: train
    path: train/maxxvitv2_nano_rw_256.sw_in1k/*.parquet
  - split: validation
    path: validation/maxxvitv2_nano_rw_256.sw_in1k/*.parquet
- config_name: maxxvitv2_rmlp_base_rw_224.sw_in12k
  data_files:
  - split: train
    path: train/maxxvitv2_rmlp_base_rw_224.sw_in12k/*.parquet
  - split: validation
    path: validation/maxxvitv2_rmlp_base_rw_224.sw_in12k/*.parquet
- config_name: maxxvitv2_rmlp_base_rw_224.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/maxxvitv2_rmlp_base_rw_224.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/maxxvitv2_rmlp_base_rw_224.sw_in12k_ft_in1k/*.parquet
- config_name: maxxvitv2_rmlp_base_rw_384.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/maxxvitv2_rmlp_base_rw_384.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/maxxvitv2_rmlp_base_rw_384.sw_in12k_ft_in1k/*.parquet
- config_name: mixer_b16_224.goog_in21k
  data_files:
  - split: train
    path: train/mixer_b16_224.goog_in21k/*.parquet
  - split: validation
    path: validation/mixer_b16_224.goog_in21k/*.parquet
- config_name: mixer_b16_224.goog_in21k_ft_in1k
  data_files:
  - split: train
    path: train/mixer_b16_224.goog_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/mixer_b16_224.goog_in21k_ft_in1k/*.parquet
- config_name: mixer_b16_224.miil_in21k
  data_files:
  - split: train
    path: train/mixer_b16_224.miil_in21k/*.parquet
  - split: validation
    path: validation/mixer_b16_224.miil_in21k/*.parquet
- config_name: mixer_b16_224.miil_in21k_ft_in1k
  data_files:
  - split: train
    path: train/mixer_b16_224.miil_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/mixer_b16_224.miil_in21k_ft_in1k/*.parquet
- config_name: mixer_l16_224.goog_in21k
  data_files:
  - split: train
    path: train/mixer_l16_224.goog_in21k/*.parquet
  - split: validation
    path: validation/mixer_l16_224.goog_in21k/*.parquet
- config_name: mixer_l16_224.goog_in21k_ft_in1k
  data_files:
  - split: train
    path: train/mixer_l16_224.goog_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/mixer_l16_224.goog_in21k_ft_in1k/*.parquet
- config_name: mixnet_l.ft_in1k
  data_files:
  - split: train
    path: train/mixnet_l.ft_in1k/*.parquet
  - split: validation
    path: validation/mixnet_l.ft_in1k/*.parquet
- config_name: mixnet_m.ft_in1k
  data_files:
  - split: train
    path: train/mixnet_m.ft_in1k/*.parquet
  - split: validation
    path: validation/mixnet_m.ft_in1k/*.parquet
- config_name: mixnet_s.ft_in1k
  data_files:
  - split: train
    path: train/mixnet_s.ft_in1k/*.parquet
  - split: validation
    path: validation/mixnet_s.ft_in1k/*.parquet
- config_name: mixnet_xl.ra_in1k
  data_files:
  - split: train
    path: train/mixnet_xl.ra_in1k/*.parquet
  - split: validation
    path: validation/mixnet_xl.ra_in1k/*.parquet
- config_name: mnasnet_100.rmsp_in1k
  data_files:
  - split: train
    path: train/mnasnet_100.rmsp_in1k/*.parquet
  - split: validation
    path: validation/mnasnet_100.rmsp_in1k/*.parquet
- config_name: mnasnet_small.lamb_in1k
  data_files:
  - split: train
    path: train/mnasnet_small.lamb_in1k/*.parquet
  - split: validation
    path: validation/mnasnet_small.lamb_in1k/*.parquet
- config_name: mobilenet_edgetpu_v2_m.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/mobilenet_edgetpu_v2_m.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/mobilenet_edgetpu_v2_m.ra4_e3600_r224_in1k/*.parquet
- config_name: mobilenetv1_100.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/mobilenetv1_100.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv1_100.ra4_e3600_r224_in1k/*.parquet
- config_name: mobilenetv1_100h.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/mobilenetv1_100h.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv1_100h.ra4_e3600_r224_in1k/*.parquet
- config_name: mobilenetv1_125.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/mobilenetv1_125.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv1_125.ra4_e3600_r224_in1k/*.parquet
- config_name: mobilenetv2_050.lamb_in1k
  data_files:
  - split: train
    path: train/mobilenetv2_050.lamb_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv2_050.lamb_in1k/*.parquet
- config_name: mobilenetv2_100.ra_in1k
  data_files:
  - split: train
    path: train/mobilenetv2_100.ra_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv2_100.ra_in1k/*.parquet
- config_name: mobilenetv2_110d.ra_in1k
  data_files:
  - split: train
    path: train/mobilenetv2_110d.ra_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv2_110d.ra_in1k/*.parquet
- config_name: mobilenetv2_120d.ra_in1k
  data_files:
  - split: train
    path: train/mobilenetv2_120d.ra_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv2_120d.ra_in1k/*.parquet
- config_name: mobilenetv2_140.ra_in1k
  data_files:
  - split: train
    path: train/mobilenetv2_140.ra_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv2_140.ra_in1k/*.parquet
- config_name: mobilenetv3_large_100.miil_in21k
  data_files:
  - split: train
    path: train/mobilenetv3_large_100.miil_in21k/*.parquet
  - split: validation
    path: validation/mobilenetv3_large_100.miil_in21k/*.parquet
- config_name: mobilenetv3_large_100.miil_in21k_ft_in1k
  data_files:
  - split: train
    path: train/mobilenetv3_large_100.miil_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv3_large_100.miil_in21k_ft_in1k/*.parquet
- config_name: mobilenetv3_large_100.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/mobilenetv3_large_100.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv3_large_100.ra4_e3600_r224_in1k/*.parquet
- config_name: mobilenetv3_large_100.ra_in1k
  data_files:
  - split: train
    path: train/mobilenetv3_large_100.ra_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv3_large_100.ra_in1k/*.parquet
- config_name: mobilenetv3_large_150d.ra4_e3600_r256_in1k
  data_files:
  - split: train
    path: train/mobilenetv3_large_150d.ra4_e3600_r256_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv3_large_150d.ra4_e3600_r256_in1k/*.parquet
- config_name: mobilenetv3_rw.rmsp_in1k
  data_files:
  - split: train
    path: train/mobilenetv3_rw.rmsp_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv3_rw.rmsp_in1k/*.parquet
- config_name: mobilenetv3_small_050.lamb_in1k
  data_files:
  - split: train
    path: train/mobilenetv3_small_050.lamb_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv3_small_050.lamb_in1k/*.parquet
- config_name: mobilenetv3_small_075.lamb_in1k
  data_files:
  - split: train
    path: train/mobilenetv3_small_075.lamb_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv3_small_075.lamb_in1k/*.parquet
- config_name: mobilenetv3_small_100.lamb_in1k
  data_files:
  - split: train
    path: train/mobilenetv3_small_100.lamb_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv3_small_100.lamb_in1k/*.parquet
- config_name: mobilenetv4_conv_aa_large.e230_r384_in12k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_aa_large.e230_r384_in12k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_aa_large.e230_r384_in12k/*.parquet
- config_name: mobilenetv4_conv_aa_large.e230_r384_in12k_ft_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_aa_large.e230_r384_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_aa_large.e230_r384_in12k_ft_in1k/*.parquet
- config_name: mobilenetv4_conv_aa_large.e230_r448_in12k_ft_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_aa_large.e230_r448_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_aa_large.e230_r448_in12k_ft_in1k/*.parquet
- config_name: mobilenetv4_conv_aa_large.e600_r384_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_aa_large.e600_r384_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_aa_large.e600_r384_in1k/*.parquet
- config_name: mobilenetv4_conv_blur_medium.e500_r224_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_blur_medium.e500_r224_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_blur_medium.e500_r224_in1k/*.parquet
- config_name: mobilenetv4_conv_large.e500_r256_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_large.e500_r256_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_large.e500_r256_in1k/*.parquet
- config_name: mobilenetv4_conv_large.e600_r384_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_large.e600_r384_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_large.e600_r384_in1k/*.parquet
- config_name: mobilenetv4_conv_medium.e180_ad_r384_in12k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_medium.e180_ad_r384_in12k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_medium.e180_ad_r384_in12k/*.parquet
- config_name: mobilenetv4_conv_medium.e180_r384_in12k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_medium.e180_r384_in12k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_medium.e180_r384_in12k/*.parquet
- config_name: mobilenetv4_conv_medium.e250_r384_in12k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_medium.e250_r384_in12k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_medium.e250_r384_in12k/*.parquet
- config_name: mobilenetv4_conv_medium.e250_r384_in12k_ft_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_medium.e250_r384_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_medium.e250_r384_in12k_ft_in1k/*.parquet
- config_name: mobilenetv4_conv_medium.e500_r224_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_medium.e500_r224_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_medium.e500_r224_in1k/*.parquet
- config_name: mobilenetv4_conv_medium.e500_r256_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_medium.e500_r256_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_medium.e500_r256_in1k/*.parquet
- config_name: mobilenetv4_conv_small.e1200_r224_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_small.e1200_r224_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_small.e1200_r224_in1k/*.parquet
- config_name: mobilenetv4_conv_small.e2400_r224_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_small.e2400_r224_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_small.e2400_r224_in1k/*.parquet
- config_name: mobilenetv4_conv_small.e3600_r256_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_small.e3600_r256_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_small.e3600_r256_in1k/*.parquet
- config_name: mobilenetv4_conv_small_050.e3000_r224_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_conv_small_050.e3000_r224_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_conv_small_050.e3000_r224_in1k/*.parquet
- config_name: mobilenetv4_hybrid_large.e600_r384_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_hybrid_large.e600_r384_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_hybrid_large.e600_r384_in1k/*.parquet
- config_name: mobilenetv4_hybrid_large.ix_e600_r384_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_hybrid_large.ix_e600_r384_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_hybrid_large.ix_e600_r384_in1k/*.parquet
- config_name: mobilenetv4_hybrid_medium.e200_r256_in12k
  data_files:
  - split: train
    path: train/mobilenetv4_hybrid_medium.e200_r256_in12k/*.parquet
  - split: validation
    path: validation/mobilenetv4_hybrid_medium.e200_r256_in12k/*.parquet
- config_name: mobilenetv4_hybrid_medium.e200_r256_in12k_ft_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_hybrid_medium.e200_r256_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_hybrid_medium.e200_r256_in12k_ft_in1k/*.parquet
- config_name: mobilenetv4_hybrid_medium.e500_r224_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_hybrid_medium.e500_r224_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_hybrid_medium.e500_r224_in1k/*.parquet
- config_name: mobilenetv4_hybrid_medium.ix_e550_r256_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_hybrid_medium.ix_e550_r256_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_hybrid_medium.ix_e550_r256_in1k/*.parquet
- config_name: mobilenetv4_hybrid_medium.ix_e550_r384_in1k
  data_files:
  - split: train
    path: train/mobilenetv4_hybrid_medium.ix_e550_r384_in1k/*.parquet
  - split: validation
    path: validation/mobilenetv4_hybrid_medium.ix_e550_r384_in1k/*.parquet
- config_name: mobilenetv5_300m.gemma3n
  data_files:
  - split: train
    path: train/mobilenetv5_300m.gemma3n/*.parquet
  - split: validation
    path: validation/mobilenetv5_300m.gemma3n/*.parquet
- config_name: mobileone_s0.apple_in1k
  data_files:
  - split: train
    path: train/mobileone_s0.apple_in1k/*.parquet
  - split: validation
    path: validation/mobileone_s0.apple_in1k/*.parquet
- config_name: mobileone_s1.apple_in1k
  data_files:
  - split: train
    path: train/mobileone_s1.apple_in1k/*.parquet
  - split: validation
    path: validation/mobileone_s1.apple_in1k/*.parquet
- config_name: mobileone_s2.apple_in1k
  data_files:
  - split: train
    path: train/mobileone_s2.apple_in1k/*.parquet
  - split: validation
    path: validation/mobileone_s2.apple_in1k/*.parquet
- config_name: mobileone_s3.apple_in1k
  data_files:
  - split: train
    path: train/mobileone_s3.apple_in1k/*.parquet
  - split: validation
    path: validation/mobileone_s3.apple_in1k/*.parquet
- config_name: mobileone_s4.apple_in1k
  data_files:
  - split: train
    path: train/mobileone_s4.apple_in1k/*.parquet
  - split: validation
    path: validation/mobileone_s4.apple_in1k/*.parquet
- config_name: mobilevit_s.cvnets_in1k
  data_files:
  - split: train
    path: train/mobilevit_s.cvnets_in1k/*.parquet
  - split: validation
    path: validation/mobilevit_s.cvnets_in1k/*.parquet
- config_name: mobilevit_xs.cvnets_in1k
  data_files:
  - split: train
    path: train/mobilevit_xs.cvnets_in1k/*.parquet
  - split: validation
    path: validation/mobilevit_xs.cvnets_in1k/*.parquet
- config_name: mobilevit_xxs.cvnets_in1k
  data_files:
  - split: train
    path: train/mobilevit_xxs.cvnets_in1k/*.parquet
  - split: validation
    path: validation/mobilevit_xxs.cvnets_in1k/*.parquet
- config_name: mobilevitv2_050.cvnets_in1k
  data_files:
  - split: train
    path: train/mobilevitv2_050.cvnets_in1k/*.parquet
  - split: validation
    path: validation/mobilevitv2_050.cvnets_in1k/*.parquet
- config_name: mobilevitv2_075.cvnets_in1k
  data_files:
  - split: train
    path: train/mobilevitv2_075.cvnets_in1k/*.parquet
  - split: validation
    path: validation/mobilevitv2_075.cvnets_in1k/*.parquet
- config_name: mobilevitv2_100.cvnets_in1k
  data_files:
  - split: train
    path: train/mobilevitv2_100.cvnets_in1k/*.parquet
  - split: validation
    path: validation/mobilevitv2_100.cvnets_in1k/*.parquet
- config_name: mobilevitv2_125.cvnets_in1k
  data_files:
  - split: train
    path: train/mobilevitv2_125.cvnets_in1k/*.parquet
  - split: validation
    path: validation/mobilevitv2_125.cvnets_in1k/*.parquet
- config_name: mobilevitv2_150.cvnets_in1k
  data_files:
  - split: train
    path: train/mobilevitv2_150.cvnets_in1k/*.parquet
  - split: validation
    path: validation/mobilevitv2_150.cvnets_in1k/*.parquet
- config_name: mobilevitv2_150.cvnets_in22k_ft_in1k
  data_files:
  - split: train
    path: train/mobilevitv2_150.cvnets_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/mobilevitv2_150.cvnets_in22k_ft_in1k/*.parquet
- config_name: mobilevitv2_150.cvnets_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/mobilevitv2_150.cvnets_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/mobilevitv2_150.cvnets_in22k_ft_in1k_384/*.parquet
- config_name: mobilevitv2_175.cvnets_in1k
  data_files:
  - split: train
    path: train/mobilevitv2_175.cvnets_in1k/*.parquet
  - split: validation
    path: validation/mobilevitv2_175.cvnets_in1k/*.parquet
- config_name: mobilevitv2_175.cvnets_in22k_ft_in1k
  data_files:
  - split: train
    path: train/mobilevitv2_175.cvnets_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/mobilevitv2_175.cvnets_in22k_ft_in1k/*.parquet
- config_name: mobilevitv2_175.cvnets_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/mobilevitv2_175.cvnets_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/mobilevitv2_175.cvnets_in22k_ft_in1k_384/*.parquet
- config_name: mobilevitv2_200.cvnets_in1k
  data_files:
  - split: train
    path: train/mobilevitv2_200.cvnets_in1k/*.parquet
  - split: validation
    path: validation/mobilevitv2_200.cvnets_in1k/*.parquet
- config_name: mobilevitv2_200.cvnets_in22k_ft_in1k
  data_files:
  - split: train
    path: train/mobilevitv2_200.cvnets_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/mobilevitv2_200.cvnets_in22k_ft_in1k/*.parquet
- config_name: mobilevitv2_200.cvnets_in22k_ft_in1k_384
  data_files:
  - split: train
    path: train/mobilevitv2_200.cvnets_in22k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/mobilevitv2_200.cvnets_in22k_ft_in1k_384/*.parquet
- config_name: mvitv2_base.fb_in1k
  data_files:
  - split: train
    path: train/mvitv2_base.fb_in1k/*.parquet
  - split: validation
    path: validation/mvitv2_base.fb_in1k/*.parquet
- config_name: mvitv2_base_cls.fb_inw21k
  data_files:
  - split: train
    path: train/mvitv2_base_cls.fb_inw21k/*.parquet
  - split: validation
    path: validation/mvitv2_base_cls.fb_inw21k/*.parquet
- config_name: mvitv2_huge_cls.fb_inw21k
  data_files:
  - split: train
    path: train/mvitv2_huge_cls.fb_inw21k/*.parquet
  - split: validation
    path: validation/mvitv2_huge_cls.fb_inw21k/*.parquet
- config_name: mvitv2_large.fb_in1k
  data_files:
  - split: train
    path: train/mvitv2_large.fb_in1k/*.parquet
  - split: validation
    path: validation/mvitv2_large.fb_in1k/*.parquet
- config_name: mvitv2_large_cls.fb_inw21k
  data_files:
  - split: train
    path: train/mvitv2_large_cls.fb_inw21k/*.parquet
  - split: validation
    path: validation/mvitv2_large_cls.fb_inw21k/*.parquet
- config_name: mvitv2_small.fb_in1k
  data_files:
  - split: train
    path: train/mvitv2_small.fb_in1k/*.parquet
  - split: validation
    path: validation/mvitv2_small.fb_in1k/*.parquet
- config_name: mvitv2_tiny.fb_in1k
  data_files:
  - split: train
    path: train/mvitv2_tiny.fb_in1k/*.parquet
  - split: validation
    path: validation/mvitv2_tiny.fb_in1k/*.parquet
- config_name: naflexvit_base_patch16_gap.e300_s576_in1k
  data_files:
  - split: train
    path: train/naflexvit_base_patch16_gap.e300_s576_in1k/*.parquet
  - split: validation
    path: validation/naflexvit_base_patch16_gap.e300_s576_in1k/*.parquet
- config_name: naflexvit_base_patch16_par_gap.e300_s576_in1k
  data_files:
  - split: train
    path: train/naflexvit_base_patch16_par_gap.e300_s576_in1k/*.parquet
  - split: validation
    path: validation/naflexvit_base_patch16_par_gap.e300_s576_in1k/*.parquet
- config_name: naflexvit_base_patch16_parfac_gap.e300_s576_in1k
  data_files:
  - split: train
    path: train/naflexvit_base_patch16_parfac_gap.e300_s576_in1k/*.parquet
  - split: validation
    path: validation/naflexvit_base_patch16_parfac_gap.e300_s576_in1k/*.parquet
- config_name: naflexvit_base_patch16_siglip.v2_webli
  data_files:
  - split: train
    path: train/naflexvit_base_patch16_siglip.v2_webli/*.parquet
  - split: validation
    path: validation/naflexvit_base_patch16_siglip.v2_webli/*.parquet
- config_name: naflexvit_so400m_patch16_siglip.v2_webli
  data_files:
  - split: train
    path: train/naflexvit_so400m_patch16_siglip.v2_webli/*.parquet
  - split: validation
    path: validation/naflexvit_so400m_patch16_siglip.v2_webli/*.parquet
- config_name: nasnetalarge.tf_in1k
  data_files:
  - split: train
    path: train/nasnetalarge.tf_in1k/*.parquet
  - split: validation
    path: validation/nasnetalarge.tf_in1k/*.parquet
- config_name: nest_base_jx.goog_in1k
  data_files:
  - split: train
    path: train/nest_base_jx.goog_in1k/*.parquet
  - split: validation
    path: validation/nest_base_jx.goog_in1k/*.parquet
- config_name: nest_small_jx.goog_in1k
  data_files:
  - split: train
    path: train/nest_small_jx.goog_in1k/*.parquet
  - split: validation
    path: validation/nest_small_jx.goog_in1k/*.parquet
- config_name: nest_tiny_jx.goog_in1k
  data_files:
  - split: train
    path: train/nest_tiny_jx.goog_in1k/*.parquet
  - split: validation
    path: validation/nest_tiny_jx.goog_in1k/*.parquet
- config_name: nextvit_base.bd_in1k
  data_files:
  - split: train
    path: train/nextvit_base.bd_in1k/*.parquet
  - split: validation
    path: validation/nextvit_base.bd_in1k/*.parquet
- config_name: nextvit_base.bd_in1k_384
  data_files:
  - split: train
    path: train/nextvit_base.bd_in1k_384/*.parquet
  - split: validation
    path: validation/nextvit_base.bd_in1k_384/*.parquet
- config_name: nextvit_base.bd_ssld_6m_in1k
  data_files:
  - split: train
    path: train/nextvit_base.bd_ssld_6m_in1k/*.parquet
  - split: validation
    path: validation/nextvit_base.bd_ssld_6m_in1k/*.parquet
- config_name: nextvit_base.bd_ssld_6m_in1k_384
  data_files:
  - split: train
    path: train/nextvit_base.bd_ssld_6m_in1k_384/*.parquet
  - split: validation
    path: validation/nextvit_base.bd_ssld_6m_in1k_384/*.parquet
- config_name: nextvit_large.bd_in1k
  data_files:
  - split: train
    path: train/nextvit_large.bd_in1k/*.parquet
  - split: validation
    path: validation/nextvit_large.bd_in1k/*.parquet
- config_name: nextvit_large.bd_in1k_384
  data_files:
  - split: train
    path: train/nextvit_large.bd_in1k_384/*.parquet
  - split: validation
    path: validation/nextvit_large.bd_in1k_384/*.parquet
- config_name: nextvit_large.bd_ssld_6m_in1k
  data_files:
  - split: train
    path: train/nextvit_large.bd_ssld_6m_in1k/*.parquet
  - split: validation
    path: validation/nextvit_large.bd_ssld_6m_in1k/*.parquet
- config_name: nextvit_large.bd_ssld_6m_in1k_384
  data_files:
  - split: train
    path: train/nextvit_large.bd_ssld_6m_in1k_384/*.parquet
  - split: validation
    path: validation/nextvit_large.bd_ssld_6m_in1k_384/*.parquet
- config_name: nextvit_small.bd_in1k
  data_files:
  - split: train
    path: train/nextvit_small.bd_in1k/*.parquet
  - split: validation
    path: validation/nextvit_small.bd_in1k/*.parquet
- config_name: nextvit_small.bd_in1k_384
  data_files:
  - split: train
    path: train/nextvit_small.bd_in1k_384/*.parquet
  - split: validation
    path: validation/nextvit_small.bd_in1k_384/*.parquet
- config_name: nextvit_small.bd_ssld_6m_in1k
  data_files:
  - split: train
    path: train/nextvit_small.bd_ssld_6m_in1k/*.parquet
  - split: validation
    path: validation/nextvit_small.bd_ssld_6m_in1k/*.parquet
- config_name: nextvit_small.bd_ssld_6m_in1k_384
  data_files:
  - split: train
    path: train/nextvit_small.bd_ssld_6m_in1k_384/*.parquet
  - split: validation
    path: validation/nextvit_small.bd_ssld_6m_in1k_384/*.parquet
- config_name: nf_regnet_b1.ra2_in1k
  data_files:
  - split: train
    path: train/nf_regnet_b1.ra2_in1k/*.parquet
  - split: validation
    path: validation/nf_regnet_b1.ra2_in1k/*.parquet
- config_name: nf_resnet50.ra2_in1k
  data_files:
  - split: train
    path: train/nf_resnet50.ra2_in1k/*.parquet
  - split: validation
    path: validation/nf_resnet50.ra2_in1k/*.parquet
- config_name: nfnet_l0.ra2_in1k
  data_files:
  - split: train
    path: train/nfnet_l0.ra2_in1k/*.parquet
  - split: validation
    path: validation/nfnet_l0.ra2_in1k/*.parquet
- config_name: pit_b_224.in1k
  data_files:
  - split: train
    path: train/pit_b_224.in1k/*.parquet
  - split: validation
    path: validation/pit_b_224.in1k/*.parquet
- config_name: pit_b_distilled_224.in1k
  data_files:
  - split: train
    path: train/pit_b_distilled_224.in1k/*.parquet
  - split: validation
    path: validation/pit_b_distilled_224.in1k/*.parquet
- config_name: pit_s_224.in1k
  data_files:
  - split: train
    path: train/pit_s_224.in1k/*.parquet
  - split: validation
    path: validation/pit_s_224.in1k/*.parquet
- config_name: pit_s_distilled_224.in1k
  data_files:
  - split: train
    path: train/pit_s_distilled_224.in1k/*.parquet
  - split: validation
    path: validation/pit_s_distilled_224.in1k/*.parquet
- config_name: pit_ti_224.in1k
  data_files:
  - split: train
    path: train/pit_ti_224.in1k/*.parquet
  - split: validation
    path: validation/pit_ti_224.in1k/*.parquet
- config_name: pit_ti_distilled_224.in1k
  data_files:
  - split: train
    path: train/pit_ti_distilled_224.in1k/*.parquet
  - split: validation
    path: validation/pit_ti_distilled_224.in1k/*.parquet
- config_name: pit_xs_224.in1k
  data_files:
  - split: train
    path: train/pit_xs_224.in1k/*.parquet
  - split: validation
    path: validation/pit_xs_224.in1k/*.parquet
- config_name: pit_xs_distilled_224.in1k
  data_files:
  - split: train
    path: train/pit_xs_distilled_224.in1k/*.parquet
  - split: validation
    path: validation/pit_xs_distilled_224.in1k/*.parquet
- config_name: pnasnet5large.tf_in1k
  data_files:
  - split: train
    path: train/pnasnet5large.tf_in1k/*.parquet
  - split: validation
    path: validation/pnasnet5large.tf_in1k/*.parquet
- config_name: poolformer_m36.sail_in1k
  data_files:
  - split: train
    path: train/poolformer_m36.sail_in1k/*.parquet
  - split: validation
    path: validation/poolformer_m36.sail_in1k/*.parquet
- config_name: poolformer_m48.sail_in1k
  data_files:
  - split: train
    path: train/poolformer_m48.sail_in1k/*.parquet
  - split: validation
    path: validation/poolformer_m48.sail_in1k/*.parquet
- config_name: poolformer_s12.sail_in1k
  data_files:
  - split: train
    path: train/poolformer_s12.sail_in1k/*.parquet
  - split: validation
    path: validation/poolformer_s12.sail_in1k/*.parquet
- config_name: poolformer_s24.sail_in1k
  data_files:
  - split: train
    path: train/poolformer_s24.sail_in1k/*.parquet
  - split: validation
    path: validation/poolformer_s24.sail_in1k/*.parquet
- config_name: poolformer_s36.sail_in1k
  data_files:
  - split: train
    path: train/poolformer_s36.sail_in1k/*.parquet
  - split: validation
    path: validation/poolformer_s36.sail_in1k/*.parquet
- config_name: poolformerv2_m36.sail_in1k
  data_files:
  - split: train
    path: train/poolformerv2_m36.sail_in1k/*.parquet
  - split: validation
    path: validation/poolformerv2_m36.sail_in1k/*.parquet
- config_name: poolformerv2_m48.sail_in1k
  data_files:
  - split: train
    path: train/poolformerv2_m48.sail_in1k/*.parquet
  - split: validation
    path: validation/poolformerv2_m48.sail_in1k/*.parquet
- config_name: poolformerv2_s12.sail_in1k
  data_files:
  - split: train
    path: train/poolformerv2_s12.sail_in1k/*.parquet
  - split: validation
    path: validation/poolformerv2_s12.sail_in1k/*.parquet
- config_name: poolformerv2_s24.sail_in1k
  data_files:
  - split: train
    path: train/poolformerv2_s24.sail_in1k/*.parquet
  - split: validation
    path: validation/poolformerv2_s24.sail_in1k/*.parquet
- config_name: poolformerv2_s36.sail_in1k
  data_files:
  - split: train
    path: train/poolformerv2_s36.sail_in1k/*.parquet
  - split: validation
    path: validation/poolformerv2_s36.sail_in1k/*.parquet
- config_name: pvt_v2_b0.in1k
  data_files:
  - split: train
    path: train/pvt_v2_b0.in1k/*.parquet
  - split: validation
    path: validation/pvt_v2_b0.in1k/*.parquet
- config_name: pvt_v2_b1.in1k
  data_files:
  - split: train
    path: train/pvt_v2_b1.in1k/*.parquet
  - split: validation
    path: validation/pvt_v2_b1.in1k/*.parquet
- config_name: pvt_v2_b2.in1k
  data_files:
  - split: train
    path: train/pvt_v2_b2.in1k/*.parquet
  - split: validation
    path: validation/pvt_v2_b2.in1k/*.parquet
- config_name: pvt_v2_b2_li.in1k
  data_files:
  - split: train
    path: train/pvt_v2_b2_li.in1k/*.parquet
  - split: validation
    path: validation/pvt_v2_b2_li.in1k/*.parquet
- config_name: pvt_v2_b3.in1k
  data_files:
  - split: train
    path: train/pvt_v2_b3.in1k/*.parquet
  - split: validation
    path: validation/pvt_v2_b3.in1k/*.parquet
- config_name: pvt_v2_b4.in1k
  data_files:
  - split: train
    path: train/pvt_v2_b4.in1k/*.parquet
  - split: validation
    path: validation/pvt_v2_b4.in1k/*.parquet
- config_name: pvt_v2_b5.in1k
  data_files:
  - split: train
    path: train/pvt_v2_b5.in1k/*.parquet
  - split: validation
    path: validation/pvt_v2_b5.in1k/*.parquet
- config_name: rdnet_base.nv_in1k
  data_files:
  - split: train
    path: train/rdnet_base.nv_in1k/*.parquet
  - split: validation
    path: validation/rdnet_base.nv_in1k/*.parquet
- config_name: rdnet_large.nv_in1k
  data_files:
  - split: train
    path: train/rdnet_large.nv_in1k/*.parquet
  - split: validation
    path: validation/rdnet_large.nv_in1k/*.parquet
- config_name: rdnet_large.nv_in1k_ft_in1k_384
  data_files:
  - split: train
    path: train/rdnet_large.nv_in1k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/rdnet_large.nv_in1k_ft_in1k_384/*.parquet
- config_name: rdnet_small.nv_in1k
  data_files:
  - split: train
    path: train/rdnet_small.nv_in1k/*.parquet
  - split: validation
    path: validation/rdnet_small.nv_in1k/*.parquet
- config_name: rdnet_tiny.nv_in1k
  data_files:
  - split: train
    path: train/rdnet_tiny.nv_in1k/*.parquet
  - split: validation
    path: validation/rdnet_tiny.nv_in1k/*.parquet
- config_name: regnetv_040.ra3_in1k
  data_files:
  - split: train
    path: train/regnetv_040.ra3_in1k/*.parquet
  - split: validation
    path: validation/regnetv_040.ra3_in1k/*.parquet
- config_name: regnetv_064.ra3_in1k
  data_files:
  - split: train
    path: train/regnetv_064.ra3_in1k/*.parquet
  - split: validation
    path: validation/regnetv_064.ra3_in1k/*.parquet
- config_name: regnetx_002.pycls_in1k
  data_files:
  - split: train
    path: train/regnetx_002.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnetx_002.pycls_in1k/*.parquet
- config_name: regnetx_004.pycls_in1k
  data_files:
  - split: train
    path: train/regnetx_004.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnetx_004.pycls_in1k/*.parquet
- config_name: regnetx_004_tv.tv2_in1k
  data_files:
  - split: train
    path: train/regnetx_004_tv.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnetx_004_tv.tv2_in1k/*.parquet
- config_name: regnetx_006.pycls_in1k
  data_files:
  - split: train
    path: train/regnetx_006.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnetx_006.pycls_in1k/*.parquet
- config_name: regnetx_008.pycls_in1k
  data_files:
  - split: train
    path: train/regnetx_008.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnetx_008.pycls_in1k/*.parquet
- config_name: regnetx_008.tv2_in1k
  data_files:
  - split: train
    path: train/regnetx_008.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnetx_008.tv2_in1k/*.parquet
- config_name: regnetx_016.pycls_in1k
  data_files:
  - split: train
    path: train/regnetx_016.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnetx_016.pycls_in1k/*.parquet
- config_name: regnetx_016.tv2_in1k
  data_files:
  - split: train
    path: train/regnetx_016.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnetx_016.tv2_in1k/*.parquet
- config_name: regnetx_032.pycls_in1k
  data_files:
  - split: train
    path: train/regnetx_032.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnetx_032.pycls_in1k/*.parquet
- config_name: regnetx_032.tv2_in1k
  data_files:
  - split: train
    path: train/regnetx_032.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnetx_032.tv2_in1k/*.parquet
- config_name: regnetx_040.pycls_in1k
  data_files:
  - split: train
    path: train/regnetx_040.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnetx_040.pycls_in1k/*.parquet
- config_name: regnetx_064.pycls_in1k
  data_files:
  - split: train
    path: train/regnetx_064.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnetx_064.pycls_in1k/*.parquet
- config_name: regnetx_080.pycls_in1k
  data_files:
  - split: train
    path: train/regnetx_080.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnetx_080.pycls_in1k/*.parquet
- config_name: regnetx_080.tv2_in1k
  data_files:
  - split: train
    path: train/regnetx_080.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnetx_080.tv2_in1k/*.parquet
- config_name: regnetx_120.pycls_in1k
  data_files:
  - split: train
    path: train/regnetx_120.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnetx_120.pycls_in1k/*.parquet
- config_name: regnetx_160.pycls_in1k
  data_files:
  - split: train
    path: train/regnetx_160.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnetx_160.pycls_in1k/*.parquet
- config_name: regnetx_160.tv2_in1k
  data_files:
  - split: train
    path: train/regnetx_160.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnetx_160.tv2_in1k/*.parquet
- config_name: regnetx_320.pycls_in1k
  data_files:
  - split: train
    path: train/regnetx_320.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnetx_320.pycls_in1k/*.parquet
- config_name: regnetx_320.tv2_in1k
  data_files:
  - split: train
    path: train/regnetx_320.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnetx_320.tv2_in1k/*.parquet
- config_name: regnety_002.pycls_in1k
  data_files:
  - split: train
    path: train/regnety_002.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnety_002.pycls_in1k/*.parquet
- config_name: regnety_004.pycls_in1k
  data_files:
  - split: train
    path: train/regnety_004.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnety_004.pycls_in1k/*.parquet
- config_name: regnety_004.tv2_in1k
  data_files:
  - split: train
    path: train/regnety_004.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnety_004.tv2_in1k/*.parquet
- config_name: regnety_006.pycls_in1k
  data_files:
  - split: train
    path: train/regnety_006.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnety_006.pycls_in1k/*.parquet
- config_name: regnety_008.pycls_in1k
  data_files:
  - split: train
    path: train/regnety_008.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnety_008.pycls_in1k/*.parquet
- config_name: regnety_008_tv.tv2_in1k
  data_files:
  - split: train
    path: train/regnety_008_tv.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnety_008_tv.tv2_in1k/*.parquet
- config_name: regnety_016.pycls_in1k
  data_files:
  - split: train
    path: train/regnety_016.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnety_016.pycls_in1k/*.parquet
- config_name: regnety_016.tv2_in1k
  data_files:
  - split: train
    path: train/regnety_016.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnety_016.tv2_in1k/*.parquet
- config_name: regnety_032.pycls_in1k
  data_files:
  - split: train
    path: train/regnety_032.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnety_032.pycls_in1k/*.parquet
- config_name: regnety_032.ra_in1k
  data_files:
  - split: train
    path: train/regnety_032.ra_in1k/*.parquet
  - split: validation
    path: validation/regnety_032.ra_in1k/*.parquet
- config_name: regnety_032.tv2_in1k
  data_files:
  - split: train
    path: train/regnety_032.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnety_032.tv2_in1k/*.parquet
- config_name: regnety_040.pycls_in1k
  data_files:
  - split: train
    path: train/regnety_040.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnety_040.pycls_in1k/*.parquet
- config_name: regnety_040.ra3_in1k
  data_files:
  - split: train
    path: train/regnety_040.ra3_in1k/*.parquet
  - split: validation
    path: validation/regnety_040.ra3_in1k/*.parquet
- config_name: regnety_064.pycls_in1k
  data_files:
  - split: train
    path: train/regnety_064.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnety_064.pycls_in1k/*.parquet
- config_name: regnety_064.ra3_in1k
  data_files:
  - split: train
    path: train/regnety_064.ra3_in1k/*.parquet
  - split: validation
    path: validation/regnety_064.ra3_in1k/*.parquet
- config_name: regnety_080.pycls_in1k
  data_files:
  - split: train
    path: train/regnety_080.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnety_080.pycls_in1k/*.parquet
- config_name: regnety_080.ra3_in1k
  data_files:
  - split: train
    path: train/regnety_080.ra3_in1k/*.parquet
  - split: validation
    path: validation/regnety_080.ra3_in1k/*.parquet
- config_name: regnety_080_tv.tv2_in1k
  data_files:
  - split: train
    path: train/regnety_080_tv.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnety_080_tv.tv2_in1k/*.parquet
- config_name: regnety_120.pycls_in1k
  data_files:
  - split: train
    path: train/regnety_120.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnety_120.pycls_in1k/*.parquet
- config_name: regnety_120.sw_in12k
  data_files:
  - split: train
    path: train/regnety_120.sw_in12k/*.parquet
  - split: validation
    path: validation/regnety_120.sw_in12k/*.parquet
- config_name: regnety_120.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/regnety_120.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/regnety_120.sw_in12k_ft_in1k/*.parquet
- config_name: regnety_1280.seer
  data_files:
  - split: train
    path: train/regnety_1280.seer/*.parquet
  - split: validation
    path: validation/regnety_1280.seer/*.parquet
- config_name: regnety_1280.seer_ft_in1k
  data_files:
  - split: train
    path: train/regnety_1280.seer_ft_in1k/*.parquet
  - split: validation
    path: validation/regnety_1280.seer_ft_in1k/*.parquet
- config_name: regnety_1280.swag_ft_in1k
  data_files:
  - split: train
    path: train/regnety_1280.swag_ft_in1k/*.parquet
  - split: validation
    path: validation/regnety_1280.swag_ft_in1k/*.parquet
- config_name: regnety_1280.swag_lc_in1k
  data_files:
  - split: train
    path: train/regnety_1280.swag_lc_in1k/*.parquet
  - split: validation
    path: validation/regnety_1280.swag_lc_in1k/*.parquet
- config_name: regnety_160.deit_in1k
  data_files:
  - split: train
    path: train/regnety_160.deit_in1k/*.parquet
  - split: validation
    path: validation/regnety_160.deit_in1k/*.parquet
- config_name: regnety_160.lion_in12k_ft_in1k
  data_files:
  - split: train
    path: train/regnety_160.lion_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/regnety_160.lion_in12k_ft_in1k/*.parquet
- config_name: regnety_160.pycls_in1k
  data_files:
  - split: train
    path: train/regnety_160.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnety_160.pycls_in1k/*.parquet
- config_name: regnety_160.sw_in12k
  data_files:
  - split: train
    path: train/regnety_160.sw_in12k/*.parquet
  - split: validation
    path: validation/regnety_160.sw_in12k/*.parquet
- config_name: regnety_160.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/regnety_160.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/regnety_160.sw_in12k_ft_in1k/*.parquet
- config_name: regnety_160.swag_ft_in1k
  data_files:
  - split: train
    path: train/regnety_160.swag_ft_in1k/*.parquet
  - split: validation
    path: validation/regnety_160.swag_ft_in1k/*.parquet
- config_name: regnety_160.swag_lc_in1k
  data_files:
  - split: train
    path: train/regnety_160.swag_lc_in1k/*.parquet
  - split: validation
    path: validation/regnety_160.swag_lc_in1k/*.parquet
- config_name: regnety_160.tv2_in1k
  data_files:
  - split: train
    path: train/regnety_160.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnety_160.tv2_in1k/*.parquet
- config_name: regnety_2560.seer_ft_in1k
  data_files:
  - split: train
    path: train/regnety_2560.seer_ft_in1k/*.parquet
  - split: validation
    path: validation/regnety_2560.seer_ft_in1k/*.parquet
- config_name: regnety_320.pycls_in1k
  data_files:
  - split: train
    path: train/regnety_320.pycls_in1k/*.parquet
  - split: validation
    path: validation/regnety_320.pycls_in1k/*.parquet
- config_name: regnety_320.seer
  data_files:
  - split: train
    path: train/regnety_320.seer/*.parquet
  - split: validation
    path: validation/regnety_320.seer/*.parquet
- config_name: regnety_320.seer_ft_in1k
  data_files:
  - split: train
    path: train/regnety_320.seer_ft_in1k/*.parquet
  - split: validation
    path: validation/regnety_320.seer_ft_in1k/*.parquet
- config_name: regnety_320.swag_ft_in1k
  data_files:
  - split: train
    path: train/regnety_320.swag_ft_in1k/*.parquet
  - split: validation
    path: validation/regnety_320.swag_ft_in1k/*.parquet
- config_name: regnety_320.swag_lc_in1k
  data_files:
  - split: train
    path: train/regnety_320.swag_lc_in1k/*.parquet
  - split: validation
    path: validation/regnety_320.swag_lc_in1k/*.parquet
- config_name: regnety_320.tv2_in1k
  data_files:
  - split: train
    path: train/regnety_320.tv2_in1k/*.parquet
  - split: validation
    path: validation/regnety_320.tv2_in1k/*.parquet
- config_name: regnety_640.seer
  data_files:
  - split: train
    path: train/regnety_640.seer/*.parquet
  - split: validation
    path: validation/regnety_640.seer/*.parquet
- config_name: regnety_640.seer_ft_in1k
  data_files:
  - split: train
    path: train/regnety_640.seer_ft_in1k/*.parquet
  - split: validation
    path: validation/regnety_640.seer_ft_in1k/*.parquet
- config_name: regnetz_040.ra3_in1k
  data_files:
  - split: train
    path: train/regnetz_040.ra3_in1k/*.parquet
  - split: validation
    path: validation/regnetz_040.ra3_in1k/*.parquet
- config_name: regnetz_040_h.ra3_in1k
  data_files:
  - split: train
    path: train/regnetz_040_h.ra3_in1k/*.parquet
  - split: validation
    path: validation/regnetz_040_h.ra3_in1k/*.parquet
- config_name: regnetz_b16.ra3_in1k
  data_files:
  - split: train
    path: train/regnetz_b16.ra3_in1k/*.parquet
  - split: validation
    path: validation/regnetz_b16.ra3_in1k/*.parquet
- config_name: regnetz_c16.ra3_in1k
  data_files:
  - split: train
    path: train/regnetz_c16.ra3_in1k/*.parquet
  - split: validation
    path: validation/regnetz_c16.ra3_in1k/*.parquet
- config_name: regnetz_c16_evos.ch_in1k
  data_files:
  - split: train
    path: train/regnetz_c16_evos.ch_in1k/*.parquet
  - split: validation
    path: validation/regnetz_c16_evos.ch_in1k/*.parquet
- config_name: regnetz_d32.ra3_in1k
  data_files:
  - split: train
    path: train/regnetz_d32.ra3_in1k/*.parquet
  - split: validation
    path: validation/regnetz_d32.ra3_in1k/*.parquet
- config_name: regnetz_d8.ra3_in1k
  data_files:
  - split: train
    path: train/regnetz_d8.ra3_in1k/*.parquet
  - split: validation
    path: validation/regnetz_d8.ra3_in1k/*.parquet
- config_name: regnetz_d8_evos.ch_in1k
  data_files:
  - split: train
    path: train/regnetz_d8_evos.ch_in1k/*.parquet
  - split: validation
    path: validation/regnetz_d8_evos.ch_in1k/*.parquet
- config_name: regnetz_e8.ra3_in1k
  data_files:
  - split: train
    path: train/regnetz_e8.ra3_in1k/*.parquet
  - split: validation
    path: validation/regnetz_e8.ra3_in1k/*.parquet
- config_name: repghostnet_050.in1k
  data_files:
  - split: train
    path: train/repghostnet_050.in1k/*.parquet
  - split: validation
    path: validation/repghostnet_050.in1k/*.parquet
- config_name: repghostnet_058.in1k
  data_files:
  - split: train
    path: train/repghostnet_058.in1k/*.parquet
  - split: validation
    path: validation/repghostnet_058.in1k/*.parquet
- config_name: repghostnet_080.in1k
  data_files:
  - split: train
    path: train/repghostnet_080.in1k/*.parquet
  - split: validation
    path: validation/repghostnet_080.in1k/*.parquet
- config_name: repghostnet_100.in1k
  data_files:
  - split: train
    path: train/repghostnet_100.in1k/*.parquet
  - split: validation
    path: validation/repghostnet_100.in1k/*.parquet
- config_name: repghostnet_111.in1k
  data_files:
  - split: train
    path: train/repghostnet_111.in1k/*.parquet
  - split: validation
    path: validation/repghostnet_111.in1k/*.parquet
- config_name: repghostnet_130.in1k
  data_files:
  - split: train
    path: train/repghostnet_130.in1k/*.parquet
  - split: validation
    path: validation/repghostnet_130.in1k/*.parquet
- config_name: repghostnet_150.in1k
  data_files:
  - split: train
    path: train/repghostnet_150.in1k/*.parquet
  - split: validation
    path: validation/repghostnet_150.in1k/*.parquet
- config_name: repghostnet_200.in1k
  data_files:
  - split: train
    path: train/repghostnet_200.in1k/*.parquet
  - split: validation
    path: validation/repghostnet_200.in1k/*.parquet
- config_name: repvgg_a0.rvgg_in1k
  data_files:
  - split: train
    path: train/repvgg_a0.rvgg_in1k/*.parquet
  - split: validation
    path: validation/repvgg_a0.rvgg_in1k/*.parquet
- config_name: repvgg_a1.rvgg_in1k
  data_files:
  - split: train
    path: train/repvgg_a1.rvgg_in1k/*.parquet
  - split: validation
    path: validation/repvgg_a1.rvgg_in1k/*.parquet
- config_name: repvgg_a2.rvgg_in1k
  data_files:
  - split: train
    path: train/repvgg_a2.rvgg_in1k/*.parquet
  - split: validation
    path: validation/repvgg_a2.rvgg_in1k/*.parquet
- config_name: repvgg_b0.rvgg_in1k
  data_files:
  - split: train
    path: train/repvgg_b0.rvgg_in1k/*.parquet
  - split: validation
    path: validation/repvgg_b0.rvgg_in1k/*.parquet
- config_name: repvgg_b1.rvgg_in1k
  data_files:
  - split: train
    path: train/repvgg_b1.rvgg_in1k/*.parquet
  - split: validation
    path: validation/repvgg_b1.rvgg_in1k/*.parquet
- config_name: repvgg_b1g4.rvgg_in1k
  data_files:
  - split: train
    path: train/repvgg_b1g4.rvgg_in1k/*.parquet
  - split: validation
    path: validation/repvgg_b1g4.rvgg_in1k/*.parquet
- config_name: repvgg_b2.rvgg_in1k
  data_files:
  - split: train
    path: train/repvgg_b2.rvgg_in1k/*.parquet
  - split: validation
    path: validation/repvgg_b2.rvgg_in1k/*.parquet
- config_name: repvgg_b2g4.rvgg_in1k
  data_files:
  - split: train
    path: train/repvgg_b2g4.rvgg_in1k/*.parquet
  - split: validation
    path: validation/repvgg_b2g4.rvgg_in1k/*.parquet
- config_name: repvgg_b3.rvgg_in1k
  data_files:
  - split: train
    path: train/repvgg_b3.rvgg_in1k/*.parquet
  - split: validation
    path: validation/repvgg_b3.rvgg_in1k/*.parquet
- config_name: repvgg_b3g4.rvgg_in1k
  data_files:
  - split: train
    path: train/repvgg_b3g4.rvgg_in1k/*.parquet
  - split: validation
    path: validation/repvgg_b3g4.rvgg_in1k/*.parquet
- config_name: repvgg_d2se.rvgg_in1k
  data_files:
  - split: train
    path: train/repvgg_d2se.rvgg_in1k/*.parquet
  - split: validation
    path: validation/repvgg_d2se.rvgg_in1k/*.parquet
- config_name: repvit_m0_9.dist_300e_in1k
  data_files:
  - split: train
    path: train/repvit_m0_9.dist_300e_in1k/*.parquet
  - split: validation
    path: validation/repvit_m0_9.dist_300e_in1k/*.parquet
- config_name: repvit_m0_9.dist_450e_in1k
  data_files:
  - split: train
    path: train/repvit_m0_9.dist_450e_in1k/*.parquet
  - split: validation
    path: validation/repvit_m0_9.dist_450e_in1k/*.parquet
- config_name: repvit_m1.dist_in1k
  data_files:
  - split: train
    path: train/repvit_m1.dist_in1k/*.parquet
  - split: validation
    path: validation/repvit_m1.dist_in1k/*.parquet
- config_name: repvit_m1_0.dist_300e_in1k
  data_files:
  - split: train
    path: train/repvit_m1_0.dist_300e_in1k/*.parquet
  - split: validation
    path: validation/repvit_m1_0.dist_300e_in1k/*.parquet
- config_name: repvit_m1_0.dist_450e_in1k
  data_files:
  - split: train
    path: train/repvit_m1_0.dist_450e_in1k/*.parquet
  - split: validation
    path: validation/repvit_m1_0.dist_450e_in1k/*.parquet
- config_name: repvit_m1_1.dist_300e_in1k
  data_files:
  - split: train
    path: train/repvit_m1_1.dist_300e_in1k/*.parquet
  - split: validation
    path: validation/repvit_m1_1.dist_300e_in1k/*.parquet
- config_name: repvit_m1_1.dist_450e_in1k
  data_files:
  - split: train
    path: train/repvit_m1_1.dist_450e_in1k/*.parquet
  - split: validation
    path: validation/repvit_m1_1.dist_450e_in1k/*.parquet
- config_name: repvit_m1_5.dist_300e_in1k
  data_files:
  - split: train
    path: train/repvit_m1_5.dist_300e_in1k/*.parquet
  - split: validation
    path: validation/repvit_m1_5.dist_300e_in1k/*.parquet
- config_name: repvit_m1_5.dist_450e_in1k
  data_files:
  - split: train
    path: train/repvit_m1_5.dist_450e_in1k/*.parquet
  - split: validation
    path: validation/repvit_m1_5.dist_450e_in1k/*.parquet
- config_name: repvit_m2.dist_in1k
  data_files:
  - split: train
    path: train/repvit_m2.dist_in1k/*.parquet
  - split: validation
    path: validation/repvit_m2.dist_in1k/*.parquet
- config_name: repvit_m2_3.dist_300e_in1k
  data_files:
  - split: train
    path: train/repvit_m2_3.dist_300e_in1k/*.parquet
  - split: validation
    path: validation/repvit_m2_3.dist_300e_in1k/*.parquet
- config_name: repvit_m2_3.dist_450e_in1k
  data_files:
  - split: train
    path: train/repvit_m2_3.dist_450e_in1k/*.parquet
  - split: validation
    path: validation/repvit_m2_3.dist_450e_in1k/*.parquet
- config_name: repvit_m3.dist_in1k
  data_files:
  - split: train
    path: train/repvit_m3.dist_in1k/*.parquet
  - split: validation
    path: validation/repvit_m3.dist_in1k/*.parquet
- config_name: res2net101_26w_4s.in1k
  data_files:
  - split: train
    path: train/res2net101_26w_4s.in1k/*.parquet
  - split: validation
    path: validation/res2net101_26w_4s.in1k/*.parquet
- config_name: res2net101d.in1k
  data_files:
  - split: train
    path: train/res2net101d.in1k/*.parquet
  - split: validation
    path: validation/res2net101d.in1k/*.parquet
- config_name: res2net50_14w_8s.in1k
  data_files:
  - split: train
    path: train/res2net50_14w_8s.in1k/*.parquet
  - split: validation
    path: validation/res2net50_14w_8s.in1k/*.parquet
- config_name: res2net50_26w_4s.in1k
  data_files:
  - split: train
    path: train/res2net50_26w_4s.in1k/*.parquet
  - split: validation
    path: validation/res2net50_26w_4s.in1k/*.parquet
- config_name: res2net50_26w_6s.in1k
  data_files:
  - split: train
    path: train/res2net50_26w_6s.in1k/*.parquet
  - split: validation
    path: validation/res2net50_26w_6s.in1k/*.parquet
- config_name: res2net50_26w_8s.in1k
  data_files:
  - split: train
    path: train/res2net50_26w_8s.in1k/*.parquet
  - split: validation
    path: validation/res2net50_26w_8s.in1k/*.parquet
- config_name: res2net50_48w_2s.in1k
  data_files:
  - split: train
    path: train/res2net50_48w_2s.in1k/*.parquet
  - split: validation
    path: validation/res2net50_48w_2s.in1k/*.parquet
- config_name: res2net50d.in1k
  data_files:
  - split: train
    path: train/res2net50d.in1k/*.parquet
  - split: validation
    path: validation/res2net50d.in1k/*.parquet
- config_name: res2next50.in1k
  data_files:
  - split: train
    path: train/res2next50.in1k/*.parquet
  - split: validation
    path: validation/res2next50.in1k/*.parquet
- config_name: resmlp_12_224.fb_dino
  data_files:
  - split: train
    path: train/resmlp_12_224.fb_dino/*.parquet
  - split: validation
    path: validation/resmlp_12_224.fb_dino/*.parquet
- config_name: resmlp_12_224.fb_distilled_in1k
  data_files:
  - split: train
    path: train/resmlp_12_224.fb_distilled_in1k/*.parquet
  - split: validation
    path: validation/resmlp_12_224.fb_distilled_in1k/*.parquet
- config_name: resmlp_12_224.fb_in1k
  data_files:
  - split: train
    path: train/resmlp_12_224.fb_in1k/*.parquet
  - split: validation
    path: validation/resmlp_12_224.fb_in1k/*.parquet
- config_name: resmlp_24_224.fb_dino
  data_files:
  - split: train
    path: train/resmlp_24_224.fb_dino/*.parquet
  - split: validation
    path: validation/resmlp_24_224.fb_dino/*.parquet
- config_name: resmlp_24_224.fb_distilled_in1k
  data_files:
  - split: train
    path: train/resmlp_24_224.fb_distilled_in1k/*.parquet
  - split: validation
    path: validation/resmlp_24_224.fb_distilled_in1k/*.parquet
- config_name: resmlp_24_224.fb_in1k
  data_files:
  - split: train
    path: train/resmlp_24_224.fb_in1k/*.parquet
  - split: validation
    path: validation/resmlp_24_224.fb_in1k/*.parquet
- config_name: resmlp_36_224.fb_distilled_in1k
  data_files:
  - split: train
    path: train/resmlp_36_224.fb_distilled_in1k/*.parquet
  - split: validation
    path: validation/resmlp_36_224.fb_distilled_in1k/*.parquet
- config_name: resmlp_36_224.fb_in1k
  data_files:
  - split: train
    path: train/resmlp_36_224.fb_in1k/*.parquet
  - split: validation
    path: validation/resmlp_36_224.fb_in1k/*.parquet
- config_name: resmlp_big_24_224.fb_distilled_in1k
  data_files:
  - split: train
    path: train/resmlp_big_24_224.fb_distilled_in1k/*.parquet
  - split: validation
    path: validation/resmlp_big_24_224.fb_distilled_in1k/*.parquet
- config_name: resmlp_big_24_224.fb_in1k
  data_files:
  - split: train
    path: train/resmlp_big_24_224.fb_in1k/*.parquet
  - split: validation
    path: validation/resmlp_big_24_224.fb_in1k/*.parquet
- config_name: resmlp_big_24_224.fb_in22k_ft_in1k
  data_files:
  - split: train
    path: train/resmlp_big_24_224.fb_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/resmlp_big_24_224.fb_in22k_ft_in1k/*.parquet
- config_name: resnest101e.in1k
  data_files:
  - split: train
    path: train/resnest101e.in1k/*.parquet
  - split: validation
    path: validation/resnest101e.in1k/*.parquet
- config_name: resnest14d.gluon_in1k
  data_files:
  - split: train
    path: train/resnest14d.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnest14d.gluon_in1k/*.parquet
- config_name: resnest200e.in1k
  data_files:
  - split: train
    path: train/resnest200e.in1k/*.parquet
  - split: validation
    path: validation/resnest200e.in1k/*.parquet
- config_name: resnest269e.in1k
  data_files:
  - split: train
    path: train/resnest269e.in1k/*.parquet
  - split: validation
    path: validation/resnest269e.in1k/*.parquet
- config_name: resnest26d.gluon_in1k
  data_files:
  - split: train
    path: train/resnest26d.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnest26d.gluon_in1k/*.parquet
- config_name: resnest50d.in1k
  data_files:
  - split: train
    path: train/resnest50d.in1k/*.parquet
  - split: validation
    path: validation/resnest50d.in1k/*.parquet
- config_name: resnest50d_1s4x24d.in1k
  data_files:
  - split: train
    path: train/resnest50d_1s4x24d.in1k/*.parquet
  - split: validation
    path: validation/resnest50d_1s4x24d.in1k/*.parquet
- config_name: resnest50d_4s2x40d.in1k
  data_files:
  - split: train
    path: train/resnest50d_4s2x40d.in1k/*.parquet
  - split: validation
    path: validation/resnest50d_4s2x40d.in1k/*.parquet
- config_name: resnet101.a1_in1k
  data_files:
  - split: train
    path: train/resnet101.a1_in1k/*.parquet
  - split: validation
    path: validation/resnet101.a1_in1k/*.parquet
- config_name: resnet101.a1h_in1k
  data_files:
  - split: train
    path: train/resnet101.a1h_in1k/*.parquet
  - split: validation
    path: validation/resnet101.a1h_in1k/*.parquet
- config_name: resnet101.a2_in1k
  data_files:
  - split: train
    path: train/resnet101.a2_in1k/*.parquet
  - split: validation
    path: validation/resnet101.a2_in1k/*.parquet
- config_name: resnet101.a3_in1k
  data_files:
  - split: train
    path: train/resnet101.a3_in1k/*.parquet
  - split: validation
    path: validation/resnet101.a3_in1k/*.parquet
- config_name: resnet101.gluon_in1k
  data_files:
  - split: train
    path: train/resnet101.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet101.gluon_in1k/*.parquet
- config_name: resnet101.tv2_in1k
  data_files:
  - split: train
    path: train/resnet101.tv2_in1k/*.parquet
  - split: validation
    path: validation/resnet101.tv2_in1k/*.parquet
- config_name: resnet101.tv_in1k
  data_files:
  - split: train
    path: train/resnet101.tv_in1k/*.parquet
  - split: validation
    path: validation/resnet101.tv_in1k/*.parquet
- config_name: resnet101_clip.openai
  data_files:
  - split: train
    path: train/resnet101_clip.openai/*.parquet
  - split: validation
    path: validation/resnet101_clip.openai/*.parquet
- config_name: resnet101_clip.yfcc15m
  data_files:
  - split: train
    path: train/resnet101_clip.yfcc15m/*.parquet
  - split: validation
    path: validation/resnet101_clip.yfcc15m/*.parquet
- config_name: resnet101_clip_gap.openai
  data_files:
  - split: train
    path: train/resnet101_clip_gap.openai/*.parquet
  - split: validation
    path: validation/resnet101_clip_gap.openai/*.parquet
- config_name: resnet101_clip_gap.yfcc15m
  data_files:
  - split: train
    path: train/resnet101_clip_gap.yfcc15m/*.parquet
  - split: validation
    path: validation/resnet101_clip_gap.yfcc15m/*.parquet
- config_name: resnet101c.gluon_in1k
  data_files:
  - split: train
    path: train/resnet101c.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet101c.gluon_in1k/*.parquet
- config_name: resnet101d.gluon_in1k
  data_files:
  - split: train
    path: train/resnet101d.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet101d.gluon_in1k/*.parquet
- config_name: resnet101d.ra2_in1k
  data_files:
  - split: train
    path: train/resnet101d.ra2_in1k/*.parquet
  - split: validation
    path: validation/resnet101d.ra2_in1k/*.parquet
- config_name: resnet101s.gluon_in1k
  data_files:
  - split: train
    path: train/resnet101s.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet101s.gluon_in1k/*.parquet
- config_name: resnet10t.c3_in1k
  data_files:
  - split: train
    path: train/resnet10t.c3_in1k/*.parquet
  - split: validation
    path: validation/resnet10t.c3_in1k/*.parquet
- config_name: resnet14t.c3_in1k
  data_files:
  - split: train
    path: train/resnet14t.c3_in1k/*.parquet
  - split: validation
    path: validation/resnet14t.c3_in1k/*.parquet
- config_name: resnet152.a1_in1k
  data_files:
  - split: train
    path: train/resnet152.a1_in1k/*.parquet
  - split: validation
    path: validation/resnet152.a1_in1k/*.parquet
- config_name: resnet152.a1h_in1k
  data_files:
  - split: train
    path: train/resnet152.a1h_in1k/*.parquet
  - split: validation
    path: validation/resnet152.a1h_in1k/*.parquet
- config_name: resnet152.a2_in1k
  data_files:
  - split: train
    path: train/resnet152.a2_in1k/*.parquet
  - split: validation
    path: validation/resnet152.a2_in1k/*.parquet
- config_name: resnet152.a3_in1k
  data_files:
  - split: train
    path: train/resnet152.a3_in1k/*.parquet
  - split: validation
    path: validation/resnet152.a3_in1k/*.parquet
- config_name: resnet152.gluon_in1k
  data_files:
  - split: train
    path: train/resnet152.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet152.gluon_in1k/*.parquet
- config_name: resnet152.tv2_in1k
  data_files:
  - split: train
    path: train/resnet152.tv2_in1k/*.parquet
  - split: validation
    path: validation/resnet152.tv2_in1k/*.parquet
- config_name: resnet152.tv_in1k
  data_files:
  - split: train
    path: train/resnet152.tv_in1k/*.parquet
  - split: validation
    path: validation/resnet152.tv_in1k/*.parquet
- config_name: resnet152c.gluon_in1k
  data_files:
  - split: train
    path: train/resnet152c.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet152c.gluon_in1k/*.parquet
- config_name: resnet152d.gluon_in1k
  data_files:
  - split: train
    path: train/resnet152d.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet152d.gluon_in1k/*.parquet
- config_name: resnet152d.ra2_in1k
  data_files:
  - split: train
    path: train/resnet152d.ra2_in1k/*.parquet
  - split: validation
    path: validation/resnet152d.ra2_in1k/*.parquet
- config_name: resnet152s.gluon_in1k
  data_files:
  - split: train
    path: train/resnet152s.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet152s.gluon_in1k/*.parquet
- config_name: resnet18.a1_in1k
  data_files:
  - split: train
    path: train/resnet18.a1_in1k/*.parquet
  - split: validation
    path: validation/resnet18.a1_in1k/*.parquet
- config_name: resnet18.a2_in1k
  data_files:
  - split: train
    path: train/resnet18.a2_in1k/*.parquet
  - split: validation
    path: validation/resnet18.a2_in1k/*.parquet
- config_name: resnet18.a3_in1k
  data_files:
  - split: train
    path: train/resnet18.a3_in1k/*.parquet
  - split: validation
    path: validation/resnet18.a3_in1k/*.parquet
- config_name: resnet18.fb_ssl_yfcc100m_ft_in1k
  data_files:
  - split: train
    path: train/resnet18.fb_ssl_yfcc100m_ft_in1k/*.parquet
  - split: validation
    path: validation/resnet18.fb_ssl_yfcc100m_ft_in1k/*.parquet
- config_name: resnet18.fb_swsl_ig1b_ft_in1k
  data_files:
  - split: train
    path: train/resnet18.fb_swsl_ig1b_ft_in1k/*.parquet
  - split: validation
    path: validation/resnet18.fb_swsl_ig1b_ft_in1k/*.parquet
- config_name: resnet18.gluon_in1k
  data_files:
  - split: train
    path: train/resnet18.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet18.gluon_in1k/*.parquet
- config_name: resnet18.tv_in1k
  data_files:
  - split: train
    path: train/resnet18.tv_in1k/*.parquet
  - split: validation
    path: validation/resnet18.tv_in1k/*.parquet
- config_name: resnet18d.ra2_in1k
  data_files:
  - split: train
    path: train/resnet18d.ra2_in1k/*.parquet
  - split: validation
    path: validation/resnet18d.ra2_in1k/*.parquet
- config_name: resnet18d.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/resnet18d.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/resnet18d.ra4_e3600_r224_in1k/*.parquet
- config_name: resnet200d.ra2_in1k
  data_files:
  - split: train
    path: train/resnet200d.ra2_in1k/*.parquet
  - split: validation
    path: validation/resnet200d.ra2_in1k/*.parquet
- config_name: resnet26.bt_in1k
  data_files:
  - split: train
    path: train/resnet26.bt_in1k/*.parquet
  - split: validation
    path: validation/resnet26.bt_in1k/*.parquet
- config_name: resnet26d.bt_in1k
  data_files:
  - split: train
    path: train/resnet26d.bt_in1k/*.parquet
  - split: validation
    path: validation/resnet26d.bt_in1k/*.parquet
- config_name: resnet26t.ra2_in1k
  data_files:
  - split: train
    path: train/resnet26t.ra2_in1k/*.parquet
  - split: validation
    path: validation/resnet26t.ra2_in1k/*.parquet
- config_name: resnet32ts.ra2_in1k
  data_files:
  - split: train
    path: train/resnet32ts.ra2_in1k/*.parquet
  - split: validation
    path: validation/resnet32ts.ra2_in1k/*.parquet
- config_name: resnet33ts.ra2_in1k
  data_files:
  - split: train
    path: train/resnet33ts.ra2_in1k/*.parquet
  - split: validation
    path: validation/resnet33ts.ra2_in1k/*.parquet
- config_name: resnet34.a1_in1k
  data_files:
  - split: train
    path: train/resnet34.a1_in1k/*.parquet
  - split: validation
    path: validation/resnet34.a1_in1k/*.parquet
- config_name: resnet34.a2_in1k
  data_files:
  - split: train
    path: train/resnet34.a2_in1k/*.parquet
  - split: validation
    path: validation/resnet34.a2_in1k/*.parquet
- config_name: resnet34.a3_in1k
  data_files:
  - split: train
    path: train/resnet34.a3_in1k/*.parquet
  - split: validation
    path: validation/resnet34.a3_in1k/*.parquet
- config_name: resnet34.bt_in1k
  data_files:
  - split: train
    path: train/resnet34.bt_in1k/*.parquet
  - split: validation
    path: validation/resnet34.bt_in1k/*.parquet
- config_name: resnet34.gluon_in1k
  data_files:
  - split: train
    path: train/resnet34.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet34.gluon_in1k/*.parquet
- config_name: resnet34.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/resnet34.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/resnet34.ra4_e3600_r224_in1k/*.parquet
- config_name: resnet34.tv_in1k
  data_files:
  - split: train
    path: train/resnet34.tv_in1k/*.parquet
  - split: validation
    path: validation/resnet34.tv_in1k/*.parquet
- config_name: resnet34d.ra2_in1k
  data_files:
  - split: train
    path: train/resnet34d.ra2_in1k/*.parquet
  - split: validation
    path: validation/resnet34d.ra2_in1k/*.parquet
- config_name: resnet50.a1_in1k
  data_files:
  - split: train
    path: train/resnet50.a1_in1k/*.parquet
  - split: validation
    path: validation/resnet50.a1_in1k/*.parquet
- config_name: resnet50.a1h_in1k
  data_files:
  - split: train
    path: train/resnet50.a1h_in1k/*.parquet
  - split: validation
    path: validation/resnet50.a1h_in1k/*.parquet
- config_name: resnet50.a2_in1k
  data_files:
  - split: train
    path: train/resnet50.a2_in1k/*.parquet
  - split: validation
    path: validation/resnet50.a2_in1k/*.parquet
- config_name: resnet50.a3_in1k
  data_files:
  - split: train
    path: train/resnet50.a3_in1k/*.parquet
  - split: validation
    path: validation/resnet50.a3_in1k/*.parquet
- config_name: resnet50.am_in1k
  data_files:
  - split: train
    path: train/resnet50.am_in1k/*.parquet
  - split: validation
    path: validation/resnet50.am_in1k/*.parquet
- config_name: resnet50.b1k_in1k
  data_files:
  - split: train
    path: train/resnet50.b1k_in1k/*.parquet
  - split: validation
    path: validation/resnet50.b1k_in1k/*.parquet
- config_name: resnet50.b2k_in1k
  data_files:
  - split: train
    path: train/resnet50.b2k_in1k/*.parquet
  - split: validation
    path: validation/resnet50.b2k_in1k/*.parquet
- config_name: resnet50.bt_in1k
  data_files:
  - split: train
    path: train/resnet50.bt_in1k/*.parquet
  - split: validation
    path: validation/resnet50.bt_in1k/*.parquet
- config_name: resnet50.c1_in1k
  data_files:
  - split: train
    path: train/resnet50.c1_in1k/*.parquet
  - split: validation
    path: validation/resnet50.c1_in1k/*.parquet
- config_name: resnet50.c2_in1k
  data_files:
  - split: train
    path: train/resnet50.c2_in1k/*.parquet
  - split: validation
    path: validation/resnet50.c2_in1k/*.parquet
- config_name: resnet50.d_in1k
  data_files:
  - split: train
    path: train/resnet50.d_in1k/*.parquet
  - split: validation
    path: validation/resnet50.d_in1k/*.parquet
- config_name: resnet50.fb_ssl_yfcc100m_ft_in1k
  data_files:
  - split: train
    path: train/resnet50.fb_ssl_yfcc100m_ft_in1k/*.parquet
  - split: validation
    path: validation/resnet50.fb_ssl_yfcc100m_ft_in1k/*.parquet
- config_name: resnet50.fb_swsl_ig1b_ft_in1k
  data_files:
  - split: train
    path: train/resnet50.fb_swsl_ig1b_ft_in1k/*.parquet
  - split: validation
    path: validation/resnet50.fb_swsl_ig1b_ft_in1k/*.parquet
- config_name: resnet50.gluon_in1k
  data_files:
  - split: train
    path: train/resnet50.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet50.gluon_in1k/*.parquet
- config_name: resnet50.ra_in1k
  data_files:
  - split: train
    path: train/resnet50.ra_in1k/*.parquet
  - split: validation
    path: validation/resnet50.ra_in1k/*.parquet
- config_name: resnet50.ram_in1k
  data_files:
  - split: train
    path: train/resnet50.ram_in1k/*.parquet
  - split: validation
    path: validation/resnet50.ram_in1k/*.parquet
- config_name: resnet50.tv2_in1k
  data_files:
  - split: train
    path: train/resnet50.tv2_in1k/*.parquet
  - split: validation
    path: validation/resnet50.tv2_in1k/*.parquet
- config_name: resnet50.tv_in1k
  data_files:
  - split: train
    path: train/resnet50.tv_in1k/*.parquet
  - split: validation
    path: validation/resnet50.tv_in1k/*.parquet
- config_name: resnet50_clip.cc12m
  data_files:
  - split: train
    path: train/resnet50_clip.cc12m/*.parquet
  - split: validation
    path: validation/resnet50_clip.cc12m/*.parquet
- config_name: resnet50_clip.openai
  data_files:
  - split: train
    path: train/resnet50_clip.openai/*.parquet
  - split: validation
    path: validation/resnet50_clip.openai/*.parquet
- config_name: resnet50_clip.yfcc15m
  data_files:
  - split: train
    path: train/resnet50_clip.yfcc15m/*.parquet
  - split: validation
    path: validation/resnet50_clip.yfcc15m/*.parquet
- config_name: resnet50_clip_gap.cc12m
  data_files:
  - split: train
    path: train/resnet50_clip_gap.cc12m/*.parquet
  - split: validation
    path: validation/resnet50_clip_gap.cc12m/*.parquet
- config_name: resnet50_clip_gap.openai
  data_files:
  - split: train
    path: train/resnet50_clip_gap.openai/*.parquet
  - split: validation
    path: validation/resnet50_clip_gap.openai/*.parquet
- config_name: resnet50_clip_gap.yfcc15m
  data_files:
  - split: train
    path: train/resnet50_clip_gap.yfcc15m/*.parquet
  - split: validation
    path: validation/resnet50_clip_gap.yfcc15m/*.parquet
- config_name: resnet50_gn.a1h_in1k
  data_files:
  - split: train
    path: train/resnet50_gn.a1h_in1k/*.parquet
  - split: validation
    path: validation/resnet50_gn.a1h_in1k/*.parquet
- config_name: resnet50c.gluon_in1k
  data_files:
  - split: train
    path: train/resnet50c.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet50c.gluon_in1k/*.parquet
- config_name: resnet50d.a1_in1k
  data_files:
  - split: train
    path: train/resnet50d.a1_in1k/*.parquet
  - split: validation
    path: validation/resnet50d.a1_in1k/*.parquet
- config_name: resnet50d.a2_in1k
  data_files:
  - split: train
    path: train/resnet50d.a2_in1k/*.parquet
  - split: validation
    path: validation/resnet50d.a2_in1k/*.parquet
- config_name: resnet50d.a3_in1k
  data_files:
  - split: train
    path: train/resnet50d.a3_in1k/*.parquet
  - split: validation
    path: validation/resnet50d.a3_in1k/*.parquet
- config_name: resnet50d.gluon_in1k
  data_files:
  - split: train
    path: train/resnet50d.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet50d.gluon_in1k/*.parquet
- config_name: resnet50d.ra2_in1k
  data_files:
  - split: train
    path: train/resnet50d.ra2_in1k/*.parquet
  - split: validation
    path: validation/resnet50d.ra2_in1k/*.parquet
- config_name: resnet50d.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/resnet50d.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/resnet50d.ra4_e3600_r224_in1k/*.parquet
- config_name: resnet50s.gluon_in1k
  data_files:
  - split: train
    path: train/resnet50s.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnet50s.gluon_in1k/*.parquet
- config_name: resnet50x16_clip.openai
  data_files:
  - split: train
    path: train/resnet50x16_clip.openai/*.parquet
  - split: validation
    path: validation/resnet50x16_clip.openai/*.parquet
- config_name: resnet50x16_clip_gap.openai
  data_files:
  - split: train
    path: train/resnet50x16_clip_gap.openai/*.parquet
  - split: validation
    path: validation/resnet50x16_clip_gap.openai/*.parquet
- config_name: resnet50x4_clip.openai
  data_files:
  - split: train
    path: train/resnet50x4_clip.openai/*.parquet
  - split: validation
    path: validation/resnet50x4_clip.openai/*.parquet
- config_name: resnet50x4_clip_gap.openai
  data_files:
  - split: train
    path: train/resnet50x4_clip_gap.openai/*.parquet
  - split: validation
    path: validation/resnet50x4_clip_gap.openai/*.parquet
- config_name: resnet50x64_clip.openai
  data_files:
  - split: train
    path: train/resnet50x64_clip.openai/*.parquet
  - split: validation
    path: validation/resnet50x64_clip.openai/*.parquet
- config_name: resnet50x64_clip_gap.openai
  data_files:
  - split: train
    path: train/resnet50x64_clip_gap.openai/*.parquet
  - split: validation
    path: validation/resnet50x64_clip_gap.openai/*.parquet
- config_name: resnet51q.ra2_in1k
  data_files:
  - split: train
    path: train/resnet51q.ra2_in1k/*.parquet
  - split: validation
    path: validation/resnet51q.ra2_in1k/*.parquet
- config_name: resnet61q.ra2_in1k
  data_files:
  - split: train
    path: train/resnet61q.ra2_in1k/*.parquet
  - split: validation
    path: validation/resnet61q.ra2_in1k/*.parquet
- config_name: resnetaa101d.sw_in12k
  data_files:
  - split: train
    path: train/resnetaa101d.sw_in12k/*.parquet
  - split: validation
    path: validation/resnetaa101d.sw_in12k/*.parquet
- config_name: resnetaa101d.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/resnetaa101d.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/resnetaa101d.sw_in12k_ft_in1k/*.parquet
- config_name: resnetaa50.a1h_in1k
  data_files:
  - split: train
    path: train/resnetaa50.a1h_in1k/*.parquet
  - split: validation
    path: validation/resnetaa50.a1h_in1k/*.parquet
- config_name: resnetaa50d.d_in12k
  data_files:
  - split: train
    path: train/resnetaa50d.d_in12k/*.parquet
  - split: validation
    path: validation/resnetaa50d.d_in12k/*.parquet
- config_name: resnetaa50d.sw_in12k
  data_files:
  - split: train
    path: train/resnetaa50d.sw_in12k/*.parquet
  - split: validation
    path: validation/resnetaa50d.sw_in12k/*.parquet
- config_name: resnetaa50d.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/resnetaa50d.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/resnetaa50d.sw_in12k_ft_in1k/*.parquet
- config_name: resnetblur50.bt_in1k
  data_files:
  - split: train
    path: train/resnetblur50.bt_in1k/*.parquet
  - split: validation
    path: validation/resnetblur50.bt_in1k/*.parquet
- config_name: resnetrs101.tf_in1k
  data_files:
  - split: train
    path: train/resnetrs101.tf_in1k/*.parquet
  - split: validation
    path: validation/resnetrs101.tf_in1k/*.parquet
- config_name: resnetrs152.tf_in1k
  data_files:
  - split: train
    path: train/resnetrs152.tf_in1k/*.parquet
  - split: validation
    path: validation/resnetrs152.tf_in1k/*.parquet
- config_name: resnetrs200.tf_in1k
  data_files:
  - split: train
    path: train/resnetrs200.tf_in1k/*.parquet
  - split: validation
    path: validation/resnetrs200.tf_in1k/*.parquet
- config_name: resnetrs270.tf_in1k
  data_files:
  - split: train
    path: train/resnetrs270.tf_in1k/*.parquet
  - split: validation
    path: validation/resnetrs270.tf_in1k/*.parquet
- config_name: resnetrs350.tf_in1k
  data_files:
  - split: train
    path: train/resnetrs350.tf_in1k/*.parquet
  - split: validation
    path: validation/resnetrs350.tf_in1k/*.parquet
- config_name: resnetrs420.tf_in1k
  data_files:
  - split: train
    path: train/resnetrs420.tf_in1k/*.parquet
  - split: validation
    path: validation/resnetrs420.tf_in1k/*.parquet
- config_name: resnetrs50.tf_in1k
  data_files:
  - split: train
    path: train/resnetrs50.tf_in1k/*.parquet
  - split: validation
    path: validation/resnetrs50.tf_in1k/*.parquet
- config_name: resnetv2_101.a1h_in1k
  data_files:
  - split: train
    path: train/resnetv2_101.a1h_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_101.a1h_in1k/*.parquet
- config_name: resnetv2_101x1_bit.goog_in21k
  data_files:
  - split: train
    path: train/resnetv2_101x1_bit.goog_in21k/*.parquet
  - split: validation
    path: validation/resnetv2_101x1_bit.goog_in21k/*.parquet
- config_name: resnetv2_101x1_bit.goog_in21k_ft_in1k
  data_files:
  - split: train
    path: train/resnetv2_101x1_bit.goog_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_101x1_bit.goog_in21k_ft_in1k/*.parquet
- config_name: resnetv2_101x3_bit.goog_in21k
  data_files:
  - split: train
    path: train/resnetv2_101x3_bit.goog_in21k/*.parquet
  - split: validation
    path: validation/resnetv2_101x3_bit.goog_in21k/*.parquet
- config_name: resnetv2_101x3_bit.goog_in21k_ft_in1k
  data_files:
  - split: train
    path: train/resnetv2_101x3_bit.goog_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_101x3_bit.goog_in21k_ft_in1k/*.parquet
- config_name: resnetv2_152x2_bit.goog_in21k
  data_files:
  - split: train
    path: train/resnetv2_152x2_bit.goog_in21k/*.parquet
  - split: validation
    path: validation/resnetv2_152x2_bit.goog_in21k/*.parquet
- config_name: resnetv2_152x2_bit.goog_in21k_ft_in1k
  data_files:
  - split: train
    path: train/resnetv2_152x2_bit.goog_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_152x2_bit.goog_in21k_ft_in1k/*.parquet
- config_name: resnetv2_152x2_bit.goog_teacher_in21k_ft_in1k
  data_files:
  - split: train
    path: train/resnetv2_152x2_bit.goog_teacher_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_152x2_bit.goog_teacher_in21k_ft_in1k/*.parquet
- config_name: resnetv2_152x2_bit.goog_teacher_in21k_ft_in1k_384
  data_files:
  - split: train
    path: train/resnetv2_152x2_bit.goog_teacher_in21k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/resnetv2_152x2_bit.goog_teacher_in21k_ft_in1k_384/*.parquet
- config_name: resnetv2_152x4_bit.goog_in21k
  data_files:
  - split: train
    path: train/resnetv2_152x4_bit.goog_in21k/*.parquet
  - split: validation
    path: validation/resnetv2_152x4_bit.goog_in21k/*.parquet
- config_name: resnetv2_152x4_bit.goog_in21k_ft_in1k
  data_files:
  - split: train
    path: train/resnetv2_152x4_bit.goog_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_152x4_bit.goog_in21k_ft_in1k/*.parquet
- config_name: resnetv2_18.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/resnetv2_18.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_18.ra4_e3600_r224_in1k/*.parquet
- config_name: resnetv2_18d.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/resnetv2_18d.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_18d.ra4_e3600_r224_in1k/*.parquet
- config_name: resnetv2_34.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/resnetv2_34.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_34.ra4_e3600_r224_in1k/*.parquet
- config_name: resnetv2_34d.ra4_e3600_r224_in1k
  data_files:
  - split: train
    path: train/resnetv2_34d.ra4_e3600_r224_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_34d.ra4_e3600_r224_in1k/*.parquet
- config_name: resnetv2_34d.ra4_e3600_r384_in1k
  data_files:
  - split: train
    path: train/resnetv2_34d.ra4_e3600_r384_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_34d.ra4_e3600_r384_in1k/*.parquet
- config_name: resnetv2_50.a1h_in1k
  data_files:
  - split: train
    path: train/resnetv2_50.a1h_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_50.a1h_in1k/*.parquet
- config_name: resnetv2_50d_evos.ah_in1k
  data_files:
  - split: train
    path: train/resnetv2_50d_evos.ah_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_50d_evos.ah_in1k/*.parquet
- config_name: resnetv2_50d_gn.ah_in1k
  data_files:
  - split: train
    path: train/resnetv2_50d_gn.ah_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_50d_gn.ah_in1k/*.parquet
- config_name: resnetv2_50x1_bit.goog_distilled_in1k
  data_files:
  - split: train
    path: train/resnetv2_50x1_bit.goog_distilled_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_50x1_bit.goog_distilled_in1k/*.parquet
- config_name: resnetv2_50x1_bit.goog_in21k
  data_files:
  - split: train
    path: train/resnetv2_50x1_bit.goog_in21k/*.parquet
  - split: validation
    path: validation/resnetv2_50x1_bit.goog_in21k/*.parquet
- config_name: resnetv2_50x1_bit.goog_in21k_ft_in1k
  data_files:
  - split: train
    path: train/resnetv2_50x1_bit.goog_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_50x1_bit.goog_in21k_ft_in1k/*.parquet
- config_name: resnetv2_50x3_bit.goog_in21k
  data_files:
  - split: train
    path: train/resnetv2_50x3_bit.goog_in21k/*.parquet
  - split: validation
    path: validation/resnetv2_50x3_bit.goog_in21k/*.parquet
- config_name: resnetv2_50x3_bit.goog_in21k_ft_in1k
  data_files:
  - split: train
    path: train/resnetv2_50x3_bit.goog_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/resnetv2_50x3_bit.goog_in21k_ft_in1k/*.parquet
- config_name: resnext101_32x16d.fb_ssl_yfcc100m_ft_in1k
  data_files:
  - split: train
    path: train/resnext101_32x16d.fb_ssl_yfcc100m_ft_in1k/*.parquet
  - split: validation
    path: validation/resnext101_32x16d.fb_ssl_yfcc100m_ft_in1k/*.parquet
- config_name: resnext101_32x16d.fb_swsl_ig1b_ft_in1k
  data_files:
  - split: train
    path: train/resnext101_32x16d.fb_swsl_ig1b_ft_in1k/*.parquet
  - split: validation
    path: validation/resnext101_32x16d.fb_swsl_ig1b_ft_in1k/*.parquet
- config_name: resnext101_32x16d.fb_wsl_ig1b_ft_in1k
  data_files:
  - split: train
    path: train/resnext101_32x16d.fb_wsl_ig1b_ft_in1k/*.parquet
  - split: validation
    path: validation/resnext101_32x16d.fb_wsl_ig1b_ft_in1k/*.parquet
- config_name: resnext101_32x32d.fb_wsl_ig1b_ft_in1k
  data_files:
  - split: train
    path: train/resnext101_32x32d.fb_wsl_ig1b_ft_in1k/*.parquet
  - split: validation
    path: validation/resnext101_32x32d.fb_wsl_ig1b_ft_in1k/*.parquet
- config_name: resnext101_32x4d.fb_ssl_yfcc100m_ft_in1k
  data_files:
  - split: train
    path: train/resnext101_32x4d.fb_ssl_yfcc100m_ft_in1k/*.parquet
  - split: validation
    path: validation/resnext101_32x4d.fb_ssl_yfcc100m_ft_in1k/*.parquet
- config_name: resnext101_32x4d.fb_swsl_ig1b_ft_in1k
  data_files:
  - split: train
    path: train/resnext101_32x4d.fb_swsl_ig1b_ft_in1k/*.parquet
  - split: validation
    path: validation/resnext101_32x4d.fb_swsl_ig1b_ft_in1k/*.parquet
- config_name: resnext101_32x4d.gluon_in1k
  data_files:
  - split: train
    path: train/resnext101_32x4d.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnext101_32x4d.gluon_in1k/*.parquet
- config_name: resnext101_32x8d.fb_ssl_yfcc100m_ft_in1k
  data_files:
  - split: train
    path: train/resnext101_32x8d.fb_ssl_yfcc100m_ft_in1k/*.parquet
  - split: validation
    path: validation/resnext101_32x8d.fb_ssl_yfcc100m_ft_in1k/*.parquet
- config_name: resnext101_32x8d.fb_swsl_ig1b_ft_in1k
  data_files:
  - split: train
    path: train/resnext101_32x8d.fb_swsl_ig1b_ft_in1k/*.parquet
  - split: validation
    path: validation/resnext101_32x8d.fb_swsl_ig1b_ft_in1k/*.parquet
- config_name: resnext101_32x8d.fb_wsl_ig1b_ft_in1k
  data_files:
  - split: train
    path: train/resnext101_32x8d.fb_wsl_ig1b_ft_in1k/*.parquet
  - split: validation
    path: validation/resnext101_32x8d.fb_wsl_ig1b_ft_in1k/*.parquet
- config_name: resnext101_32x8d.tv2_in1k
  data_files:
  - split: train
    path: train/resnext101_32x8d.tv2_in1k/*.parquet
  - split: validation
    path: validation/resnext101_32x8d.tv2_in1k/*.parquet
- config_name: resnext101_32x8d.tv_in1k
  data_files:
  - split: train
    path: train/resnext101_32x8d.tv_in1k/*.parquet
  - split: validation
    path: validation/resnext101_32x8d.tv_in1k/*.parquet
- config_name: resnext101_64x4d.c1_in1k
  data_files:
  - split: train
    path: train/resnext101_64x4d.c1_in1k/*.parquet
  - split: validation
    path: validation/resnext101_64x4d.c1_in1k/*.parquet
- config_name: resnext101_64x4d.gluon_in1k
  data_files:
  - split: train
    path: train/resnext101_64x4d.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnext101_64x4d.gluon_in1k/*.parquet
- config_name: resnext101_64x4d.tv_in1k
  data_files:
  - split: train
    path: train/resnext101_64x4d.tv_in1k/*.parquet
  - split: validation
    path: validation/resnext101_64x4d.tv_in1k/*.parquet
- config_name: resnext26ts.ra2_in1k
  data_files:
  - split: train
    path: train/resnext26ts.ra2_in1k/*.parquet
  - split: validation
    path: validation/resnext26ts.ra2_in1k/*.parquet
- config_name: resnext50_32x4d.a1_in1k
  data_files:
  - split: train
    path: train/resnext50_32x4d.a1_in1k/*.parquet
  - split: validation
    path: validation/resnext50_32x4d.a1_in1k/*.parquet
- config_name: resnext50_32x4d.a1h_in1k
  data_files:
  - split: train
    path: train/resnext50_32x4d.a1h_in1k/*.parquet
  - split: validation
    path: validation/resnext50_32x4d.a1h_in1k/*.parquet
- config_name: resnext50_32x4d.a2_in1k
  data_files:
  - split: train
    path: train/resnext50_32x4d.a2_in1k/*.parquet
  - split: validation
    path: validation/resnext50_32x4d.a2_in1k/*.parquet
- config_name: resnext50_32x4d.a3_in1k
  data_files:
  - split: train
    path: train/resnext50_32x4d.a3_in1k/*.parquet
  - split: validation
    path: validation/resnext50_32x4d.a3_in1k/*.parquet
- config_name: resnext50_32x4d.fb_ssl_yfcc100m_ft_in1k
  data_files:
  - split: train
    path: train/resnext50_32x4d.fb_ssl_yfcc100m_ft_in1k/*.parquet
  - split: validation
    path: validation/resnext50_32x4d.fb_ssl_yfcc100m_ft_in1k/*.parquet
- config_name: resnext50_32x4d.fb_swsl_ig1b_ft_in1k
  data_files:
  - split: train
    path: train/resnext50_32x4d.fb_swsl_ig1b_ft_in1k/*.parquet
  - split: validation
    path: validation/resnext50_32x4d.fb_swsl_ig1b_ft_in1k/*.parquet
- config_name: resnext50_32x4d.gluon_in1k
  data_files:
  - split: train
    path: train/resnext50_32x4d.gluon_in1k/*.parquet
  - split: validation
    path: validation/resnext50_32x4d.gluon_in1k/*.parquet
- config_name: resnext50_32x4d.ra_in1k
  data_files:
  - split: train
    path: train/resnext50_32x4d.ra_in1k/*.parquet
  - split: validation
    path: validation/resnext50_32x4d.ra_in1k/*.parquet
- config_name: resnext50_32x4d.tv2_in1k
  data_files:
  - split: train
    path: train/resnext50_32x4d.tv2_in1k/*.parquet
  - split: validation
    path: validation/resnext50_32x4d.tv2_in1k/*.parquet
- config_name: resnext50_32x4d.tv_in1k
  data_files:
  - split: train
    path: train/resnext50_32x4d.tv_in1k/*.parquet
  - split: validation
    path: validation/resnext50_32x4d.tv_in1k/*.parquet
- config_name: resnext50d_32x4d.bt_in1k
  data_files:
  - split: train
    path: train/resnext50d_32x4d.bt_in1k/*.parquet
  - split: validation
    path: validation/resnext50d_32x4d.bt_in1k/*.parquet
- config_name: rexnet_100.nav_in1k
  data_files:
  - split: train
    path: train/rexnet_100.nav_in1k/*.parquet
  - split: validation
    path: validation/rexnet_100.nav_in1k/*.parquet
- config_name: rexnet_130.nav_in1k
  data_files:
  - split: train
    path: train/rexnet_130.nav_in1k/*.parquet
  - split: validation
    path: validation/rexnet_130.nav_in1k/*.parquet
- config_name: rexnet_150.nav_in1k
  data_files:
  - split: train
    path: train/rexnet_150.nav_in1k/*.parquet
  - split: validation
    path: validation/rexnet_150.nav_in1k/*.parquet
- config_name: rexnet_200.nav_in1k
  data_files:
  - split: train
    path: train/rexnet_200.nav_in1k/*.parquet
  - split: validation
    path: validation/rexnet_200.nav_in1k/*.parquet
- config_name: rexnet_300.nav_in1k
  data_files:
  - split: train
    path: train/rexnet_300.nav_in1k/*.parquet
  - split: validation
    path: validation/rexnet_300.nav_in1k/*.parquet
- config_name: rexnetr_200.sw_in12k
  data_files:
  - split: train
    path: train/rexnetr_200.sw_in12k/*.parquet
  - split: validation
    path: validation/rexnetr_200.sw_in12k/*.parquet
- config_name: rexnetr_200.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/rexnetr_200.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/rexnetr_200.sw_in12k_ft_in1k/*.parquet
- config_name: rexnetr_300.sw_in12k
  data_files:
  - split: train
    path: train/rexnetr_300.sw_in12k/*.parquet
  - split: validation
    path: validation/rexnetr_300.sw_in12k/*.parquet
- config_name: rexnetr_300.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/rexnetr_300.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/rexnetr_300.sw_in12k_ft_in1k/*.parquet
- config_name: sam2_hiera_base_plus.fb_r896
  data_files:
  - split: train
    path: train/sam2_hiera_base_plus.fb_r896/*.parquet
  - split: validation
    path: validation/sam2_hiera_base_plus.fb_r896/*.parquet
- config_name: sam2_hiera_base_plus.fb_r896_2pt1
  data_files:
  - split: train
    path: train/sam2_hiera_base_plus.fb_r896_2pt1/*.parquet
  - split: validation
    path: validation/sam2_hiera_base_plus.fb_r896_2pt1/*.parquet
- config_name: sam2_hiera_large.fb_r1024
  data_files:
  - split: train
    path: train/sam2_hiera_large.fb_r1024/*.parquet
  - split: validation
    path: validation/sam2_hiera_large.fb_r1024/*.parquet
- config_name: sam2_hiera_large.fb_r1024_2pt1
  data_files:
  - split: train
    path: train/sam2_hiera_large.fb_r1024_2pt1/*.parquet
  - split: validation
    path: validation/sam2_hiera_large.fb_r1024_2pt1/*.parquet
- config_name: sam2_hiera_small.fb_r896
  data_files:
  - split: train
    path: train/sam2_hiera_small.fb_r896/*.parquet
  - split: validation
    path: validation/sam2_hiera_small.fb_r896/*.parquet
- config_name: sam2_hiera_small.fb_r896_2pt1
  data_files:
  - split: train
    path: train/sam2_hiera_small.fb_r896_2pt1/*.parquet
  - split: validation
    path: validation/sam2_hiera_small.fb_r896_2pt1/*.parquet
- config_name: sam2_hiera_tiny.fb_r896
  data_files:
  - split: train
    path: train/sam2_hiera_tiny.fb_r896/*.parquet
  - split: validation
    path: validation/sam2_hiera_tiny.fb_r896/*.parquet
- config_name: sam2_hiera_tiny.fb_r896_2pt1
  data_files:
  - split: train
    path: train/sam2_hiera_tiny.fb_r896_2pt1/*.parquet
  - split: validation
    path: validation/sam2_hiera_tiny.fb_r896_2pt1/*.parquet
- config_name: samvit_base_patch16.sa1b
  data_files:
  - split: train
    path: train/samvit_base_patch16.sa1b/*.parquet
  - split: validation
    path: validation/samvit_base_patch16.sa1b/*.parquet
- config_name: samvit_huge_patch16.sa1b
  data_files:
  - split: train
    path: train/samvit_huge_patch16.sa1b/*.parquet
  - split: validation
    path: validation/samvit_huge_patch16.sa1b/*.parquet
- config_name: samvit_large_patch16.sa1b
  data_files:
  - split: train
    path: train/samvit_large_patch16.sa1b/*.parquet
  - split: validation
    path: validation/samvit_large_patch16.sa1b/*.parquet
- config_name: sebotnet33ts_256.a1h_in1k
  data_files:
  - split: train
    path: train/sebotnet33ts_256.a1h_in1k/*.parquet
  - split: validation
    path: validation/sebotnet33ts_256.a1h_in1k/*.parquet
- config_name: sehalonet33ts.ra2_in1k
  data_files:
  - split: train
    path: train/sehalonet33ts.ra2_in1k/*.parquet
  - split: validation
    path: validation/sehalonet33ts.ra2_in1k/*.parquet
- config_name: selecsls42b.in1k
  data_files:
  - split: train
    path: train/selecsls42b.in1k/*.parquet
  - split: validation
    path: validation/selecsls42b.in1k/*.parquet
- config_name: selecsls60.in1k
  data_files:
  - split: train
    path: train/selecsls60.in1k/*.parquet
  - split: validation
    path: validation/selecsls60.in1k/*.parquet
- config_name: selecsls60b.in1k
  data_files:
  - split: train
    path: train/selecsls60b.in1k/*.parquet
  - split: validation
    path: validation/selecsls60b.in1k/*.parquet
- config_name: semnasnet_075.rmsp_in1k
  data_files:
  - split: train
    path: train/semnasnet_075.rmsp_in1k/*.parquet
  - split: validation
    path: validation/semnasnet_075.rmsp_in1k/*.parquet
- config_name: semnasnet_100.rmsp_in1k
  data_files:
  - split: train
    path: train/semnasnet_100.rmsp_in1k/*.parquet
  - split: validation
    path: validation/semnasnet_100.rmsp_in1k/*.parquet
- config_name: senet154.gluon_in1k
  data_files:
  - split: train
    path: train/senet154.gluon_in1k/*.parquet
  - split: validation
    path: validation/senet154.gluon_in1k/*.parquet
- config_name: sequencer2d_l.in1k
  data_files:
  - split: train
    path: train/sequencer2d_l.in1k/*.parquet
  - split: validation
    path: validation/sequencer2d_l.in1k/*.parquet
- config_name: sequencer2d_m.in1k
  data_files:
  - split: train
    path: train/sequencer2d_m.in1k/*.parquet
  - split: validation
    path: validation/sequencer2d_m.in1k/*.parquet
- config_name: sequencer2d_s.in1k
  data_files:
  - split: train
    path: train/sequencer2d_s.in1k/*.parquet
  - split: validation
    path: validation/sequencer2d_s.in1k/*.parquet
- config_name: seresnet152d.ra2_in1k
  data_files:
  - split: train
    path: train/seresnet152d.ra2_in1k/*.parquet
  - split: validation
    path: validation/seresnet152d.ra2_in1k/*.parquet
- config_name: seresnet33ts.ra2_in1k
  data_files:
  - split: train
    path: train/seresnet33ts.ra2_in1k/*.parquet
  - split: validation
    path: validation/seresnet33ts.ra2_in1k/*.parquet
- config_name: seresnet50.a1_in1k
  data_files:
  - split: train
    path: train/seresnet50.a1_in1k/*.parquet
  - split: validation
    path: validation/seresnet50.a1_in1k/*.parquet
- config_name: seresnet50.a2_in1k
  data_files:
  - split: train
    path: train/seresnet50.a2_in1k/*.parquet
  - split: validation
    path: validation/seresnet50.a2_in1k/*.parquet
- config_name: seresnet50.a3_in1k
  data_files:
  - split: train
    path: train/seresnet50.a3_in1k/*.parquet
  - split: validation
    path: validation/seresnet50.a3_in1k/*.parquet
- config_name: seresnet50.ra2_in1k
  data_files:
  - split: train
    path: train/seresnet50.ra2_in1k/*.parquet
  - split: validation
    path: validation/seresnet50.ra2_in1k/*.parquet
- config_name: seresnext101_32x4d.gluon_in1k
  data_files:
  - split: train
    path: train/seresnext101_32x4d.gluon_in1k/*.parquet
  - split: validation
    path: validation/seresnext101_32x4d.gluon_in1k/*.parquet
- config_name: seresnext101_32x8d.ah_in1k
  data_files:
  - split: train
    path: train/seresnext101_32x8d.ah_in1k/*.parquet
  - split: validation
    path: validation/seresnext101_32x8d.ah_in1k/*.parquet
- config_name: seresnext101_64x4d.gluon_in1k
  data_files:
  - split: train
    path: train/seresnext101_64x4d.gluon_in1k/*.parquet
  - split: validation
    path: validation/seresnext101_64x4d.gluon_in1k/*.parquet
- config_name: seresnext101d_32x8d.ah_in1k
  data_files:
  - split: train
    path: train/seresnext101d_32x8d.ah_in1k/*.parquet
  - split: validation
    path: validation/seresnext101d_32x8d.ah_in1k/*.parquet
- config_name: seresnext26d_32x4d.bt_in1k
  data_files:
  - split: train
    path: train/seresnext26d_32x4d.bt_in1k/*.parquet
  - split: validation
    path: validation/seresnext26d_32x4d.bt_in1k/*.parquet
- config_name: seresnext26t_32x4d.bt_in1k
  data_files:
  - split: train
    path: train/seresnext26t_32x4d.bt_in1k/*.parquet
  - split: validation
    path: validation/seresnext26t_32x4d.bt_in1k/*.parquet
- config_name: seresnext26ts.ch_in1k
  data_files:
  - split: train
    path: train/seresnext26ts.ch_in1k/*.parquet
  - split: validation
    path: validation/seresnext26ts.ch_in1k/*.parquet
- config_name: seresnext50_32x4d.gluon_in1k
  data_files:
  - split: train
    path: train/seresnext50_32x4d.gluon_in1k/*.parquet
  - split: validation
    path: validation/seresnext50_32x4d.gluon_in1k/*.parquet
- config_name: seresnext50_32x4d.racm_in1k
  data_files:
  - split: train
    path: train/seresnext50_32x4d.racm_in1k/*.parquet
  - split: validation
    path: validation/seresnext50_32x4d.racm_in1k/*.parquet
- config_name: seresnextaa101d_32x8d.ah_in1k
  data_files:
  - split: train
    path: train/seresnextaa101d_32x8d.ah_in1k/*.parquet
  - split: validation
    path: validation/seresnextaa101d_32x8d.ah_in1k/*.parquet
- config_name: seresnextaa101d_32x8d.sw_in12k
  data_files:
  - split: train
    path: train/seresnextaa101d_32x8d.sw_in12k/*.parquet
  - split: validation
    path: validation/seresnextaa101d_32x8d.sw_in12k/*.parquet
- config_name: seresnextaa101d_32x8d.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/seresnextaa101d_32x8d.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/seresnextaa101d_32x8d.sw_in12k_ft_in1k/*.parquet
- config_name: seresnextaa101d_32x8d.sw_in12k_ft_in1k_288
  data_files:
  - split: train
    path: train/seresnextaa101d_32x8d.sw_in12k_ft_in1k_288/*.parquet
  - split: validation
    path: validation/seresnextaa101d_32x8d.sw_in12k_ft_in1k_288/*.parquet
- config_name: seresnextaa201d_32x8d.sw_in12k
  data_files:
  - split: train
    path: train/seresnextaa201d_32x8d.sw_in12k/*.parquet
  - split: validation
    path: validation/seresnextaa201d_32x8d.sw_in12k/*.parquet
- config_name: seresnextaa201d_32x8d.sw_in12k_ft_in1k_384
  data_files:
  - split: train
    path: train/seresnextaa201d_32x8d.sw_in12k_ft_in1k_384/*.parquet
  - split: validation
    path: validation/seresnextaa201d_32x8d.sw_in12k_ft_in1k_384/*.parquet
- config_name: shvit_s1.in1k
  data_files:
  - split: train
    path: train/shvit_s1.in1k/*.parquet
  - split: validation
    path: validation/shvit_s1.in1k/*.parquet
- config_name: shvit_s2.in1k
  data_files:
  - split: train
    path: train/shvit_s2.in1k/*.parquet
  - split: validation
    path: validation/shvit_s2.in1k/*.parquet
- config_name: shvit_s3.in1k
  data_files:
  - split: train
    path: train/shvit_s3.in1k/*.parquet
  - split: validation
    path: validation/shvit_s3.in1k/*.parquet
- config_name: shvit_s4.in1k
  data_files:
  - split: train
    path: train/shvit_s4.in1k/*.parquet
  - split: validation
    path: validation/shvit_s4.in1k/*.parquet
- config_name: skresnet18.ra_in1k
  data_files:
  - split: train
    path: train/skresnet18.ra_in1k/*.parquet
  - split: validation
    path: validation/skresnet18.ra_in1k/*.parquet
- config_name: skresnet34.ra_in1k
  data_files:
  - split: train
    path: train/skresnet34.ra_in1k/*.parquet
  - split: validation
    path: validation/skresnet34.ra_in1k/*.parquet
- config_name: skresnext50_32x4d.ra_in1k
  data_files:
  - split: train
    path: train/skresnext50_32x4d.ra_in1k/*.parquet
  - split: validation
    path: validation/skresnext50_32x4d.ra_in1k/*.parquet
- config_name: spnasnet_100.rmsp_in1k
  data_files:
  - split: train
    path: train/spnasnet_100.rmsp_in1k/*.parquet
  - split: validation
    path: validation/spnasnet_100.rmsp_in1k/*.parquet
- config_name: starnet_s1.in1k
  data_files:
  - split: train
    path: train/starnet_s1.in1k/*.parquet
  - split: validation
    path: validation/starnet_s1.in1k/*.parquet
- config_name: starnet_s2.in1k
  data_files:
  - split: train
    path: train/starnet_s2.in1k/*.parquet
  - split: validation
    path: validation/starnet_s2.in1k/*.parquet
- config_name: starnet_s3.in1k
  data_files:
  - split: train
    path: train/starnet_s3.in1k/*.parquet
  - split: validation
    path: validation/starnet_s3.in1k/*.parquet
- config_name: starnet_s4.in1k
  data_files:
  - split: train
    path: train/starnet_s4.in1k/*.parquet
  - split: validation
    path: validation/starnet_s4.in1k/*.parquet
- config_name: swiftformer_l1.dist_in1k
  data_files:
  - split: train
    path: train/swiftformer_l1.dist_in1k/*.parquet
  - split: validation
    path: validation/swiftformer_l1.dist_in1k/*.parquet
- config_name: swiftformer_l3.dist_in1k
  data_files:
  - split: train
    path: train/swiftformer_l3.dist_in1k/*.parquet
  - split: validation
    path: validation/swiftformer_l3.dist_in1k/*.parquet
- config_name: swiftformer_s.dist_in1k
  data_files:
  - split: train
    path: train/swiftformer_s.dist_in1k/*.parquet
  - split: validation
    path: validation/swiftformer_s.dist_in1k/*.parquet
- config_name: swiftformer_xs.dist_in1k
  data_files:
  - split: train
    path: train/swiftformer_xs.dist_in1k/*.parquet
  - split: validation
    path: validation/swiftformer_xs.dist_in1k/*.parquet
- config_name: swin_base_patch4_window12_384.ms_in1k
  data_files:
  - split: train
    path: train/swin_base_patch4_window12_384.ms_in1k/*.parquet
  - split: validation
    path: validation/swin_base_patch4_window12_384.ms_in1k/*.parquet
- config_name: swin_base_patch4_window12_384.ms_in22k
  data_files:
  - split: train
    path: train/swin_base_patch4_window12_384.ms_in22k/*.parquet
  - split: validation
    path: validation/swin_base_patch4_window12_384.ms_in22k/*.parquet
- config_name: swin_base_patch4_window12_384.ms_in22k_ft_in1k
  data_files:
  - split: train
    path: train/swin_base_patch4_window12_384.ms_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/swin_base_patch4_window12_384.ms_in22k_ft_in1k/*.parquet
- config_name: swin_base_patch4_window7_224.ms_in1k
  data_files:
  - split: train
    path: train/swin_base_patch4_window7_224.ms_in1k/*.parquet
  - split: validation
    path: validation/swin_base_patch4_window7_224.ms_in1k/*.parquet
- config_name: swin_base_patch4_window7_224.ms_in22k
  data_files:
  - split: train
    path: train/swin_base_patch4_window7_224.ms_in22k/*.parquet
  - split: validation
    path: validation/swin_base_patch4_window7_224.ms_in22k/*.parquet
- config_name: swin_base_patch4_window7_224.ms_in22k_ft_in1k
  data_files:
  - split: train
    path: train/swin_base_patch4_window7_224.ms_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/swin_base_patch4_window7_224.ms_in22k_ft_in1k/*.parquet
- config_name: swin_large_patch4_window12_384.ms_in22k
  data_files:
  - split: train
    path: train/swin_large_patch4_window12_384.ms_in22k/*.parquet
  - split: validation
    path: validation/swin_large_patch4_window12_384.ms_in22k/*.parquet
- config_name: swin_large_patch4_window12_384.ms_in22k_ft_in1k
  data_files:
  - split: train
    path: train/swin_large_patch4_window12_384.ms_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/swin_large_patch4_window12_384.ms_in22k_ft_in1k/*.parquet
- config_name: swin_large_patch4_window7_224.ms_in22k
  data_files:
  - split: train
    path: train/swin_large_patch4_window7_224.ms_in22k/*.parquet
  - split: validation
    path: validation/swin_large_patch4_window7_224.ms_in22k/*.parquet
- config_name: swin_large_patch4_window7_224.ms_in22k_ft_in1k
  data_files:
  - split: train
    path: train/swin_large_patch4_window7_224.ms_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/swin_large_patch4_window7_224.ms_in22k_ft_in1k/*.parquet
- config_name: swin_s3_base_224.ms_in1k
  data_files:
  - split: train
    path: train/swin_s3_base_224.ms_in1k/*.parquet
  - split: validation
    path: validation/swin_s3_base_224.ms_in1k/*.parquet
- config_name: swin_s3_small_224.ms_in1k
  data_files:
  - split: train
    path: train/swin_s3_small_224.ms_in1k/*.parquet
  - split: validation
    path: validation/swin_s3_small_224.ms_in1k/*.parquet
- config_name: swin_s3_tiny_224.ms_in1k
  data_files:
  - split: train
    path: train/swin_s3_tiny_224.ms_in1k/*.parquet
  - split: validation
    path: validation/swin_s3_tiny_224.ms_in1k/*.parquet
- config_name: swin_small_patch4_window7_224.ms_in1k
  data_files:
  - split: train
    path: train/swin_small_patch4_window7_224.ms_in1k/*.parquet
  - split: validation
    path: validation/swin_small_patch4_window7_224.ms_in1k/*.parquet
- config_name: swin_small_patch4_window7_224.ms_in22k
  data_files:
  - split: train
    path: train/swin_small_patch4_window7_224.ms_in22k/*.parquet
  - split: validation
    path: validation/swin_small_patch4_window7_224.ms_in22k/*.parquet
- config_name: swin_small_patch4_window7_224.ms_in22k_ft_in1k
  data_files:
  - split: train
    path: train/swin_small_patch4_window7_224.ms_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/swin_small_patch4_window7_224.ms_in22k_ft_in1k/*.parquet
- config_name: swin_tiny_patch4_window7_224.ms_in1k
  data_files:
  - split: train
    path: train/swin_tiny_patch4_window7_224.ms_in1k/*.parquet
  - split: validation
    path: validation/swin_tiny_patch4_window7_224.ms_in1k/*.parquet
- config_name: swin_tiny_patch4_window7_224.ms_in22k
  data_files:
  - split: train
    path: train/swin_tiny_patch4_window7_224.ms_in22k/*.parquet
  - split: validation
    path: validation/swin_tiny_patch4_window7_224.ms_in22k/*.parquet
- config_name: swin_tiny_patch4_window7_224.ms_in22k_ft_in1k
  data_files:
  - split: train
    path: train/swin_tiny_patch4_window7_224.ms_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/swin_tiny_patch4_window7_224.ms_in22k_ft_in1k/*.parquet
- config_name: swinv2_base_window12_192.ms_in22k
  data_files:
  - split: train
    path: train/swinv2_base_window12_192.ms_in22k/*.parquet
  - split: validation
    path: validation/swinv2_base_window12_192.ms_in22k/*.parquet
- config_name: swinv2_base_window12to16_192to256.ms_in22k_ft_in1k
  data_files:
  - split: train
    path: train/swinv2_base_window12to16_192to256.ms_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/swinv2_base_window12to16_192to256.ms_in22k_ft_in1k/*.parquet
- config_name: swinv2_base_window12to24_192to384.ms_in22k_ft_in1k
  data_files:
  - split: train
    path: train/swinv2_base_window12to24_192to384.ms_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/swinv2_base_window12to24_192to384.ms_in22k_ft_in1k/*.parquet
- config_name: swinv2_base_window16_256.ms_in1k
  data_files:
  - split: train
    path: train/swinv2_base_window16_256.ms_in1k/*.parquet
  - split: validation
    path: validation/swinv2_base_window16_256.ms_in1k/*.parquet
- config_name: swinv2_base_window8_256.ms_in1k
  data_files:
  - split: train
    path: train/swinv2_base_window8_256.ms_in1k/*.parquet
  - split: validation
    path: validation/swinv2_base_window8_256.ms_in1k/*.parquet
- config_name: swinv2_cr_small_224.sw_in1k
  data_files:
  - split: train
    path: train/swinv2_cr_small_224.sw_in1k/*.parquet
  - split: validation
    path: validation/swinv2_cr_small_224.sw_in1k/*.parquet
- config_name: swinv2_cr_small_ns_224.sw_in1k
  data_files:
  - split: train
    path: train/swinv2_cr_small_ns_224.sw_in1k/*.parquet
  - split: validation
    path: validation/swinv2_cr_small_ns_224.sw_in1k/*.parquet
- config_name: swinv2_cr_tiny_ns_224.sw_in1k
  data_files:
  - split: train
    path: train/swinv2_cr_tiny_ns_224.sw_in1k/*.parquet
  - split: validation
    path: validation/swinv2_cr_tiny_ns_224.sw_in1k/*.parquet
- config_name: swinv2_large_window12_192.ms_in22k
  data_files:
  - split: train
    path: train/swinv2_large_window12_192.ms_in22k/*.parquet
  - split: validation
    path: validation/swinv2_large_window12_192.ms_in22k/*.parquet
- config_name: swinv2_large_window12to16_192to256.ms_in22k_ft_in1k
  data_files:
  - split: train
    path: train/swinv2_large_window12to16_192to256.ms_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/swinv2_large_window12to16_192to256.ms_in22k_ft_in1k/*.parquet
- config_name: swinv2_large_window12to24_192to384.ms_in22k_ft_in1k
  data_files:
  - split: train
    path: train/swinv2_large_window12to24_192to384.ms_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/swinv2_large_window12to24_192to384.ms_in22k_ft_in1k/*.parquet
- config_name: swinv2_small_window16_256.ms_in1k
  data_files:
  - split: train
    path: train/swinv2_small_window16_256.ms_in1k/*.parquet
  - split: validation
    path: validation/swinv2_small_window16_256.ms_in1k/*.parquet
- config_name: swinv2_small_window8_256.ms_in1k
  data_files:
  - split: train
    path: train/swinv2_small_window8_256.ms_in1k/*.parquet
  - split: validation
    path: validation/swinv2_small_window8_256.ms_in1k/*.parquet
- config_name: swinv2_tiny_window16_256.ms_in1k
  data_files:
  - split: train
    path: train/swinv2_tiny_window16_256.ms_in1k/*.parquet
  - split: validation
    path: validation/swinv2_tiny_window16_256.ms_in1k/*.parquet
- config_name: swinv2_tiny_window8_256.ms_in1k
  data_files:
  - split: train
    path: train/swinv2_tiny_window8_256.ms_in1k/*.parquet
  - split: validation
    path: validation/swinv2_tiny_window8_256.ms_in1k/*.parquet
- config_name: test_byobnet.r160_in1k
  data_files:
  - split: train
    path: train/test_byobnet.r160_in1k/*.parquet
  - split: validation
    path: validation/test_byobnet.r160_in1k/*.parquet
- config_name: test_convnext.r160_in1k
  data_files:
  - split: train
    path: train/test_convnext.r160_in1k/*.parquet
  - split: validation
    path: validation/test_convnext.r160_in1k/*.parquet
- config_name: test_convnext2.r160_in1k
  data_files:
  - split: train
    path: train/test_convnext2.r160_in1k/*.parquet
  - split: validation
    path: validation/test_convnext2.r160_in1k/*.parquet
- config_name: test_convnext3.r160_in1k
  data_files:
  - split: train
    path: train/test_convnext3.r160_in1k/*.parquet
  - split: validation
    path: validation/test_convnext3.r160_in1k/*.parquet
- config_name: test_efficientnet.r160_in1k
  data_files:
  - split: train
    path: train/test_efficientnet.r160_in1k/*.parquet
  - split: validation
    path: validation/test_efficientnet.r160_in1k/*.parquet
- config_name: test_efficientnet_evos.r160_in1k
  data_files:
  - split: train
    path: train/test_efficientnet_evos.r160_in1k/*.parquet
  - split: validation
    path: validation/test_efficientnet_evos.r160_in1k/*.parquet
- config_name: test_efficientnet_gn.r160_in1k
  data_files:
  - split: train
    path: train/test_efficientnet_gn.r160_in1k/*.parquet
  - split: validation
    path: validation/test_efficientnet_gn.r160_in1k/*.parquet
- config_name: test_efficientnet_ln.r160_in1k
  data_files:
  - split: train
    path: train/test_efficientnet_ln.r160_in1k/*.parquet
  - split: validation
    path: validation/test_efficientnet_ln.r160_in1k/*.parquet
- config_name: test_nfnet.r160_in1k
  data_files:
  - split: train
    path: train/test_nfnet.r160_in1k/*.parquet
  - split: validation
    path: validation/test_nfnet.r160_in1k/*.parquet
- config_name: test_resnet.r160_in1k
  data_files:
  - split: train
    path: train/test_resnet.r160_in1k/*.parquet
  - split: validation
    path: validation/test_resnet.r160_in1k/*.parquet
- config_name: test_vit.r160_in1k
  data_files:
  - split: train
    path: train/test_vit.r160_in1k/*.parquet
  - split: validation
    path: validation/test_vit.r160_in1k/*.parquet
- config_name: test_vit2.r160_in1k
  data_files:
  - split: train
    path: train/test_vit2.r160_in1k/*.parquet
  - split: validation
    path: validation/test_vit2.r160_in1k/*.parquet
- config_name: test_vit3.r160_in1k
  data_files:
  - split: train
    path: train/test_vit3.r160_in1k/*.parquet
  - split: validation
    path: validation/test_vit3.r160_in1k/*.parquet
- config_name: tf_efficientnet_b0.aa_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b0.aa_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b0.aa_in1k/*.parquet
- config_name: tf_efficientnet_b0.ap_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b0.ap_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b0.ap_in1k/*.parquet
- config_name: tf_efficientnet_b0.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b0.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b0.in1k/*.parquet
- config_name: tf_efficientnet_b0.ns_jft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b0.ns_jft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b0.ns_jft_in1k/*.parquet
- config_name: tf_efficientnet_b1.aa_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b1.aa_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b1.aa_in1k/*.parquet
- config_name: tf_efficientnet_b1.ap_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b1.ap_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b1.ap_in1k/*.parquet
- config_name: tf_efficientnet_b1.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b1.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b1.in1k/*.parquet
- config_name: tf_efficientnet_b1.ns_jft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b1.ns_jft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b1.ns_jft_in1k/*.parquet
- config_name: tf_efficientnet_b2.aa_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b2.aa_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b2.aa_in1k/*.parquet
- config_name: tf_efficientnet_b2.ap_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b2.ap_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b2.ap_in1k/*.parquet
- config_name: tf_efficientnet_b2.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b2.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b2.in1k/*.parquet
- config_name: tf_efficientnet_b2.ns_jft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b2.ns_jft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b2.ns_jft_in1k/*.parquet
- config_name: tf_efficientnet_b3.aa_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b3.aa_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b3.aa_in1k/*.parquet
- config_name: tf_efficientnet_b3.ap_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b3.ap_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b3.ap_in1k/*.parquet
- config_name: tf_efficientnet_b3.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b3.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b3.in1k/*.parquet
- config_name: tf_efficientnet_b3.ns_jft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b3.ns_jft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b3.ns_jft_in1k/*.parquet
- config_name: tf_efficientnet_b4.aa_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b4.aa_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b4.aa_in1k/*.parquet
- config_name: tf_efficientnet_b4.ap_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b4.ap_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b4.ap_in1k/*.parquet
- config_name: tf_efficientnet_b4.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b4.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b4.in1k/*.parquet
- config_name: tf_efficientnet_b4.ns_jft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b4.ns_jft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b4.ns_jft_in1k/*.parquet
- config_name: tf_efficientnet_b5.aa_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b5.aa_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b5.aa_in1k/*.parquet
- config_name: tf_efficientnet_b5.ap_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b5.ap_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b5.ap_in1k/*.parquet
- config_name: tf_efficientnet_b5.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b5.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b5.in1k/*.parquet
- config_name: tf_efficientnet_b5.ns_jft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b5.ns_jft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b5.ns_jft_in1k/*.parquet
- config_name: tf_efficientnet_b5.ra_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b5.ra_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b5.ra_in1k/*.parquet
- config_name: tf_efficientnet_b6.aa_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b6.aa_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b6.aa_in1k/*.parquet
- config_name: tf_efficientnet_b6.ap_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b6.ap_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b6.ap_in1k/*.parquet
- config_name: tf_efficientnet_b6.ns_jft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b6.ns_jft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b6.ns_jft_in1k/*.parquet
- config_name: tf_efficientnet_b7.aa_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b7.aa_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b7.aa_in1k/*.parquet
- config_name: tf_efficientnet_b7.ap_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b7.ap_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b7.ap_in1k/*.parquet
- config_name: tf_efficientnet_b7.ns_jft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b7.ns_jft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b7.ns_jft_in1k/*.parquet
- config_name: tf_efficientnet_b7.ra_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b7.ra_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b7.ra_in1k/*.parquet
- config_name: tf_efficientnet_b8.ap_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b8.ap_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b8.ap_in1k/*.parquet
- config_name: tf_efficientnet_b8.ra_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_b8.ra_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_b8.ra_in1k/*.parquet
- config_name: tf_efficientnet_cc_b0_4e.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_cc_b0_4e.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_cc_b0_4e.in1k/*.parquet
- config_name: tf_efficientnet_cc_b0_8e.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_cc_b0_8e.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_cc_b0_8e.in1k/*.parquet
- config_name: tf_efficientnet_cc_b1_8e.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_cc_b1_8e.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_cc_b1_8e.in1k/*.parquet
- config_name: tf_efficientnet_el.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_el.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_el.in1k/*.parquet
- config_name: tf_efficientnet_em.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_em.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_em.in1k/*.parquet
- config_name: tf_efficientnet_es.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_es.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_es.in1k/*.parquet
- config_name: tf_efficientnet_l2.ns_jft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_l2.ns_jft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_l2.ns_jft_in1k/*.parquet
- config_name: tf_efficientnet_l2.ns_jft_in1k_475
  data_files:
  - split: train
    path: train/tf_efficientnet_l2.ns_jft_in1k_475/*.parquet
  - split: validation
    path: validation/tf_efficientnet_l2.ns_jft_in1k_475/*.parquet
- config_name: tf_efficientnet_lite0.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_lite0.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_lite0.in1k/*.parquet
- config_name: tf_efficientnet_lite1.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_lite1.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_lite1.in1k/*.parquet
- config_name: tf_efficientnet_lite2.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_lite2.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_lite2.in1k/*.parquet
- config_name: tf_efficientnet_lite3.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_lite3.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_lite3.in1k/*.parquet
- config_name: tf_efficientnet_lite4.in1k
  data_files:
  - split: train
    path: train/tf_efficientnet_lite4.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnet_lite4.in1k/*.parquet
- config_name: tf_efficientnetv2_b0.in1k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_b0.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_b0.in1k/*.parquet
- config_name: tf_efficientnetv2_b1.in1k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_b1.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_b1.in1k/*.parquet
- config_name: tf_efficientnetv2_b2.in1k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_b2.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_b2.in1k/*.parquet
- config_name: tf_efficientnetv2_b3.in1k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_b3.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_b3.in1k/*.parquet
- config_name: tf_efficientnetv2_b3.in21k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_b3.in21k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_b3.in21k/*.parquet
- config_name: tf_efficientnetv2_b3.in21k_ft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_b3.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_b3.in21k_ft_in1k/*.parquet
- config_name: tf_efficientnetv2_l.in1k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_l.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_l.in1k/*.parquet
- config_name: tf_efficientnetv2_l.in21k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_l.in21k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_l.in21k/*.parquet
- config_name: tf_efficientnetv2_l.in21k_ft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_l.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_l.in21k_ft_in1k/*.parquet
- config_name: tf_efficientnetv2_m.in1k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_m.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_m.in1k/*.parquet
- config_name: tf_efficientnetv2_m.in21k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_m.in21k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_m.in21k/*.parquet
- config_name: tf_efficientnetv2_m.in21k_ft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_m.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_m.in21k_ft_in1k/*.parquet
- config_name: tf_efficientnetv2_s.in1k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_s.in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_s.in1k/*.parquet
- config_name: tf_efficientnetv2_s.in21k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_s.in21k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_s.in21k/*.parquet
- config_name: tf_efficientnetv2_s.in21k_ft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_s.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_s.in21k_ft_in1k/*.parquet
- config_name: tf_efficientnetv2_xl.in21k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_xl.in21k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_xl.in21k/*.parquet
- config_name: tf_efficientnetv2_xl.in21k_ft_in1k
  data_files:
  - split: train
    path: train/tf_efficientnetv2_xl.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/tf_efficientnetv2_xl.in21k_ft_in1k/*.parquet
- config_name: tf_mixnet_l.in1k
  data_files:
  - split: train
    path: train/tf_mixnet_l.in1k/*.parquet
  - split: validation
    path: validation/tf_mixnet_l.in1k/*.parquet
- config_name: tf_mixnet_m.in1k
  data_files:
  - split: train
    path: train/tf_mixnet_m.in1k/*.parquet
  - split: validation
    path: validation/tf_mixnet_m.in1k/*.parquet
- config_name: tf_mixnet_s.in1k
  data_files:
  - split: train
    path: train/tf_mixnet_s.in1k/*.parquet
  - split: validation
    path: validation/tf_mixnet_s.in1k/*.parquet
- config_name: tf_mobilenetv3_large_075.in1k
  data_files:
  - split: train
    path: train/tf_mobilenetv3_large_075.in1k/*.parquet
  - split: validation
    path: validation/tf_mobilenetv3_large_075.in1k/*.parquet
- config_name: tf_mobilenetv3_large_100.in1k
  data_files:
  - split: train
    path: train/tf_mobilenetv3_large_100.in1k/*.parquet
  - split: validation
    path: validation/tf_mobilenetv3_large_100.in1k/*.parquet
- config_name: tf_mobilenetv3_large_minimal_100.in1k
  data_files:
  - split: train
    path: train/tf_mobilenetv3_large_minimal_100.in1k/*.parquet
  - split: validation
    path: validation/tf_mobilenetv3_large_minimal_100.in1k/*.parquet
- config_name: tf_mobilenetv3_small_075.in1k
  data_files:
  - split: train
    path: train/tf_mobilenetv3_small_075.in1k/*.parquet
  - split: validation
    path: validation/tf_mobilenetv3_small_075.in1k/*.parquet
- config_name: tf_mobilenetv3_small_100.in1k
  data_files:
  - split: train
    path: train/tf_mobilenetv3_small_100.in1k/*.parquet
  - split: validation
    path: validation/tf_mobilenetv3_small_100.in1k/*.parquet
- config_name: tf_mobilenetv3_small_minimal_100.in1k
  data_files:
  - split: train
    path: train/tf_mobilenetv3_small_minimal_100.in1k/*.parquet
  - split: validation
    path: validation/tf_mobilenetv3_small_minimal_100.in1k/*.parquet
- config_name: tiny_vit_11m_224.dist_in22k
  data_files:
  - split: train
    path: train/tiny_vit_11m_224.dist_in22k/*.parquet
  - split: validation
    path: validation/tiny_vit_11m_224.dist_in22k/*.parquet
- config_name: tiny_vit_11m_224.dist_in22k_ft_in1k
  data_files:
  - split: train
    path: train/tiny_vit_11m_224.dist_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/tiny_vit_11m_224.dist_in22k_ft_in1k/*.parquet
- config_name: tiny_vit_11m_224.in1k
  data_files:
  - split: train
    path: train/tiny_vit_11m_224.in1k/*.parquet
  - split: validation
    path: validation/tiny_vit_11m_224.in1k/*.parquet
- config_name: tiny_vit_21m_224.dist_in22k
  data_files:
  - split: train
    path: train/tiny_vit_21m_224.dist_in22k/*.parquet
  - split: validation
    path: validation/tiny_vit_21m_224.dist_in22k/*.parquet
- config_name: tiny_vit_21m_224.dist_in22k_ft_in1k
  data_files:
  - split: train
    path: train/tiny_vit_21m_224.dist_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/tiny_vit_21m_224.dist_in22k_ft_in1k/*.parquet
- config_name: tiny_vit_21m_224.in1k
  data_files:
  - split: train
    path: train/tiny_vit_21m_224.in1k/*.parquet
  - split: validation
    path: validation/tiny_vit_21m_224.in1k/*.parquet
- config_name: tiny_vit_21m_384.dist_in22k_ft_in1k
  data_files:
  - split: train
    path: train/tiny_vit_21m_384.dist_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/tiny_vit_21m_384.dist_in22k_ft_in1k/*.parquet
- config_name: tiny_vit_21m_512.dist_in22k_ft_in1k
  data_files:
  - split: train
    path: train/tiny_vit_21m_512.dist_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/tiny_vit_21m_512.dist_in22k_ft_in1k/*.parquet
- config_name: tiny_vit_5m_224.dist_in22k
  data_files:
  - split: train
    path: train/tiny_vit_5m_224.dist_in22k/*.parquet
  - split: validation
    path: validation/tiny_vit_5m_224.dist_in22k/*.parquet
- config_name: tiny_vit_5m_224.dist_in22k_ft_in1k
  data_files:
  - split: train
    path: train/tiny_vit_5m_224.dist_in22k_ft_in1k/*.parquet
  - split: validation
    path: validation/tiny_vit_5m_224.dist_in22k_ft_in1k/*.parquet
- config_name: tiny_vit_5m_224.in1k
  data_files:
  - split: train
    path: train/tiny_vit_5m_224.in1k/*.parquet
  - split: validation
    path: validation/tiny_vit_5m_224.in1k/*.parquet
- config_name: tinynet_a.in1k
  data_files:
  - split: train
    path: train/tinynet_a.in1k/*.parquet
  - split: validation
    path: validation/tinynet_a.in1k/*.parquet
- config_name: tinynet_b.in1k
  data_files:
  - split: train
    path: train/tinynet_b.in1k/*.parquet
  - split: validation
    path: validation/tinynet_b.in1k/*.parquet
- config_name: tinynet_c.in1k
  data_files:
  - split: train
    path: train/tinynet_c.in1k/*.parquet
  - split: validation
    path: validation/tinynet_c.in1k/*.parquet
- config_name: tinynet_d.in1k
  data_files:
  - split: train
    path: train/tinynet_d.in1k/*.parquet
  - split: validation
    path: validation/tinynet_d.in1k/*.parquet
- config_name: tinynet_e.in1k
  data_files:
  - split: train
    path: train/tinynet_e.in1k/*.parquet
  - split: validation
    path: validation/tinynet_e.in1k/*.parquet
- config_name: tnt_b_patch16_224.in1k
  data_files:
  - split: train
    path: train/tnt_b_patch16_224.in1k/*.parquet
  - split: validation
    path: validation/tnt_b_patch16_224.in1k/*.parquet
- config_name: tnt_s_legacy_patch16_224.in1k
  data_files:
  - split: train
    path: train/tnt_s_legacy_patch16_224.in1k/*.parquet
  - split: validation
    path: validation/tnt_s_legacy_patch16_224.in1k/*.parquet
- config_name: tnt_s_patch16_224.in1k
  data_files:
  - split: train
    path: train/tnt_s_patch16_224.in1k/*.parquet
  - split: validation
    path: validation/tnt_s_patch16_224.in1k/*.parquet
- config_name: tresnet_l.miil_in1k
  data_files:
  - split: train
    path: train/tresnet_l.miil_in1k/*.parquet
  - split: validation
    path: validation/tresnet_l.miil_in1k/*.parquet
- config_name: tresnet_l.miil_in1k_448
  data_files:
  - split: train
    path: train/tresnet_l.miil_in1k_448/*.parquet
  - split: validation
    path: validation/tresnet_l.miil_in1k_448/*.parquet
- config_name: tresnet_m.miil_in1k
  data_files:
  - split: train
    path: train/tresnet_m.miil_in1k/*.parquet
  - split: validation
    path: validation/tresnet_m.miil_in1k/*.parquet
- config_name: tresnet_m.miil_in1k_448
  data_files:
  - split: train
    path: train/tresnet_m.miil_in1k_448/*.parquet
  - split: validation
    path: validation/tresnet_m.miil_in1k_448/*.parquet
- config_name: tresnet_m.miil_in21k
  data_files:
  - split: train
    path: train/tresnet_m.miil_in21k/*.parquet
  - split: validation
    path: validation/tresnet_m.miil_in21k/*.parquet
- config_name: tresnet_m.miil_in21k_ft_in1k
  data_files:
  - split: train
    path: train/tresnet_m.miil_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/tresnet_m.miil_in21k_ft_in1k/*.parquet
- config_name: tresnet_v2_l.miil_in21k
  data_files:
  - split: train
    path: train/tresnet_v2_l.miil_in21k/*.parquet
  - split: validation
    path: validation/tresnet_v2_l.miil_in21k/*.parquet
- config_name: tresnet_v2_l.miil_in21k_ft_in1k
  data_files:
  - split: train
    path: train/tresnet_v2_l.miil_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/tresnet_v2_l.miil_in21k_ft_in1k/*.parquet
- config_name: tresnet_xl.miil_in1k
  data_files:
  - split: train
    path: train/tresnet_xl.miil_in1k/*.parquet
  - split: validation
    path: validation/tresnet_xl.miil_in1k/*.parquet
- config_name: tresnet_xl.miil_in1k_448
  data_files:
  - split: train
    path: train/tresnet_xl.miil_in1k_448/*.parquet
  - split: validation
    path: validation/tresnet_xl.miil_in1k_448/*.parquet
- config_name: twins_pcpvt_base.in1k
  data_files:
  - split: train
    path: train/twins_pcpvt_base.in1k/*.parquet
  - split: validation
    path: validation/twins_pcpvt_base.in1k/*.parquet
- config_name: twins_pcpvt_large.in1k
  data_files:
  - split: train
    path: train/twins_pcpvt_large.in1k/*.parquet
  - split: validation
    path: validation/twins_pcpvt_large.in1k/*.parquet
- config_name: twins_pcpvt_small.in1k
  data_files:
  - split: train
    path: train/twins_pcpvt_small.in1k/*.parquet
  - split: validation
    path: validation/twins_pcpvt_small.in1k/*.parquet
- config_name: twins_svt_base.in1k
  data_files:
  - split: train
    path: train/twins_svt_base.in1k/*.parquet
  - split: validation
    path: validation/twins_svt_base.in1k/*.parquet
- config_name: twins_svt_large.in1k
  data_files:
  - split: train
    path: train/twins_svt_large.in1k/*.parquet
  - split: validation
    path: validation/twins_svt_large.in1k/*.parquet
- config_name: twins_svt_small.in1k
  data_files:
  - split: train
    path: train/twins_svt_small.in1k/*.parquet
  - split: validation
    path: validation/twins_svt_small.in1k/*.parquet
- config_name: vgg11.tv_in1k
  data_files:
  - split: train
    path: train/vgg11.tv_in1k/*.parquet
  - split: validation
    path: validation/vgg11.tv_in1k/*.parquet
- config_name: vgg11_bn.tv_in1k
  data_files:
  - split: train
    path: train/vgg11_bn.tv_in1k/*.parquet
  - split: validation
    path: validation/vgg11_bn.tv_in1k/*.parquet
- config_name: vgg13.tv_in1k
  data_files:
  - split: train
    path: train/vgg13.tv_in1k/*.parquet
  - split: validation
    path: validation/vgg13.tv_in1k/*.parquet
- config_name: vgg13_bn.tv_in1k
  data_files:
  - split: train
    path: train/vgg13_bn.tv_in1k/*.parquet
  - split: validation
    path: validation/vgg13_bn.tv_in1k/*.parquet
- config_name: vgg16.tv_in1k
  data_files:
  - split: train
    path: train/vgg16.tv_in1k/*.parquet
  - split: validation
    path: validation/vgg16.tv_in1k/*.parquet
- config_name: vgg16_bn.tv_in1k
  data_files:
  - split: train
    path: train/vgg16_bn.tv_in1k/*.parquet
  - split: validation
    path: validation/vgg16_bn.tv_in1k/*.parquet
- config_name: vgg19.tv_in1k
  data_files:
  - split: train
    path: train/vgg19.tv_in1k/*.parquet
  - split: validation
    path: validation/vgg19.tv_in1k/*.parquet
- config_name: vgg19_bn.tv_in1k
  data_files:
  - split: train
    path: train/vgg19_bn.tv_in1k/*.parquet
  - split: validation
    path: validation/vgg19_bn.tv_in1k/*.parquet
- config_name: visformer_small.in1k
  data_files:
  - split: train
    path: train/visformer_small.in1k/*.parquet
  - split: validation
    path: validation/visformer_small.in1k/*.parquet
- config_name: visformer_tiny.in1k
  data_files:
  - split: train
    path: train/visformer_tiny.in1k/*.parquet
  - split: validation
    path: validation/visformer_tiny.in1k/*.parquet
- config_name: vit_7b_patch16_dinov3.lvd1689m
  data_files:
  - split: train
    path: train/vit_7b_patch16_dinov3.lvd1689m/*.parquet
  - split: validation
    path: validation/vit_7b_patch16_dinov3.lvd1689m/*.parquet
- config_name: vit_7b_patch16_dinov3.sat493m
  data_files:
  - split: train
    path: train/vit_7b_patch16_dinov3.sat493m/*.parquet
  - split: validation
    path: validation/vit_7b_patch16_dinov3.sat493m/*.parquet
- config_name: vit_base_mci_224.apple_mclip
  data_files:
  - split: train
    path: train/vit_base_mci_224.apple_mclip/*.parquet
  - split: validation
    path: validation/vit_base_mci_224.apple_mclip/*.parquet
- config_name: vit_base_mci_224.apple_mclip2_dfndr2b
  data_files:
  - split: train
    path: train/vit_base_mci_224.apple_mclip2_dfndr2b/*.parquet
  - split: validation
    path: validation/vit_base_mci_224.apple_mclip2_dfndr2b/*.parquet
- config_name: vit_base_mci_224.apple_mclip_lt
  data_files:
  - split: train
    path: train/vit_base_mci_224.apple_mclip_lt/*.parquet
  - split: validation
    path: validation/vit_base_mci_224.apple_mclip_lt/*.parquet
- config_name: vit_base_patch14_dinov2.lvd142m
  data_files:
  - split: train
    path: train/vit_base_patch14_dinov2.lvd142m/*.parquet
  - split: validation
    path: validation/vit_base_patch14_dinov2.lvd142m/*.parquet
- config_name: vit_base_patch14_reg4_dinov2.lvd142m
  data_files:
  - split: train
    path: train/vit_base_patch14_reg4_dinov2.lvd142m/*.parquet
  - split: validation
    path: validation/vit_base_patch14_reg4_dinov2.lvd142m/*.parquet
- config_name: vit_base_patch16_224.augreg2_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_224.augreg2_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_224.augreg2_in21k_ft_in1k/*.parquet
- config_name: vit_base_patch16_224.augreg_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_224.augreg_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_224.augreg_in1k/*.parquet
- config_name: vit_base_patch16_224.augreg_in21k
  data_files:
  - split: train
    path: train/vit_base_patch16_224.augreg_in21k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_224.augreg_in21k/*.parquet
- config_name: vit_base_patch16_224.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_224.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_224.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_base_patch16_224.dino
  data_files:
  - split: train
    path: train/vit_base_patch16_224.dino/*.parquet
  - split: validation
    path: validation/vit_base_patch16_224.dino/*.parquet
- config_name: vit_base_patch16_224.mae
  data_files:
  - split: train
    path: train/vit_base_patch16_224.mae/*.parquet
  - split: validation
    path: validation/vit_base_patch16_224.mae/*.parquet
- config_name: vit_base_patch16_224.orig_in21k
  data_files:
  - split: train
    path: train/vit_base_patch16_224.orig_in21k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_224.orig_in21k/*.parquet
- config_name: vit_base_patch16_224.orig_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_224.orig_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_224.orig_in21k_ft_in1k/*.parquet
- config_name: vit_base_patch16_224.sam_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_224.sam_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_224.sam_in1k/*.parquet
- config_name: vit_base_patch16_224_miil.in21k
  data_files:
  - split: train
    path: train/vit_base_patch16_224_miil.in21k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_224_miil.in21k/*.parquet
- config_name: vit_base_patch16_224_miil.in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_224_miil.in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_224_miil.in21k_ft_in1k/*.parquet
- config_name: vit_base_patch16_384.augreg_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_384.augreg_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_384.augreg_in1k/*.parquet
- config_name: vit_base_patch16_384.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_384.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_384.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_base_patch16_384.orig_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_384.orig_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_384.orig_in21k_ft_in1k/*.parquet
- config_name: vit_base_patch16_clip_224.datacompxl
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.datacompxl/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.datacompxl/*.parquet
- config_name: vit_base_patch16_clip_224.dfn2b
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.dfn2b/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.dfn2b/*.parquet
- config_name: vit_base_patch16_clip_224.laion2b
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.laion2b/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.laion2b/*.parquet
- config_name: vit_base_patch16_clip_224.laion2b_ft_in12k
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.laion2b_ft_in12k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.laion2b_ft_in12k/*.parquet
- config_name: vit_base_patch16_clip_224.laion2b_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.laion2b_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.laion2b_ft_in12k_in1k/*.parquet
- config_name: vit_base_patch16_clip_224.laion2b_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.laion2b_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.laion2b_ft_in1k/*.parquet
- config_name: vit_base_patch16_clip_224.laion400m_e32
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.laion400m_e32/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.laion400m_e32/*.parquet
- config_name: vit_base_patch16_clip_224.metaclip_2pt5b
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.metaclip_2pt5b/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.metaclip_2pt5b/*.parquet
- config_name: vit_base_patch16_clip_224.metaclip_400m
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.metaclip_400m/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.metaclip_400m/*.parquet
- config_name: vit_base_patch16_clip_224.openai
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.openai/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.openai/*.parquet
- config_name: vit_base_patch16_clip_224.openai_ft_in12k
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.openai_ft_in12k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.openai_ft_in12k/*.parquet
- config_name: vit_base_patch16_clip_224.openai_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.openai_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.openai_ft_in12k_in1k/*.parquet
- config_name: vit_base_patch16_clip_224.openai_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_224.openai_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_224.openai_ft_in1k/*.parquet
- config_name: vit_base_patch16_clip_384.laion2b_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_384.laion2b_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_384.laion2b_ft_in12k_in1k/*.parquet
- config_name: vit_base_patch16_clip_384.laion2b_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_384.laion2b_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_384.laion2b_ft_in1k/*.parquet
- config_name: vit_base_patch16_clip_384.openai_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_384.openai_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_384.openai_ft_in12k_in1k/*.parquet
- config_name: vit_base_patch16_clip_384.openai_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_384.openai_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_384.openai_ft_in1k/*.parquet
- config_name: vit_base_patch16_clip_quickgelu_224.metaclip_2pt5b
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_quickgelu_224.metaclip_2pt5b/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_quickgelu_224.metaclip_2pt5b/*.parquet
- config_name: vit_base_patch16_clip_quickgelu_224.metaclip_400m
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_quickgelu_224.metaclip_400m/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_quickgelu_224.metaclip_400m/*.parquet
- config_name: vit_base_patch16_clip_quickgelu_224.openai
  data_files:
  - split: train
    path: train/vit_base_patch16_clip_quickgelu_224.openai/*.parquet
  - split: validation
    path: validation/vit_base_patch16_clip_quickgelu_224.openai/*.parquet
- config_name: vit_base_patch16_dinov3.lvd1689m
  data_files:
  - split: train
    path: train/vit_base_patch16_dinov3.lvd1689m/*.parquet
  - split: validation
    path: validation/vit_base_patch16_dinov3.lvd1689m/*.parquet
- config_name: vit_base_patch16_dinov3_qkvb.lvd1689m
  data_files:
  - split: train
    path: train/vit_base_patch16_dinov3_qkvb.lvd1689m/*.parquet
  - split: validation
    path: validation/vit_base_patch16_dinov3_qkvb.lvd1689m/*.parquet
- config_name: vit_base_patch16_plus_clip_240.laion400m_e32
  data_files:
  - split: train
    path: train/vit_base_patch16_plus_clip_240.laion400m_e32/*.parquet
  - split: validation
    path: validation/vit_base_patch16_plus_clip_240.laion400m_e32/*.parquet
- config_name: vit_base_patch16_rope_224.naver_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_rope_224.naver_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_rope_224.naver_in1k/*.parquet
- config_name: vit_base_patch16_rope_ape_224.naver_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_rope_ape_224.naver_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_rope_ape_224.naver_in1k/*.parquet
- config_name: vit_base_patch16_rope_mixed_224.naver_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_rope_mixed_224.naver_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_rope_mixed_224.naver_in1k/*.parquet
- config_name: vit_base_patch16_rope_mixed_ape_224.naver_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_rope_mixed_ape_224.naver_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_rope_mixed_ape_224.naver_in1k/*.parquet
- config_name: vit_base_patch16_rope_reg1_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_rope_reg1_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_rope_reg1_gap_256.sbb_in1k/*.parquet
- config_name: vit_base_patch16_rpn_224.sw_in1k
  data_files:
  - split: train
    path: train/vit_base_patch16_rpn_224.sw_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch16_rpn_224.sw_in1k/*.parquet
- config_name: vit_base_patch16_siglip_224.v2_webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_224.v2_webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_224.v2_webli/*.parquet
- config_name: vit_base_patch16_siglip_224.webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_224.webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_224.webli/*.parquet
- config_name: vit_base_patch16_siglip_256.v2_webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_256.v2_webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_256.v2_webli/*.parquet
- config_name: vit_base_patch16_siglip_256.webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_256.webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_256.webli/*.parquet
- config_name: vit_base_patch16_siglip_256.webli_i18n
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_256.webli_i18n/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_256.webli_i18n/*.parquet
- config_name: vit_base_patch16_siglip_384.v2_webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_384.v2_webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_384.v2_webli/*.parquet
- config_name: vit_base_patch16_siglip_384.webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_384.webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_384.webli/*.parquet
- config_name: vit_base_patch16_siglip_512.v2_webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_512.v2_webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_512.v2_webli/*.parquet
- config_name: vit_base_patch16_siglip_512.webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_512.webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_512.webli/*.parquet
- config_name: vit_base_patch16_siglip_gap_224.v2_webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_gap_224.v2_webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_gap_224.v2_webli/*.parquet
- config_name: vit_base_patch16_siglip_gap_224.webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_gap_224.webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_gap_224.webli/*.parquet
- config_name: vit_base_patch16_siglip_gap_256.v2_webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_gap_256.v2_webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_gap_256.v2_webli/*.parquet
- config_name: vit_base_patch16_siglip_gap_256.webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_gap_256.webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_gap_256.webli/*.parquet
- config_name: vit_base_patch16_siglip_gap_256.webli_i18n
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_gap_256.webli_i18n/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_gap_256.webli_i18n/*.parquet
- config_name: vit_base_patch16_siglip_gap_384.v2_webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_gap_384.v2_webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_gap_384.v2_webli/*.parquet
- config_name: vit_base_patch16_siglip_gap_384.webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_gap_384.webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_gap_384.webli/*.parquet
- config_name: vit_base_patch16_siglip_gap_512.v2_webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_gap_512.v2_webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_gap_512.v2_webli/*.parquet
- config_name: vit_base_patch16_siglip_gap_512.webli
  data_files:
  - split: train
    path: train/vit_base_patch16_siglip_gap_512.webli/*.parquet
  - split: validation
    path: validation/vit_base_patch16_siglip_gap_512.webli/*.parquet
- config_name: vit_base_patch32_224.augreg_in1k
  data_files:
  - split: train
    path: train/vit_base_patch32_224.augreg_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_224.augreg_in1k/*.parquet
- config_name: vit_base_patch32_224.augreg_in21k
  data_files:
  - split: train
    path: train/vit_base_patch32_224.augreg_in21k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_224.augreg_in21k/*.parquet
- config_name: vit_base_patch32_224.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch32_224.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_224.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_base_patch32_224.orig_in21k
  data_files:
  - split: train
    path: train/vit_base_patch32_224.orig_in21k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_224.orig_in21k/*.parquet
- config_name: vit_base_patch32_224.sam_in1k
  data_files:
  - split: train
    path: train/vit_base_patch32_224.sam_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_224.sam_in1k/*.parquet
- config_name: vit_base_patch32_384.augreg_in1k
  data_files:
  - split: train
    path: train/vit_base_patch32_384.augreg_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_384.augreg_in1k/*.parquet
- config_name: vit_base_patch32_384.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch32_384.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_384.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_base_patch32_clip_224.datacompxl
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_224.datacompxl/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_224.datacompxl/*.parquet
- config_name: vit_base_patch32_clip_224.laion2b
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_224.laion2b/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_224.laion2b/*.parquet
- config_name: vit_base_patch32_clip_224.laion2b_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_224.laion2b_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_224.laion2b_ft_in12k_in1k/*.parquet
- config_name: vit_base_patch32_clip_224.laion2b_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_224.laion2b_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_224.laion2b_ft_in1k/*.parquet
- config_name: vit_base_patch32_clip_224.laion400m_e32
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_224.laion400m_e32/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_224.laion400m_e32/*.parquet
- config_name: vit_base_patch32_clip_224.metaclip_2pt5b
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_224.metaclip_2pt5b/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_224.metaclip_2pt5b/*.parquet
- config_name: vit_base_patch32_clip_224.metaclip_400m
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_224.metaclip_400m/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_224.metaclip_400m/*.parquet
- config_name: vit_base_patch32_clip_224.openai
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_224.openai/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_224.openai/*.parquet
- config_name: vit_base_patch32_clip_224.openai_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_224.openai_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_224.openai_ft_in1k/*.parquet
- config_name: vit_base_patch32_clip_256.datacompxl
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_256.datacompxl/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_256.datacompxl/*.parquet
- config_name: vit_base_patch32_clip_384.laion2b_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_384.laion2b_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_384.laion2b_ft_in12k_in1k/*.parquet
- config_name: vit_base_patch32_clip_384.openai_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_384.openai_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_384.openai_ft_in12k_in1k/*.parquet
- config_name: vit_base_patch32_clip_448.laion2b_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_448.laion2b_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_448.laion2b_ft_in12k_in1k/*.parquet
- config_name: vit_base_patch32_clip_quickgelu_224.laion400m_e32
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_quickgelu_224.laion400m_e32/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_quickgelu_224.laion400m_e32/*.parquet
- config_name: vit_base_patch32_clip_quickgelu_224.metaclip_2pt5b
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_quickgelu_224.metaclip_2pt5b/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_quickgelu_224.metaclip_2pt5b/*.parquet
- config_name: vit_base_patch32_clip_quickgelu_224.metaclip_400m
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_quickgelu_224.metaclip_400m/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_quickgelu_224.metaclip_400m/*.parquet
- config_name: vit_base_patch32_clip_quickgelu_224.openai
  data_files:
  - split: train
    path: train/vit_base_patch32_clip_quickgelu_224.openai/*.parquet
  - split: validation
    path: validation/vit_base_patch32_clip_quickgelu_224.openai/*.parquet
- config_name: vit_base_patch32_siglip_256.v2_webli
  data_files:
  - split: train
    path: train/vit_base_patch32_siglip_256.v2_webli/*.parquet
  - split: validation
    path: validation/vit_base_patch32_siglip_256.v2_webli/*.parquet
- config_name: vit_base_patch32_siglip_gap_256.v2_webli
  data_files:
  - split: train
    path: train/vit_base_patch32_siglip_gap_256.v2_webli/*.parquet
  - split: validation
    path: validation/vit_base_patch32_siglip_gap_256.v2_webli/*.parquet
- config_name: vit_base_patch8_224.augreg2_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch8_224.augreg2_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch8_224.augreg2_in21k_ft_in1k/*.parquet
- config_name: vit_base_patch8_224.augreg_in21k
  data_files:
  - split: train
    path: train/vit_base_patch8_224.augreg_in21k/*.parquet
  - split: validation
    path: validation/vit_base_patch8_224.augreg_in21k/*.parquet
- config_name: vit_base_patch8_224.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_patch8_224.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_patch8_224.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_base_patch8_224.dino
  data_files:
  - split: train
    path: train/vit_base_patch8_224.dino/*.parquet
  - split: validation
    path: validation/vit_base_patch8_224.dino/*.parquet
- config_name: vit_base_r50_s16_224.orig_in21k
  data_files:
  - split: train
    path: train/vit_base_r50_s16_224.orig_in21k/*.parquet
  - split: validation
    path: validation/vit_base_r50_s16_224.orig_in21k/*.parquet
- config_name: vit_base_r50_s16_384.orig_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_base_r50_s16_384.orig_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_base_r50_s16_384.orig_in21k_ft_in1k/*.parquet
- config_name: vit_betwixt_patch16_reg1_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_betwixt_patch16_reg1_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_betwixt_patch16_reg1_gap_256.sbb_in1k/*.parquet
- config_name: vit_betwixt_patch16_reg4_gap_256.sbb2_e200_in12k
  data_files:
  - split: train
    path: train/vit_betwixt_patch16_reg4_gap_256.sbb2_e200_in12k/*.parquet
  - split: validation
    path: validation/vit_betwixt_patch16_reg4_gap_256.sbb2_e200_in12k/*.parquet
- config_name: vit_betwixt_patch16_reg4_gap_256.sbb2_e200_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_betwixt_patch16_reg4_gap_256.sbb2_e200_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_betwixt_patch16_reg4_gap_256.sbb2_e200_in12k_ft_in1k/*.parquet
- config_name: vit_betwixt_patch16_reg4_gap_256.sbb_in12k
  data_files:
  - split: train
    path: train/vit_betwixt_patch16_reg4_gap_256.sbb_in12k/*.parquet
  - split: validation
    path: validation/vit_betwixt_patch16_reg4_gap_256.sbb_in12k/*.parquet
- config_name: vit_betwixt_patch16_reg4_gap_256.sbb_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_betwixt_patch16_reg4_gap_256.sbb_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_betwixt_patch16_reg4_gap_256.sbb_in12k_ft_in1k/*.parquet
- config_name: vit_betwixt_patch16_reg4_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_betwixt_patch16_reg4_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_betwixt_patch16_reg4_gap_256.sbb_in1k/*.parquet
- config_name: vit_betwixt_patch16_reg4_gap_384.sbb2_e200_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_betwixt_patch16_reg4_gap_384.sbb2_e200_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_betwixt_patch16_reg4_gap_384.sbb2_e200_in12k_ft_in1k/*.parquet
- config_name: vit_betwixt_patch16_rope_reg4_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_betwixt_patch16_rope_reg4_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_betwixt_patch16_rope_reg4_gap_256.sbb_in1k/*.parquet
- config_name: vit_betwixt_patch32_clip_224.tinyclip_laion400m
  data_files:
  - split: train
    path: train/vit_betwixt_patch32_clip_224.tinyclip_laion400m/*.parquet
  - split: validation
    path: validation/vit_betwixt_patch32_clip_224.tinyclip_laion400m/*.parquet
- config_name: vit_dlittle_patch16_reg1_gap_256.sbb_nadamuon_in1k
  data_files:
  - split: train
    path: train/vit_dlittle_patch16_reg1_gap_256.sbb_nadamuon_in1k/*.parquet
  - split: validation
    path: validation/vit_dlittle_patch16_reg1_gap_256.sbb_nadamuon_in1k/*.parquet
- config_name: vit_dpwee_patch16_reg1_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_dpwee_patch16_reg1_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_dpwee_patch16_reg1_gap_256.sbb_in1k/*.parquet
- config_name: vit_dpwee_patch16_reg1_gap_256.sbb_nadamuon_in1k
  data_files:
  - split: train
    path: train/vit_dpwee_patch16_reg1_gap_256.sbb_nadamuon_in1k/*.parquet
  - split: validation
    path: validation/vit_dpwee_patch16_reg1_gap_256.sbb_nadamuon_in1k/*.parquet
- config_name: vit_dwee_patch16_reg1_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_dwee_patch16_reg1_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_dwee_patch16_reg1_gap_256.sbb_in1k/*.parquet
- config_name: vit_dwee_patch16_reg1_gap_256.sbb_nadamuon_in1k
  data_files:
  - split: train
    path: train/vit_dwee_patch16_reg1_gap_256.sbb_nadamuon_in1k/*.parquet
  - split: validation
    path: validation/vit_dwee_patch16_reg1_gap_256.sbb_nadamuon_in1k/*.parquet
- config_name: vit_giant_patch14_clip_224.laion2b
  data_files:
  - split: train
    path: train/vit_giant_patch14_clip_224.laion2b/*.parquet
  - split: validation
    path: validation/vit_giant_patch14_clip_224.laion2b/*.parquet
- config_name: vit_giant_patch14_dinov2.lvd142m
  data_files:
  - split: train
    path: train/vit_giant_patch14_dinov2.lvd142m/*.parquet
  - split: validation
    path: validation/vit_giant_patch14_dinov2.lvd142m/*.parquet
- config_name: vit_giant_patch14_reg4_dinov2.lvd142m
  data_files:
  - split: train
    path: train/vit_giant_patch14_reg4_dinov2.lvd142m/*.parquet
  - split: validation
    path: validation/vit_giant_patch14_reg4_dinov2.lvd142m/*.parquet
- config_name: vit_giant_patch16_gap_224.in22k_ijepa
  data_files:
  - split: train
    path: train/vit_giant_patch16_gap_224.in22k_ijepa/*.parquet
  - split: validation
    path: validation/vit_giant_patch16_gap_224.in22k_ijepa/*.parquet
- config_name: vit_giantopt_patch16_siglip_256.v2_webli
  data_files:
  - split: train
    path: train/vit_giantopt_patch16_siglip_256.v2_webli/*.parquet
  - split: validation
    path: validation/vit_giantopt_patch16_siglip_256.v2_webli/*.parquet
- config_name: vit_giantopt_patch16_siglip_384.v2_webli
  data_files:
  - split: train
    path: train/vit_giantopt_patch16_siglip_384.v2_webli/*.parquet
  - split: validation
    path: validation/vit_giantopt_patch16_siglip_384.v2_webli/*.parquet
- config_name: vit_giantopt_patch16_siglip_gap_256.v2_webli
  data_files:
  - split: train
    path: train/vit_giantopt_patch16_siglip_gap_256.v2_webli/*.parquet
  - split: validation
    path: validation/vit_giantopt_patch16_siglip_gap_256.v2_webli/*.parquet
- config_name: vit_giantopt_patch16_siglip_gap_384.v2_webli
  data_files:
  - split: train
    path: train/vit_giantopt_patch16_siglip_gap_384.v2_webli/*.parquet
  - split: validation
    path: validation/vit_giantopt_patch16_siglip_gap_384.v2_webli/*.parquet
- config_name: vit_gigantic_patch14_clip_224.laion2b
  data_files:
  - split: train
    path: train/vit_gigantic_patch14_clip_224.laion2b/*.parquet
  - split: validation
    path: validation/vit_gigantic_patch14_clip_224.laion2b/*.parquet
- config_name: vit_gigantic_patch14_clip_224.metaclip2_worldwide
  data_files:
  - split: train
    path: train/vit_gigantic_patch14_clip_224.metaclip2_worldwide/*.parquet
  - split: validation
    path: validation/vit_gigantic_patch14_clip_224.metaclip2_worldwide/*.parquet
- config_name: vit_gigantic_patch14_clip_224.metaclip_2pt5b
  data_files:
  - split: train
    path: train/vit_gigantic_patch14_clip_224.metaclip_2pt5b/*.parquet
  - split: validation
    path: validation/vit_gigantic_patch14_clip_224.metaclip_2pt5b/*.parquet
- config_name: vit_gigantic_patch14_clip_378.metaclip2_worldwide
  data_files:
  - split: train
    path: train/vit_gigantic_patch14_clip_378.metaclip2_worldwide/*.parquet
  - split: validation
    path: validation/vit_gigantic_patch14_clip_378.metaclip2_worldwide/*.parquet
- config_name: vit_gigantic_patch14_clip_quickgelu_224.metaclip_2pt5b
  data_files:
  - split: train
    path: train/vit_gigantic_patch14_clip_quickgelu_224.metaclip_2pt5b/*.parquet
  - split: validation
    path: validation/vit_gigantic_patch14_clip_quickgelu_224.metaclip_2pt5b/*.parquet
- config_name: vit_huge_patch14_224.mae
  data_files:
  - split: train
    path: train/vit_huge_patch14_224.mae/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_224.mae/*.parquet
- config_name: vit_huge_patch14_224.orig_in21k
  data_files:
  - split: train
    path: train/vit_huge_patch14_224.orig_in21k/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_224.orig_in21k/*.parquet
- config_name: vit_huge_patch14_clip_224.dfn5b
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_224.dfn5b/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_224.dfn5b/*.parquet
- config_name: vit_huge_patch14_clip_224.laion2b
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_224.laion2b/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_224.laion2b/*.parquet
- config_name: vit_huge_patch14_clip_224.laion2b_ft_in12k
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_224.laion2b_ft_in12k/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_224.laion2b_ft_in12k/*.parquet
- config_name: vit_huge_patch14_clip_224.laion2b_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_224.laion2b_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_224.laion2b_ft_in12k_in1k/*.parquet
- config_name: vit_huge_patch14_clip_224.laion2b_ft_in1k
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_224.laion2b_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_224.laion2b_ft_in1k/*.parquet
- config_name: vit_huge_patch14_clip_224.metaclip2_worldwide
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_224.metaclip2_worldwide/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_224.metaclip2_worldwide/*.parquet
- config_name: vit_huge_patch14_clip_224.metaclip_2pt5b
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_224.metaclip_2pt5b/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_224.metaclip_2pt5b/*.parquet
- config_name: vit_huge_patch14_clip_224.metaclip_altogether
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_224.metaclip_altogether/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_224.metaclip_altogether/*.parquet
- config_name: vit_huge_patch14_clip_336.laion2b_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_336.laion2b_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_336.laion2b_ft_in12k_in1k/*.parquet
- config_name: vit_huge_patch14_clip_378.dfn5b
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_378.dfn5b/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_378.dfn5b/*.parquet
- config_name: vit_huge_patch14_clip_378.metaclip2_worldwide
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_378.metaclip2_worldwide/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_378.metaclip2_worldwide/*.parquet
- config_name: vit_huge_patch14_clip_quickgelu_224.dfn5b
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_quickgelu_224.dfn5b/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_quickgelu_224.dfn5b/*.parquet
- config_name: vit_huge_patch14_clip_quickgelu_224.metaclip2_worldwide
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_quickgelu_224.metaclip2_worldwide/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_quickgelu_224.metaclip2_worldwide/*.parquet
- config_name: vit_huge_patch14_clip_quickgelu_224.metaclip_2pt5b
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_quickgelu_224.metaclip_2pt5b/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_quickgelu_224.metaclip_2pt5b/*.parquet
- config_name: vit_huge_patch14_clip_quickgelu_378.dfn5b
  data_files:
  - split: train
    path: train/vit_huge_patch14_clip_quickgelu_378.dfn5b/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_clip_quickgelu_378.dfn5b/*.parquet
- config_name: vit_huge_patch14_gap_224.in1k_ijepa
  data_files:
  - split: train
    path: train/vit_huge_patch14_gap_224.in1k_ijepa/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_gap_224.in1k_ijepa/*.parquet
- config_name: vit_huge_patch14_gap_224.in22k_ijepa
  data_files:
  - split: train
    path: train/vit_huge_patch14_gap_224.in22k_ijepa/*.parquet
  - split: validation
    path: validation/vit_huge_patch14_gap_224.in22k_ijepa/*.parquet
- config_name: vit_huge_patch16_gap_448.in1k_ijepa
  data_files:
  - split: train
    path: train/vit_huge_patch16_gap_448.in1k_ijepa/*.parquet
  - split: validation
    path: validation/vit_huge_patch16_gap_448.in1k_ijepa/*.parquet
- config_name: vit_huge_plus_patch16_dinov3.lvd1689m
  data_files:
  - split: train
    path: train/vit_huge_plus_patch16_dinov3.lvd1689m/*.parquet
  - split: validation
    path: validation/vit_huge_plus_patch16_dinov3.lvd1689m/*.parquet
- config_name: vit_huge_plus_patch16_dinov3_qkvb.lvd1689m
  data_files:
  - split: train
    path: train/vit_huge_plus_patch16_dinov3_qkvb.lvd1689m/*.parquet
  - split: validation
    path: validation/vit_huge_plus_patch16_dinov3_qkvb.lvd1689m/*.parquet
- config_name: vit_intern300m_patch14_448.ogvl_2pt5
  data_files:
  - split: train
    path: train/vit_intern300m_patch14_448.ogvl_2pt5/*.parquet
  - split: validation
    path: validation/vit_intern300m_patch14_448.ogvl_2pt5/*.parquet
- config_name: vit_intern300m_patch14_448.ogvl_dist
  data_files:
  - split: train
    path: train/vit_intern300m_patch14_448.ogvl_dist/*.parquet
  - split: validation
    path: validation/vit_intern300m_patch14_448.ogvl_dist/*.parquet
- config_name: vit_large_patch14_clip_224.apple_mclip2_dfndr2b
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.apple_mclip2_dfndr2b/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.apple_mclip2_dfndr2b/*.parquet
- config_name: vit_large_patch14_clip_224.datacompxl
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.datacompxl/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.datacompxl/*.parquet
- config_name: vit_large_patch14_clip_224.dfn2b
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.dfn2b/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.dfn2b/*.parquet
- config_name: vit_large_patch14_clip_224.dfn2b_s39b
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.dfn2b_s39b/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.dfn2b_s39b/*.parquet
- config_name: vit_large_patch14_clip_224.laion2b
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.laion2b/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.laion2b/*.parquet
- config_name: vit_large_patch14_clip_224.laion2b_ft_in12k
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.laion2b_ft_in12k/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.laion2b_ft_in12k/*.parquet
- config_name: vit_large_patch14_clip_224.laion2b_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.laion2b_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.laion2b_ft_in12k_in1k/*.parquet
- config_name: vit_large_patch14_clip_224.laion2b_ft_in1k
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.laion2b_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.laion2b_ft_in1k/*.parquet
- config_name: vit_large_patch14_clip_224.laion400m_e32
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.laion400m_e32/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.laion400m_e32/*.parquet
- config_name: vit_large_patch14_clip_224.metaclip_2pt5b
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.metaclip_2pt5b/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.metaclip_2pt5b/*.parquet
- config_name: vit_large_patch14_clip_224.metaclip_400m
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.metaclip_400m/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.metaclip_400m/*.parquet
- config_name: vit_large_patch14_clip_224.openai
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.openai/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.openai/*.parquet
- config_name: vit_large_patch14_clip_224.openai_ft_in12k
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.openai_ft_in12k/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.openai_ft_in12k/*.parquet
- config_name: vit_large_patch14_clip_224.openai_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.openai_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.openai_ft_in12k_in1k/*.parquet
- config_name: vit_large_patch14_clip_224.openai_ft_in1k
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_224.openai_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_224.openai_ft_in1k/*.parquet
- config_name: vit_large_patch14_clip_336.laion2b_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_336.laion2b_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_336.laion2b_ft_in12k_in1k/*.parquet
- config_name: vit_large_patch14_clip_336.laion2b_ft_in1k
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_336.laion2b_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_336.laion2b_ft_in1k/*.parquet
- config_name: vit_large_patch14_clip_336.openai
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_336.openai/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_336.openai/*.parquet
- config_name: vit_large_patch14_clip_336.openai_ft_in12k_in1k
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_336.openai_ft_in12k_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_336.openai_ft_in12k_in1k/*.parquet
- config_name: vit_large_patch14_clip_quickgelu_224.dfn2b
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_quickgelu_224.dfn2b/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_quickgelu_224.dfn2b/*.parquet
- config_name: vit_large_patch14_clip_quickgelu_224.metaclip_2pt5b
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_quickgelu_224.metaclip_2pt5b/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_quickgelu_224.metaclip_2pt5b/*.parquet
- config_name: vit_large_patch14_clip_quickgelu_224.metaclip_400m
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_quickgelu_224.metaclip_400m/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_quickgelu_224.metaclip_400m/*.parquet
- config_name: vit_large_patch14_clip_quickgelu_224.openai
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_quickgelu_224.openai/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_quickgelu_224.openai/*.parquet
- config_name: vit_large_patch14_clip_quickgelu_336.openai
  data_files:
  - split: train
    path: train/vit_large_patch14_clip_quickgelu_336.openai/*.parquet
  - split: validation
    path: validation/vit_large_patch14_clip_quickgelu_336.openai/*.parquet
- config_name: vit_large_patch14_dinov2.lvd142m
  data_files:
  - split: train
    path: train/vit_large_patch14_dinov2.lvd142m/*.parquet
  - split: validation
    path: validation/vit_large_patch14_dinov2.lvd142m/*.parquet
- config_name: vit_large_patch14_reg4_dinov2.lvd142m
  data_files:
  - split: train
    path: train/vit_large_patch14_reg4_dinov2.lvd142m/*.parquet
  - split: validation
    path: validation/vit_large_patch14_reg4_dinov2.lvd142m/*.parquet
- config_name: vit_large_patch16_224.augreg_in21k
  data_files:
  - split: train
    path: train/vit_large_patch16_224.augreg_in21k/*.parquet
  - split: validation
    path: validation/vit_large_patch16_224.augreg_in21k/*.parquet
- config_name: vit_large_patch16_224.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_large_patch16_224.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch16_224.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_large_patch16_224.mae
  data_files:
  - split: train
    path: train/vit_large_patch16_224.mae/*.parquet
  - split: validation
    path: validation/vit_large_patch16_224.mae/*.parquet
- config_name: vit_large_patch16_224.orig_in21k
  data_files:
  - split: train
    path: train/vit_large_patch16_224.orig_in21k/*.parquet
  - split: validation
    path: validation/vit_large_patch16_224.orig_in21k/*.parquet
- config_name: vit_large_patch16_384.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_large_patch16_384.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch16_384.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_large_patch16_dinov3.lvd1689m
  data_files:
  - split: train
    path: train/vit_large_patch16_dinov3.lvd1689m/*.parquet
  - split: validation
    path: validation/vit_large_patch16_dinov3.lvd1689m/*.parquet
- config_name: vit_large_patch16_dinov3.sat493m
  data_files:
  - split: train
    path: train/vit_large_patch16_dinov3.sat493m/*.parquet
  - split: validation
    path: validation/vit_large_patch16_dinov3.sat493m/*.parquet
- config_name: vit_large_patch16_dinov3_qkvb.lvd1689m
  data_files:
  - split: train
    path: train/vit_large_patch16_dinov3_qkvb.lvd1689m/*.parquet
  - split: validation
    path: validation/vit_large_patch16_dinov3_qkvb.lvd1689m/*.parquet
- config_name: vit_large_patch16_dinov3_qkvb.sat493m
  data_files:
  - split: train
    path: train/vit_large_patch16_dinov3_qkvb.sat493m/*.parquet
  - split: validation
    path: validation/vit_large_patch16_dinov3_qkvb.sat493m/*.parquet
- config_name: vit_large_patch16_rope_224.naver_in1k
  data_files:
  - split: train
    path: train/vit_large_patch16_rope_224.naver_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch16_rope_224.naver_in1k/*.parquet
- config_name: vit_large_patch16_rope_ape_224.naver_in1k
  data_files:
  - split: train
    path: train/vit_large_patch16_rope_ape_224.naver_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch16_rope_ape_224.naver_in1k/*.parquet
- config_name: vit_large_patch16_rope_mixed_224.naver_in1k
  data_files:
  - split: train
    path: train/vit_large_patch16_rope_mixed_224.naver_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch16_rope_mixed_224.naver_in1k/*.parquet
- config_name: vit_large_patch16_rope_mixed_ape_224.naver_in1k
  data_files:
  - split: train
    path: train/vit_large_patch16_rope_mixed_ape_224.naver_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch16_rope_mixed_ape_224.naver_in1k/*.parquet
- config_name: vit_large_patch16_siglip_256.v2_webli
  data_files:
  - split: train
    path: train/vit_large_patch16_siglip_256.v2_webli/*.parquet
  - split: validation
    path: validation/vit_large_patch16_siglip_256.v2_webli/*.parquet
- config_name: vit_large_patch16_siglip_256.webli
  data_files:
  - split: train
    path: train/vit_large_patch16_siglip_256.webli/*.parquet
  - split: validation
    path: validation/vit_large_patch16_siglip_256.webli/*.parquet
- config_name: vit_large_patch16_siglip_384.v2_webli
  data_files:
  - split: train
    path: train/vit_large_patch16_siglip_384.v2_webli/*.parquet
  - split: validation
    path: validation/vit_large_patch16_siglip_384.v2_webli/*.parquet
- config_name: vit_large_patch16_siglip_384.webli
  data_files:
  - split: train
    path: train/vit_large_patch16_siglip_384.webli/*.parquet
  - split: validation
    path: validation/vit_large_patch16_siglip_384.webli/*.parquet
- config_name: vit_large_patch16_siglip_512.v2_webli
  data_files:
  - split: train
    path: train/vit_large_patch16_siglip_512.v2_webli/*.parquet
  - split: validation
    path: validation/vit_large_patch16_siglip_512.v2_webli/*.parquet
- config_name: vit_large_patch16_siglip_gap_256.v2_webli
  data_files:
  - split: train
    path: train/vit_large_patch16_siglip_gap_256.v2_webli/*.parquet
  - split: validation
    path: validation/vit_large_patch16_siglip_gap_256.v2_webli/*.parquet
- config_name: vit_large_patch16_siglip_gap_256.webli
  data_files:
  - split: train
    path: train/vit_large_patch16_siglip_gap_256.webli/*.parquet
  - split: validation
    path: validation/vit_large_patch16_siglip_gap_256.webli/*.parquet
- config_name: vit_large_patch16_siglip_gap_384.v2_webli
  data_files:
  - split: train
    path: train/vit_large_patch16_siglip_gap_384.v2_webli/*.parquet
  - split: validation
    path: validation/vit_large_patch16_siglip_gap_384.v2_webli/*.parquet
- config_name: vit_large_patch16_siglip_gap_384.webli
  data_files:
  - split: train
    path: train/vit_large_patch16_siglip_gap_384.webli/*.parquet
  - split: validation
    path: validation/vit_large_patch16_siglip_gap_384.webli/*.parquet
- config_name: vit_large_patch16_siglip_gap_512.v2_webli
  data_files:
  - split: train
    path: train/vit_large_patch16_siglip_gap_512.v2_webli/*.parquet
  - split: validation
    path: validation/vit_large_patch16_siglip_gap_512.v2_webli/*.parquet
- config_name: vit_large_patch32_224.orig_in21k
  data_files:
  - split: train
    path: train/vit_large_patch32_224.orig_in21k/*.parquet
  - split: validation
    path: validation/vit_large_patch32_224.orig_in21k/*.parquet
- config_name: vit_large_patch32_384.orig_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_large_patch32_384.orig_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_large_patch32_384.orig_in21k_ft_in1k/*.parquet
- config_name: vit_large_r50_s32_224.augreg_in21k
  data_files:
  - split: train
    path: train/vit_large_r50_s32_224.augreg_in21k/*.parquet
  - split: validation
    path: validation/vit_large_r50_s32_224.augreg_in21k/*.parquet
- config_name: vit_large_r50_s32_224.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_large_r50_s32_224.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_large_r50_s32_224.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_large_r50_s32_384.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_large_r50_s32_384.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_large_r50_s32_384.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_little_patch16_reg1_gap_256.sbb_in12k
  data_files:
  - split: train
    path: train/vit_little_patch16_reg1_gap_256.sbb_in12k/*.parquet
  - split: validation
    path: validation/vit_little_patch16_reg1_gap_256.sbb_in12k/*.parquet
- config_name: vit_little_patch16_reg1_gap_256.sbb_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_little_patch16_reg1_gap_256.sbb_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_little_patch16_reg1_gap_256.sbb_in12k_ft_in1k/*.parquet
- config_name: vit_little_patch16_reg4_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_little_patch16_reg4_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_little_patch16_reg4_gap_256.sbb_in1k/*.parquet
- config_name: vit_medium_patch16_clip_224.tinyclip_yfcc15m
  data_files:
  - split: train
    path: train/vit_medium_patch16_clip_224.tinyclip_yfcc15m/*.parquet
  - split: validation
    path: validation/vit_medium_patch16_clip_224.tinyclip_yfcc15m/*.parquet
- config_name: vit_medium_patch16_gap_240.sw_in12k
  data_files:
  - split: train
    path: train/vit_medium_patch16_gap_240.sw_in12k/*.parquet
  - split: validation
    path: validation/vit_medium_patch16_gap_240.sw_in12k/*.parquet
- config_name: vit_medium_patch16_gap_256.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_medium_patch16_gap_256.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_medium_patch16_gap_256.sw_in12k_ft_in1k/*.parquet
- config_name: vit_medium_patch16_gap_384.sw_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_medium_patch16_gap_384.sw_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_medium_patch16_gap_384.sw_in12k_ft_in1k/*.parquet
- config_name: vit_medium_patch16_reg1_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_medium_patch16_reg1_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_medium_patch16_reg1_gap_256.sbb_in1k/*.parquet
- config_name: vit_medium_patch16_reg4_gap_256.sbb_in12k
  data_files:
  - split: train
    path: train/vit_medium_patch16_reg4_gap_256.sbb_in12k/*.parquet
  - split: validation
    path: validation/vit_medium_patch16_reg4_gap_256.sbb_in12k/*.parquet
- config_name: vit_medium_patch16_reg4_gap_256.sbb_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_medium_patch16_reg4_gap_256.sbb_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_medium_patch16_reg4_gap_256.sbb_in12k_ft_in1k/*.parquet
- config_name: vit_medium_patch16_reg4_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_medium_patch16_reg4_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_medium_patch16_reg4_gap_256.sbb_in1k/*.parquet
- config_name: vit_medium_patch16_rope_reg1_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_medium_patch16_rope_reg1_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_medium_patch16_rope_reg1_gap_256.sbb_in1k/*.parquet
- config_name: vit_medium_patch32_clip_224.tinyclip_laion400m
  data_files:
  - split: train
    path: train/vit_medium_patch32_clip_224.tinyclip_laion400m/*.parquet
  - split: validation
    path: validation/vit_medium_patch32_clip_224.tinyclip_laion400m/*.parquet
- config_name: vit_mediumd_patch16_reg4_gap_256.sbb2_e200_in12k
  data_files:
  - split: train
    path: train/vit_mediumd_patch16_reg4_gap_256.sbb2_e200_in12k/*.parquet
  - split: validation
    path: validation/vit_mediumd_patch16_reg4_gap_256.sbb2_e200_in12k/*.parquet
- config_name: vit_mediumd_patch16_reg4_gap_256.sbb2_e200_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_mediumd_patch16_reg4_gap_256.sbb2_e200_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_mediumd_patch16_reg4_gap_256.sbb2_e200_in12k_ft_in1k/*.parquet
- config_name: vit_mediumd_patch16_reg4_gap_256.sbb_in12k
  data_files:
  - split: train
    path: train/vit_mediumd_patch16_reg4_gap_256.sbb_in12k/*.parquet
  - split: validation
    path: validation/vit_mediumd_patch16_reg4_gap_256.sbb_in12k/*.parquet
- config_name: vit_mediumd_patch16_reg4_gap_256.sbb_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_mediumd_patch16_reg4_gap_256.sbb_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_mediumd_patch16_reg4_gap_256.sbb_in12k_ft_in1k/*.parquet
- config_name: vit_mediumd_patch16_reg4_gap_384.sbb2_e200_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_mediumd_patch16_reg4_gap_384.sbb2_e200_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_mediumd_patch16_reg4_gap_384.sbb2_e200_in12k_ft_in1k/*.parquet
- config_name: vit_mediumd_patch16_rope_reg1_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_mediumd_patch16_rope_reg1_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_mediumd_patch16_rope_reg1_gap_256.sbb_in1k/*.parquet
- config_name: vit_pe_core_base_patch16_224.fb
  data_files:
  - split: train
    path: train/vit_pe_core_base_patch16_224.fb/*.parquet
  - split: validation
    path: validation/vit_pe_core_base_patch16_224.fb/*.parquet
- config_name: vit_pe_core_gigantic_patch14_448.fb
  data_files:
  - split: train
    path: train/vit_pe_core_gigantic_patch14_448.fb/*.parquet
  - split: validation
    path: validation/vit_pe_core_gigantic_patch14_448.fb/*.parquet
- config_name: vit_pe_core_large_patch14_336.fb
  data_files:
  - split: train
    path: train/vit_pe_core_large_patch14_336.fb/*.parquet
  - split: validation
    path: validation/vit_pe_core_large_patch14_336.fb/*.parquet
- config_name: vit_pe_core_small_patch16_384.fb
  data_files:
  - split: train
    path: train/vit_pe_core_small_patch16_384.fb/*.parquet
  - split: validation
    path: validation/vit_pe_core_small_patch16_384.fb/*.parquet
- config_name: vit_pe_core_tiny_patch16_384.fb
  data_files:
  - split: train
    path: train/vit_pe_core_tiny_patch16_384.fb/*.parquet
  - split: validation
    path: validation/vit_pe_core_tiny_patch16_384.fb/*.parquet
- config_name: vit_pe_lang_gigantic_patch14_448.fb
  data_files:
  - split: train
    path: train/vit_pe_lang_gigantic_patch14_448.fb/*.parquet
  - split: validation
    path: validation/vit_pe_lang_gigantic_patch14_448.fb/*.parquet
- config_name: vit_pe_lang_gigantic_patch14_448.fb_tiling
  data_files:
  - split: train
    path: train/vit_pe_lang_gigantic_patch14_448.fb_tiling/*.parquet
  - split: validation
    path: validation/vit_pe_lang_gigantic_patch14_448.fb_tiling/*.parquet
- config_name: vit_pe_lang_large_patch14_448.fb
  data_files:
  - split: train
    path: train/vit_pe_lang_large_patch14_448.fb/*.parquet
  - split: validation
    path: validation/vit_pe_lang_large_patch14_448.fb/*.parquet
- config_name: vit_pe_lang_large_patch14_448.fb_tiling
  data_files:
  - split: train
    path: train/vit_pe_lang_large_patch14_448.fb_tiling/*.parquet
  - split: validation
    path: validation/vit_pe_lang_large_patch14_448.fb_tiling/*.parquet
- config_name: vit_pe_spatial_base_patch16_512.fb
  data_files:
  - split: train
    path: train/vit_pe_spatial_base_patch16_512.fb/*.parquet
  - split: validation
    path: validation/vit_pe_spatial_base_patch16_512.fb/*.parquet
- config_name: vit_pe_spatial_gigantic_patch14_448.fb
  data_files:
  - split: train
    path: train/vit_pe_spatial_gigantic_patch14_448.fb/*.parquet
  - split: validation
    path: validation/vit_pe_spatial_gigantic_patch14_448.fb/*.parquet
- config_name: vit_pe_spatial_large_patch14_448.fb
  data_files:
  - split: train
    path: train/vit_pe_spatial_large_patch14_448.fb/*.parquet
  - split: validation
    path: validation/vit_pe_spatial_large_patch14_448.fb/*.parquet
- config_name: vit_pe_spatial_small_patch16_512.fb
  data_files:
  - split: train
    path: train/vit_pe_spatial_small_patch16_512.fb/*.parquet
  - split: validation
    path: validation/vit_pe_spatial_small_patch16_512.fb/*.parquet
- config_name: vit_pe_spatial_tiny_patch16_512.fb
  data_files:
  - split: train
    path: train/vit_pe_spatial_tiny_patch16_512.fb/*.parquet
  - split: validation
    path: validation/vit_pe_spatial_tiny_patch16_512.fb/*.parquet
- config_name: vit_pwee_patch16_reg1_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_pwee_patch16_reg1_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_pwee_patch16_reg1_gap_256.sbb_in1k/*.parquet
- config_name: vit_relpos_base_patch16_224.sw_in1k
  data_files:
  - split: train
    path: train/vit_relpos_base_patch16_224.sw_in1k/*.parquet
  - split: validation
    path: validation/vit_relpos_base_patch16_224.sw_in1k/*.parquet
- config_name: vit_relpos_base_patch16_clsgap_224.sw_in1k
  data_files:
  - split: train
    path: train/vit_relpos_base_patch16_clsgap_224.sw_in1k/*.parquet
  - split: validation
    path: validation/vit_relpos_base_patch16_clsgap_224.sw_in1k/*.parquet
- config_name: vit_relpos_base_patch32_plus_rpn_256.sw_in1k
  data_files:
  - split: train
    path: train/vit_relpos_base_patch32_plus_rpn_256.sw_in1k/*.parquet
  - split: validation
    path: validation/vit_relpos_base_patch32_plus_rpn_256.sw_in1k/*.parquet
- config_name: vit_relpos_medium_patch16_224.sw_in1k
  data_files:
  - split: train
    path: train/vit_relpos_medium_patch16_224.sw_in1k/*.parquet
  - split: validation
    path: validation/vit_relpos_medium_patch16_224.sw_in1k/*.parquet
- config_name: vit_relpos_medium_patch16_cls_224.sw_in1k
  data_files:
  - split: train
    path: train/vit_relpos_medium_patch16_cls_224.sw_in1k/*.parquet
  - split: validation
    path: validation/vit_relpos_medium_patch16_cls_224.sw_in1k/*.parquet
- config_name: vit_relpos_medium_patch16_rpn_224.sw_in1k
  data_files:
  - split: train
    path: train/vit_relpos_medium_patch16_rpn_224.sw_in1k/*.parquet
  - split: validation
    path: validation/vit_relpos_medium_patch16_rpn_224.sw_in1k/*.parquet
- config_name: vit_relpos_small_patch16_224.sw_in1k
  data_files:
  - split: train
    path: train/vit_relpos_small_patch16_224.sw_in1k/*.parquet
  - split: validation
    path: validation/vit_relpos_small_patch16_224.sw_in1k/*.parquet
- config_name: vit_small_patch14_dinov2.lvd142m
  data_files:
  - split: train
    path: train/vit_small_patch14_dinov2.lvd142m/*.parquet
  - split: validation
    path: validation/vit_small_patch14_dinov2.lvd142m/*.parquet
- config_name: vit_small_patch14_reg4_dinov2.lvd142m
  data_files:
  - split: train
    path: train/vit_small_patch14_reg4_dinov2.lvd142m/*.parquet
  - split: validation
    path: validation/vit_small_patch14_reg4_dinov2.lvd142m/*.parquet
- config_name: vit_small_patch16_224.augreg_in1k
  data_files:
  - split: train
    path: train/vit_small_patch16_224.augreg_in1k/*.parquet
  - split: validation
    path: validation/vit_small_patch16_224.augreg_in1k/*.parquet
- config_name: vit_small_patch16_224.augreg_in21k
  data_files:
  - split: train
    path: train/vit_small_patch16_224.augreg_in21k/*.parquet
  - split: validation
    path: validation/vit_small_patch16_224.augreg_in21k/*.parquet
- config_name: vit_small_patch16_224.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_small_patch16_224.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_small_patch16_224.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_small_patch16_224.dino
  data_files:
  - split: train
    path: train/vit_small_patch16_224.dino/*.parquet
  - split: validation
    path: validation/vit_small_patch16_224.dino/*.parquet
- config_name: vit_small_patch16_384.augreg_in1k
  data_files:
  - split: train
    path: train/vit_small_patch16_384.augreg_in1k/*.parquet
  - split: validation
    path: validation/vit_small_patch16_384.augreg_in1k/*.parquet
- config_name: vit_small_patch16_384.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_small_patch16_384.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_small_patch16_384.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_small_patch16_dinov3.lvd1689m
  data_files:
  - split: train
    path: train/vit_small_patch16_dinov3.lvd1689m/*.parquet
  - split: validation
    path: validation/vit_small_patch16_dinov3.lvd1689m/*.parquet
- config_name: vit_small_patch16_dinov3_qkvb.lvd1689m
  data_files:
  - split: train
    path: train/vit_small_patch16_dinov3_qkvb.lvd1689m/*.parquet
  - split: validation
    path: validation/vit_small_patch16_dinov3_qkvb.lvd1689m/*.parquet
- config_name: vit_small_patch16_rope_224.naver_in1k
  data_files:
  - split: train
    path: train/vit_small_patch16_rope_224.naver_in1k/*.parquet
  - split: validation
    path: validation/vit_small_patch16_rope_224.naver_in1k/*.parquet
- config_name: vit_small_patch16_rope_ape_224.naver_in1k
  data_files:
  - split: train
    path: train/vit_small_patch16_rope_ape_224.naver_in1k/*.parquet
  - split: validation
    path: validation/vit_small_patch16_rope_ape_224.naver_in1k/*.parquet
- config_name: vit_small_patch16_rope_mixed_224.naver_in1k
  data_files:
  - split: train
    path: train/vit_small_patch16_rope_mixed_224.naver_in1k/*.parquet
  - split: validation
    path: validation/vit_small_patch16_rope_mixed_224.naver_in1k/*.parquet
- config_name: vit_small_patch16_rope_mixed_ape_224.naver_in1k
  data_files:
  - split: train
    path: train/vit_small_patch16_rope_mixed_ape_224.naver_in1k/*.parquet
  - split: validation
    path: validation/vit_small_patch16_rope_mixed_ape_224.naver_in1k/*.parquet
- config_name: vit_small_patch32_224.augreg_in21k
  data_files:
  - split: train
    path: train/vit_small_patch32_224.augreg_in21k/*.parquet
  - split: validation
    path: validation/vit_small_patch32_224.augreg_in21k/*.parquet
- config_name: vit_small_patch32_224.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_small_patch32_224.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_small_patch32_224.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_small_patch32_384.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_small_patch32_384.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_small_patch32_384.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_small_patch8_224.dino
  data_files:
  - split: train
    path: train/vit_small_patch8_224.dino/*.parquet
  - split: validation
    path: validation/vit_small_patch8_224.dino/*.parquet
- config_name: vit_small_plus_patch16_dinov3.lvd1689m
  data_files:
  - split: train
    path: train/vit_small_plus_patch16_dinov3.lvd1689m/*.parquet
  - split: validation
    path: validation/vit_small_plus_patch16_dinov3.lvd1689m/*.parquet
- config_name: vit_small_plus_patch16_dinov3_qkvb.lvd1689m
  data_files:
  - split: train
    path: train/vit_small_plus_patch16_dinov3_qkvb.lvd1689m/*.parquet
  - split: validation
    path: validation/vit_small_plus_patch16_dinov3_qkvb.lvd1689m/*.parquet
- config_name: vit_small_r26_s32_224.augreg_in21k
  data_files:
  - split: train
    path: train/vit_small_r26_s32_224.augreg_in21k/*.parquet
  - split: validation
    path: validation/vit_small_r26_s32_224.augreg_in21k/*.parquet
- config_name: vit_small_r26_s32_224.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_small_r26_s32_224.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_small_r26_s32_224.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_small_r26_s32_384.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_small_r26_s32_384.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_small_r26_s32_384.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_so150m2_patch16_reg1_gap_256.sbb_e200_in12k
  data_files:
  - split: train
    path: train/vit_so150m2_patch16_reg1_gap_256.sbb_e200_in12k/*.parquet
  - split: validation
    path: validation/vit_so150m2_patch16_reg1_gap_256.sbb_e200_in12k/*.parquet
- config_name: vit_so150m2_patch16_reg1_gap_256.sbb_e200_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_so150m2_patch16_reg1_gap_256.sbb_e200_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_so150m2_patch16_reg1_gap_256.sbb_e200_in12k_ft_in1k/*.parquet
- config_name: vit_so150m2_patch16_reg1_gap_384.sbb_e200_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_so150m2_patch16_reg1_gap_384.sbb_e200_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_so150m2_patch16_reg1_gap_384.sbb_e200_in12k_ft_in1k/*.parquet
- config_name: vit_so150m2_patch16_reg1_gap_448.sbb_e200_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_so150m2_patch16_reg1_gap_448.sbb_e200_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_so150m2_patch16_reg1_gap_448.sbb_e200_in12k_ft_in1k/*.parquet
- config_name: vit_so150m_patch16_reg4_gap_256.sbb_e250_in12k
  data_files:
  - split: train
    path: train/vit_so150m_patch16_reg4_gap_256.sbb_e250_in12k/*.parquet
  - split: validation
    path: validation/vit_so150m_patch16_reg4_gap_256.sbb_e250_in12k/*.parquet
- config_name: vit_so150m_patch16_reg4_gap_256.sbb_e250_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_so150m_patch16_reg4_gap_256.sbb_e250_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_so150m_patch16_reg4_gap_256.sbb_e250_in12k_ft_in1k/*.parquet
- config_name: vit_so150m_patch16_reg4_gap_384.sbb_e250_in12k_ft_in1k
  data_files:
  - split: train
    path: train/vit_so150m_patch16_reg4_gap_384.sbb_e250_in12k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_so150m_patch16_reg4_gap_384.sbb_e250_in12k_ft_in1k/*.parquet
- config_name: vit_so400m_patch14_siglip_224.v2_webli
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_224.v2_webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_224.v2_webli/*.parquet
- config_name: vit_so400m_patch14_siglip_224.webli
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_224.webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_224.webli/*.parquet
- config_name: vit_so400m_patch14_siglip_378.v2_webli
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_378.v2_webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_378.v2_webli/*.parquet
- config_name: vit_so400m_patch14_siglip_378.webli
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_378.webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_378.webli/*.parquet
- config_name: vit_so400m_patch14_siglip_378.webli_ft_in1k
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_378.webli_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_378.webli_ft_in1k/*.parquet
- config_name: vit_so400m_patch14_siglip_384.webli
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_384.webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_384.webli/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_224.pali2_10b_pt
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_224.pali2_10b_pt/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_224.pali2_10b_pt/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_224.pali2_3b_pt
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_224.pali2_3b_pt/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_224.pali2_3b_pt/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_224.pali_mix
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_224.pali_mix/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_224.pali_mix/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_224.pali_pt
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_224.pali_pt/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_224.pali_pt/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_224.v2_webli
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_224.v2_webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_224.v2_webli/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_224.webli
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_224.webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_224.webli/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_378.v2_webli
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_378.v2_webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_378.v2_webli/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_378.webli
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_378.webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_378.webli/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_378.webli_ft_in1k
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_378.webli_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_378.webli_ft_in1k/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_384.webli
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_384.webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_384.webli/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_448.pali2_10b_docci
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_448.pali2_10b_docci/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_448.pali2_10b_docci/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_448.pali2_10b_pt
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_448.pali2_10b_pt/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_448.pali2_10b_pt/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_448.pali2_3b_docci
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_448.pali2_3b_docci/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_448.pali2_3b_docci/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_448.pali2_3b_pt
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_448.pali2_3b_pt/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_448.pali2_3b_pt/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_448.pali_mix
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_448.pali_mix/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_448.pali_mix/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_448.pali_ocrvqa
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_448.pali_ocrvqa/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_448.pali_ocrvqa/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_448.pali_pt
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_448.pali_pt/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_448.pali_pt/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_448.pali_refcoco_seg
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_448.pali_refcoco_seg/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_448.pali_refcoco_seg/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_896.pali2_10b_pt
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_896.pali2_10b_pt/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_896.pali2_10b_pt/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_896.pali2_3b_pt
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_896.pali2_3b_pt/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_896.pali2_3b_pt/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_896.pali_ocrvqa
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_896.pali_ocrvqa/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_896.pali_ocrvqa/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_896.pali_pt
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_896.pali_pt/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_896.pali_pt/*.parquet
- config_name: vit_so400m_patch14_siglip_gap_896.pali_refcoco_seg
  data_files:
  - split: train
    path: train/vit_so400m_patch14_siglip_gap_896.pali_refcoco_seg/*.parquet
  - split: validation
    path: validation/vit_so400m_patch14_siglip_gap_896.pali_refcoco_seg/*.parquet
- config_name: vit_so400m_patch16_siglip_256.v2_webli
  data_files:
  - split: train
    path: train/vit_so400m_patch16_siglip_256.v2_webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch16_siglip_256.v2_webli/*.parquet
- config_name: vit_so400m_patch16_siglip_256.webli_i18n
  data_files:
  - split: train
    path: train/vit_so400m_patch16_siglip_256.webli_i18n/*.parquet
  - split: validation
    path: validation/vit_so400m_patch16_siglip_256.webli_i18n/*.parquet
- config_name: vit_so400m_patch16_siglip_384.v2_webli
  data_files:
  - split: train
    path: train/vit_so400m_patch16_siglip_384.v2_webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch16_siglip_384.v2_webli/*.parquet
- config_name: vit_so400m_patch16_siglip_512.v2_webli
  data_files:
  - split: train
    path: train/vit_so400m_patch16_siglip_512.v2_webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch16_siglip_512.v2_webli/*.parquet
- config_name: vit_so400m_patch16_siglip_gap_256.v2_webli
  data_files:
  - split: train
    path: train/vit_so400m_patch16_siglip_gap_256.v2_webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch16_siglip_gap_256.v2_webli/*.parquet
- config_name: vit_so400m_patch16_siglip_gap_256.webli_i18n
  data_files:
  - split: train
    path: train/vit_so400m_patch16_siglip_gap_256.webli_i18n/*.parquet
  - split: validation
    path: validation/vit_so400m_patch16_siglip_gap_256.webli_i18n/*.parquet
- config_name: vit_so400m_patch16_siglip_gap_384.v2_webli
  data_files:
  - split: train
    path: train/vit_so400m_patch16_siglip_gap_384.v2_webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch16_siglip_gap_384.v2_webli/*.parquet
- config_name: vit_so400m_patch16_siglip_gap_512.v2_webli
  data_files:
  - split: train
    path: train/vit_so400m_patch16_siglip_gap_512.v2_webli/*.parquet
  - split: validation
    path: validation/vit_so400m_patch16_siglip_gap_512.v2_webli/*.parquet
- config_name: vit_srelpos_medium_patch16_224.sw_in1k
  data_files:
  - split: train
    path: train/vit_srelpos_medium_patch16_224.sw_in1k/*.parquet
  - split: validation
    path: validation/vit_srelpos_medium_patch16_224.sw_in1k/*.parquet
- config_name: vit_srelpos_small_patch16_224.sw_in1k
  data_files:
  - split: train
    path: train/vit_srelpos_small_patch16_224.sw_in1k/*.parquet
  - split: validation
    path: validation/vit_srelpos_small_patch16_224.sw_in1k/*.parquet
- config_name: vit_tiny_patch16_224.augreg_in21k
  data_files:
  - split: train
    path: train/vit_tiny_patch16_224.augreg_in21k/*.parquet
  - split: validation
    path: validation/vit_tiny_patch16_224.augreg_in21k/*.parquet
- config_name: vit_tiny_patch16_224.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_tiny_patch16_224.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_tiny_patch16_224.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_tiny_patch16_384.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_tiny_patch16_384.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_tiny_patch16_384.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_tiny_r_s16_p8_224.augreg_in21k
  data_files:
  - split: train
    path: train/vit_tiny_r_s16_p8_224.augreg_in21k/*.parquet
  - split: validation
    path: validation/vit_tiny_r_s16_p8_224.augreg_in21k/*.parquet
- config_name: vit_tiny_r_s16_p8_224.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_tiny_r_s16_p8_224.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_tiny_r_s16_p8_224.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_tiny_r_s16_p8_384.augreg_in21k_ft_in1k
  data_files:
  - split: train
    path: train/vit_tiny_r_s16_p8_384.augreg_in21k_ft_in1k/*.parquet
  - split: validation
    path: validation/vit_tiny_r_s16_p8_384.augreg_in21k_ft_in1k/*.parquet
- config_name: vit_wee_patch16_reg1_gap_256.sbb_in1k
  data_files:
  - split: train
    path: train/vit_wee_patch16_reg1_gap_256.sbb_in1k/*.parquet
  - split: validation
    path: validation/vit_wee_patch16_reg1_gap_256.sbb_in1k/*.parquet
- config_name: vit_xsmall_patch16_clip_224.tinyclip_yfcc15m
  data_files:
  - split: train
    path: train/vit_xsmall_patch16_clip_224.tinyclip_yfcc15m/*.parquet
  - split: validation
    path: validation/vit_xsmall_patch16_clip_224.tinyclip_yfcc15m/*.parquet
- config_name: vitamin_base_224.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_base_224.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_base_224.datacomp1b_clip/*.parquet
- config_name: vitamin_base_224.datacomp1b_clip_ltt
  data_files:
  - split: train
    path: train/vitamin_base_224.datacomp1b_clip_ltt/*.parquet
  - split: validation
    path: validation/vitamin_base_224.datacomp1b_clip_ltt/*.parquet
- config_name: vitamin_large2_224.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_large2_224.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_large2_224.datacomp1b_clip/*.parquet
- config_name: vitamin_large2_256.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_large2_256.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_large2_256.datacomp1b_clip/*.parquet
- config_name: vitamin_large2_336.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_large2_336.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_large2_336.datacomp1b_clip/*.parquet
- config_name: vitamin_large2_384.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_large2_384.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_large2_384.datacomp1b_clip/*.parquet
- config_name: vitamin_large_224.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_large_224.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_large_224.datacomp1b_clip/*.parquet
- config_name: vitamin_large_256.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_large_256.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_large_256.datacomp1b_clip/*.parquet
- config_name: vitamin_large_336.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_large_336.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_large_336.datacomp1b_clip/*.parquet
- config_name: vitamin_large_384.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_large_384.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_large_384.datacomp1b_clip/*.parquet
- config_name: vitamin_small_224.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_small_224.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_small_224.datacomp1b_clip/*.parquet
- config_name: vitamin_small_224.datacomp1b_clip_ltt
  data_files:
  - split: train
    path: train/vitamin_small_224.datacomp1b_clip_ltt/*.parquet
  - split: validation
    path: validation/vitamin_small_224.datacomp1b_clip_ltt/*.parquet
- config_name: vitamin_xlarge_256.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_xlarge_256.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_xlarge_256.datacomp1b_clip/*.parquet
- config_name: vitamin_xlarge_336.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_xlarge_336.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_xlarge_336.datacomp1b_clip/*.parquet
- config_name: vitamin_xlarge_384.datacomp1b_clip
  data_files:
  - split: train
    path: train/vitamin_xlarge_384.datacomp1b_clip/*.parquet
  - split: validation
    path: validation/vitamin_xlarge_384.datacomp1b_clip/*.parquet
- config_name: volo_d1_224.sail_in1k
  data_files:
  - split: train
    path: train/volo_d1_224.sail_in1k/*.parquet
  - split: validation
    path: validation/volo_d1_224.sail_in1k/*.parquet
- config_name: volo_d1_384.sail_in1k
  data_files:
  - split: train
    path: train/volo_d1_384.sail_in1k/*.parquet
  - split: validation
    path: validation/volo_d1_384.sail_in1k/*.parquet
- config_name: volo_d2_224.sail_in1k
  data_files:
  - split: train
    path: train/volo_d2_224.sail_in1k/*.parquet
  - split: validation
    path: validation/volo_d2_224.sail_in1k/*.parquet
- config_name: volo_d2_384.sail_in1k
  data_files:
  - split: train
    path: train/volo_d2_384.sail_in1k/*.parquet
  - split: validation
    path: validation/volo_d2_384.sail_in1k/*.parquet
- config_name: volo_d3_224.sail_in1k
  data_files:
  - split: train
    path: train/volo_d3_224.sail_in1k/*.parquet
  - split: validation
    path: validation/volo_d3_224.sail_in1k/*.parquet
- config_name: volo_d3_448.sail_in1k
  data_files:
  - split: train
    path: train/volo_d3_448.sail_in1k/*.parquet
  - split: validation
    path: validation/volo_d3_448.sail_in1k/*.parquet
- config_name: volo_d4_224.sail_in1k
  data_files:
  - split: train
    path: train/volo_d4_224.sail_in1k/*.parquet
  - split: validation
    path: validation/volo_d4_224.sail_in1k/*.parquet
- config_name: volo_d4_448.sail_in1k
  data_files:
  - split: train
    path: train/volo_d4_448.sail_in1k/*.parquet
  - split: validation
    path: validation/volo_d4_448.sail_in1k/*.parquet
- config_name: volo_d5_224.sail_in1k
  data_files:
  - split: train
    path: train/volo_d5_224.sail_in1k/*.parquet
  - split: validation
    path: validation/volo_d5_224.sail_in1k/*.parquet
- config_name: volo_d5_448.sail_in1k
  data_files:
  - split: train
    path: train/volo_d5_448.sail_in1k/*.parquet
  - split: validation
    path: validation/volo_d5_448.sail_in1k/*.parquet
- config_name: volo_d5_512.sail_in1k
  data_files:
  - split: train
    path: train/volo_d5_512.sail_in1k/*.parquet
  - split: validation
    path: validation/volo_d5_512.sail_in1k/*.parquet
- config_name: wide_resnet101_2.tv2_in1k
  data_files:
  - split: train
    path: train/wide_resnet101_2.tv2_in1k/*.parquet
  - split: validation
    path: validation/wide_resnet101_2.tv2_in1k/*.parquet
- config_name: wide_resnet101_2.tv_in1k
  data_files:
  - split: train
    path: train/wide_resnet101_2.tv_in1k/*.parquet
  - split: validation
    path: validation/wide_resnet101_2.tv_in1k/*.parquet
- config_name: wide_resnet50_2.racm_in1k
  data_files:
  - split: train
    path: train/wide_resnet50_2.racm_in1k/*.parquet
  - split: validation
    path: validation/wide_resnet50_2.racm_in1k/*.parquet
- config_name: wide_resnet50_2.tv2_in1k
  data_files:
  - split: train
    path: train/wide_resnet50_2.tv2_in1k/*.parquet
  - split: validation
    path: validation/wide_resnet50_2.tv2_in1k/*.parquet
- config_name: wide_resnet50_2.tv_in1k
  data_files:
  - split: train
    path: train/wide_resnet50_2.tv_in1k/*.parquet
  - split: validation
    path: validation/wide_resnet50_2.tv_in1k/*.parquet
- config_name: xception41.tf_in1k
  data_files:
  - split: train
    path: train/xception41.tf_in1k/*.parquet
  - split: validation
    path: validation/xception41.tf_in1k/*.parquet
- config_name: xception41p.ra3_in1k
  data_files:
  - split: train
    path: train/xception41p.ra3_in1k/*.parquet
  - split: validation
    path: validation/xception41p.ra3_in1k/*.parquet
- config_name: xception65.ra3_in1k
  data_files:
  - split: train
    path: train/xception65.ra3_in1k/*.parquet
  - split: validation
    path: validation/xception65.ra3_in1k/*.parquet
- config_name: xception65.tf_in1k
  data_files:
  - split: train
    path: train/xception65.tf_in1k/*.parquet
  - split: validation
    path: validation/xception65.tf_in1k/*.parquet
- config_name: xception65p.ra3_in1k
  data_files:
  - split: train
    path: train/xception65p.ra3_in1k/*.parquet
  - split: validation
    path: validation/xception65p.ra3_in1k/*.parquet
- config_name: xception71.tf_in1k
  data_files:
  - split: train
    path: train/xception71.tf_in1k/*.parquet
  - split: validation
    path: validation/xception71.tf_in1k/*.parquet
- config_name: xcit_large_24_p16_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_large_24_p16_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_large_24_p16_224.fb_dist_in1k/*.parquet
- config_name: xcit_large_24_p16_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_large_24_p16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_large_24_p16_224.fb_in1k/*.parquet
- config_name: xcit_large_24_p16_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_large_24_p16_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_large_24_p16_384.fb_dist_in1k/*.parquet
- config_name: xcit_large_24_p8_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_large_24_p8_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_large_24_p8_224.fb_dist_in1k/*.parquet
- config_name: xcit_large_24_p8_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_large_24_p8_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_large_24_p8_224.fb_in1k/*.parquet
- config_name: xcit_large_24_p8_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_large_24_p8_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_large_24_p8_384.fb_dist_in1k/*.parquet
- config_name: xcit_medium_24_p16_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_medium_24_p16_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_medium_24_p16_224.fb_dist_in1k/*.parquet
- config_name: xcit_medium_24_p16_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_medium_24_p16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_medium_24_p16_224.fb_in1k/*.parquet
- config_name: xcit_medium_24_p16_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_medium_24_p16_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_medium_24_p16_384.fb_dist_in1k/*.parquet
- config_name: xcit_medium_24_p8_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_medium_24_p8_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_medium_24_p8_224.fb_dist_in1k/*.parquet
- config_name: xcit_medium_24_p8_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_medium_24_p8_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_medium_24_p8_224.fb_in1k/*.parquet
- config_name: xcit_medium_24_p8_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_medium_24_p8_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_medium_24_p8_384.fb_dist_in1k/*.parquet
- config_name: xcit_nano_12_p16_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_nano_12_p16_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_nano_12_p16_224.fb_dist_in1k/*.parquet
- config_name: xcit_nano_12_p16_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_nano_12_p16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_nano_12_p16_224.fb_in1k/*.parquet
- config_name: xcit_nano_12_p16_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_nano_12_p16_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_nano_12_p16_384.fb_dist_in1k/*.parquet
- config_name: xcit_nano_12_p8_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_nano_12_p8_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_nano_12_p8_224.fb_dist_in1k/*.parquet
- config_name: xcit_nano_12_p8_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_nano_12_p8_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_nano_12_p8_224.fb_in1k/*.parquet
- config_name: xcit_nano_12_p8_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_nano_12_p8_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_nano_12_p8_384.fb_dist_in1k/*.parquet
- config_name: xcit_small_12_p16_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_small_12_p16_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_small_12_p16_224.fb_dist_in1k/*.parquet
- config_name: xcit_small_12_p16_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_small_12_p16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_small_12_p16_224.fb_in1k/*.parquet
- config_name: xcit_small_12_p16_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_small_12_p16_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_small_12_p16_384.fb_dist_in1k/*.parquet
- config_name: xcit_small_12_p8_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_small_12_p8_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_small_12_p8_224.fb_dist_in1k/*.parquet
- config_name: xcit_small_12_p8_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_small_12_p8_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_small_12_p8_224.fb_in1k/*.parquet
- config_name: xcit_small_12_p8_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_small_12_p8_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_small_12_p8_384.fb_dist_in1k/*.parquet
- config_name: xcit_small_24_p16_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_small_24_p16_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_small_24_p16_224.fb_dist_in1k/*.parquet
- config_name: xcit_small_24_p16_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_small_24_p16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_small_24_p16_224.fb_in1k/*.parquet
- config_name: xcit_small_24_p16_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_small_24_p16_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_small_24_p16_384.fb_dist_in1k/*.parquet
- config_name: xcit_small_24_p8_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_small_24_p8_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_small_24_p8_224.fb_dist_in1k/*.parquet
- config_name: xcit_small_24_p8_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_small_24_p8_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_small_24_p8_224.fb_in1k/*.parquet
- config_name: xcit_small_24_p8_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_small_24_p8_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_small_24_p8_384.fb_dist_in1k/*.parquet
- config_name: xcit_tiny_12_p16_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_tiny_12_p16_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_tiny_12_p16_224.fb_dist_in1k/*.parquet
- config_name: xcit_tiny_12_p16_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_tiny_12_p16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_tiny_12_p16_224.fb_in1k/*.parquet
- config_name: xcit_tiny_12_p16_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_tiny_12_p16_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_tiny_12_p16_384.fb_dist_in1k/*.parquet
- config_name: xcit_tiny_12_p8_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_tiny_12_p8_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_tiny_12_p8_224.fb_dist_in1k/*.parquet
- config_name: xcit_tiny_12_p8_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_tiny_12_p8_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_tiny_12_p8_224.fb_in1k/*.parquet
- config_name: xcit_tiny_12_p8_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_tiny_12_p8_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_tiny_12_p8_384.fb_dist_in1k/*.parquet
- config_name: xcit_tiny_24_p16_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_tiny_24_p16_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_tiny_24_p16_224.fb_dist_in1k/*.parquet
- config_name: xcit_tiny_24_p16_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_tiny_24_p16_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_tiny_24_p16_224.fb_in1k/*.parquet
- config_name: xcit_tiny_24_p16_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_tiny_24_p16_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_tiny_24_p16_384.fb_dist_in1k/*.parquet
- config_name: xcit_tiny_24_p8_224.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_tiny_24_p8_224.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_tiny_24_p8_224.fb_dist_in1k/*.parquet
- config_name: xcit_tiny_24_p8_224.fb_in1k
  data_files:
  - split: train
    path: train/xcit_tiny_24_p8_224.fb_in1k/*.parquet
  - split: validation
    path: validation/xcit_tiny_24_p8_224.fb_in1k/*.parquet
- config_name: xcit_tiny_24_p8_384.fb_dist_in1k
  data_files:
  - split: train
    path: train/xcit_tiny_24_p8_384.fb_dist_in1k/*.parquet
  - split: validation
    path: validation/xcit_tiny_24_p8_384.fb_dist_in1k/*.parquet
---

# Latents for coco2017 (timm)

<h5 align="center">

[![arXiv](https://img.shields.io/badge/Arxiv-2605.09485-b31b1b.svg?logo=arXiv)](https://arxiv.org/abs/2605.09485)&nbsp;[![GitHub](https://img.shields.io/badge/GitHub-Code-181717.svg?logo=github)](https://github.com/SPAICOM/semasia-datasets)&nbsp;[![HuggingFace](https://img.shields.io/badge/HuggingFace-SEMASIA-white?logo=huggingface&logoColor=FF9D00)](https://huggingface.co/collections/spaicom-lab/semasia)&nbsp;[![Open in molab](https://marimo.io/molab-shield.svg)](https://molab.marimo.io/github/SPAICOM/semasia-datasets/blob/main/notebooks/semasia.py)

 <br>

</h5>

This repository hosts **precomputed latent representations (embeddings)** extracted from `timm` image-classification backbones on `coco2017`, released as part of SEMASIA — a large-scale resource for studying semantic communication, cross-model latent space alignment, and explainability.
Each **config** corresponds to a single model;
only that model's Parquet files are read on `load_dataset`.

## Usage

Load with `datasets` and convert to `torch`:

```python
from datasets import load_dataset
import torch

ds = load_dataset(
    "spaicom-lab/semasia-coco2017",  # repository  →  which benchmark
    "aimv2_1b_patch14_224.apple_pt",  # config      →  which model
    split="train",  # split       →  which partition
).with_format("torch")

embeddings = torch.vstack(list(ds["embedding"]))  # (N, d)
id = torch.tensor(ds["id"])  # (N,)
```

Or read the Parquet files directly with `polars`:

```python
import polars as pl

df = pl.read_parquet(
    "hf://datasets/spaicom-lab/semasia-coco2017/train/aimv2_1b_patch14_224.apple_pt/*.parquet"
)

embeddings = df["embedding"].to_numpy()  # shape (N, d)
id = df["id"].to_numpy()  # shape (N,)
```

## Fields

Columns available in each Parquet file for this dataset:

| Field | Description |
|-------|-------------|
| `id` | Official COCO 2017 `image_id` of the image (not a row index): unique within a split and the same for every model, so it maps a row back to the image in COCO. |
| `model_name` | `timm` model that produced this row's embedding (constant within a config). |
| `embedding` | Precomputed latent representation extracted by the model (dimensionality depends on config; see [model registry](https://huggingface.co/datasets/spaicom-lab/semasia-model-registry)). |
| `objects` | Annotations of the objects in the image, as lists with one entry per object (empty if the image has none): `id` (id of the object), `area`, `bbox` (`x, y, width, height` in absolute coordinates), `label` (index of the category in the 92-class list of COCO, of which 80 are used) and `iscrowd`. |
| `captions` | Captions of the image (5 to 7 per image). |
| `captions_ids` | Ids of the captions, in the same order as `captions` (they are not ids of the objects). |
| `license` | Integer code of the license of the image, as in the COCO 2017 annotations. |
| `coco_url` | URL of the image on cocodataset.org. |
| `flickr_url` | URL of the image on Flickr. |

## Available Models

Number of models with precomputed embeddings, per split:

| Split | # Models |
|-------|----------|
| train | 1699 |
| validation | 1699 |

## Notes
- Configs are generated from what is actually
  uploaded on the Hub (parquet presence).
- Built by joining [rafaelpadilla/coco2017](https://huggingface.co/datasets/rafaelpadilla/coco2017) and [phiyodr/coco2017](https://huggingface.co/datasets/phiyodr/coco2017)
- Code: [github.com/SPAICOM/semasia-datasets](https://github.com/SPAICOM/semasia-datasets)
- Model metadata (architecture family, parameter count, embedding dimension, pretraining details, ...) for every model in this dataset is available in the [model registry](https://huggingface.co/datasets/spaicom-lab/semasia-model-registry).


## License

The embeddings are released under `cc-by-nc-4.0`.

## Citation

If you use this dataset, please cite:

```bibtex
@misc{pandolfo2026semasialargescaledatasetsemantically,
      title={SEMASIA: A Large-Scale Dataset of Semantically Structured Latent Representations},
      author={Mario Edoardo Pandolfo and Enrico Grimaldi and Lorenzo Marinucci and Leonardo Di Nino and Simone Fiorellino and Sergio Barbarossa and Paolo Di Lorenzo},
      year={2026},
      eprint={2605.09485},
      archivePrefix={arXiv},
      primaryClass={cs.LG},
      url={https://arxiv.org/abs/2605.09485},
}
```

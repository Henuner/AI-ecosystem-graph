---
license: apache-2.0
task_categories:
- sentence-similarity
- text-ranking
language:
- en
- zh
tags:
- sentence-transformers
configs:
- config_name: agnews
  data_files: "agnews/*.parquet"
- config_name: All_classification
  data_files: "All_classification/*.parquet"
- config_name: AllArxiv_clustering
  data_files: "AllArxiv_clustering/*.parquet"
- config_name: AllNLI
  data_files: "AllNLI/*.parquet"
- config_name: altlex
  data_files: "altlex/*.parquet"
- config_name: amazon-qa
  data_files: "amazon-qa/*.parquet"
- config_name: amazon_review_2018_1m
  data_files: "amazon_review_2018_1m/*.parquet"
- config_name: ccnews_title_text
  data_files: "ccnews_title_text/*.parquet"
- config_name: cMedQA2
  data_files: "cMedQA2/*.parquet"
- config_name: cnn_dailymail
  data_files: "cnn_dailymail/*.parquet"
- config_name: cnn_dailymail_splitted
  data_files: "cnn_dailymail_splitted/*.parquet"
- config_name: coco_captions
  data_files: "coco_captions/*.parquet"
- config_name: codesearchnet
  data_files: "codesearchnet/*.parquet"
- config_name: dureader
  data_files: "dureader/*.parquet"
- config_name: eli5_question_answer
  data_files: "eli5_question_answer/*.parquet"
- config_name: fever
  data_files: "fever/*.parquet"
- config_name: fiqa
  data_files: "fiqa/*.parquet"
- config_name: flickr30k_captions
  data_files: "flickr30k_captions/*.parquet"
- config_name: gooaq_pairs
  data_files: "gooaq_pairs/*.parquet"
- config_name: hotpotqa
  data_files: "hotpotqa/*.parquet"
- config_name: medmcqa
  data_files: "medmcqa/*.parquet"
- config_name: miracl
  data_files: "miracl/*.parquet"
- config_name: MLDR
  data_files: "MLDR/*.parquet"
- config_name: mmarco-zh
  data_files: "mmarco-zh/*.parquet"
- config_name: mr_tydi_combined
  data_files: "mr_tydi_combined/*.parquet"
- config_name: msmarco
  data_files: "msmarco/*.parquet"
- config_name: nfcorpus
  data_files: "nfcorpus/*.parquet"
- config_name: npr
  data_files: "npr/*.parquet"
- config_name: nq
  data_files: "nq/*.parquet"
- config_name: others
  data_files: "others/*.parquet"
- config_name: PAQ_pairs_100k
  data_files: "PAQ_pairs_100k/*.parquet"
- config_name: quora_duplicates_triplets
  data_files: "quora_duplicates_triplets/*.parquet"
- config_name: S2ORC_title_abstract_100k
  data_files: "S2ORC_title_abstract_100k/*.parquet"
- config_name: scifact
  data_files: "scifact/*.parquet"
- config_name: searchQA_top5_snippets
  data_files: "searchQA_top5_snippets/*.parquet"
- config_name: sentence-compression
  data_files: "sentence-compression/*.parquet"
- config_name: SimpleWiki
  data_files: "SimpleWiki/*.parquet"
- config_name: specter_train_triples
  data_files: "specter_train_triples/*.parquet"
- config_name: squad_pairs
  data_files: "squad_pairs/*.parquet"
- config_name: stackexchange_duplicate_questions_body_body
  data_files: "stackexchange_duplicate_questions_body_body/*.parquet"
- config_name: stackexchange_duplicate_questions_title-body_title-body
  data_files: "stackexchange_duplicate_questions_title-body_title-body/*.parquet"
- config_name: stackexchange_duplicate_questions_title_title
  data_files: "stackexchange_duplicate_questions_title_title/*.parquet"
- config_name: synthetic
  data_files: "synthetic/*.parquet"
- config_name: t2ranking
  data_files: "t2ranking/*.parquet"
- config_name: trivia
  data_files: "trivia/*.parquet"
- config_name: WikiAnswers_100k
  data_files: "WikiAnswers_100k/*.parquet"
- config_name: wikihow
  data_files: "wikihow/*.parquet"
- config_name: xsum
  data_files: "xsum/*.parquet"
- config_name: yahoo_answers_question_answer
  data_files: "yahoo_answers_question_answer/*.parquet"
- config_name: yahoo_answers_title_answer
  data_files: "yahoo_answers_title_answer/*.parquet"
- config_name: yahoo_answers_title_question
  data_files: "yahoo_answers_title_question/*.parquet"
---

# Training Dataset for LightRetriever
This repo holds all training datasets of the research paper "[LightRetriever: A LLM-based Hybrid Retrieval Architecture with 1000x Faster Query Inference
](https://arxiv.org/abs/2505.12260)".

More information about the datasets will be updated in the coming weeks. Please stay tuned!

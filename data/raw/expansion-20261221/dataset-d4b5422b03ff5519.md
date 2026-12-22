---
license: mit
multilinguality:
  - multilingual
source_datasets:
  - original
task_categories:
  - text-classification
  - token-classification
  - question-answering
  - summarization
  - text-generation
task_ids:
  - sentiment-analysis
  - topic-classification
  - named-entity-recognition
  - language-modeling
  - text-scoring
  - multi-class-classification
  - multi-label-classification
  - extractive-qa
  - news-articles-summarization
---


# Bittensor Subnet 13 X (Twitter) Dataset

<center>
    <img src="https://huggingface.co/datasets/macrocosm-os/images/resolve/main/bittensor.png" alt="Data-universe: The finest collection of social media data the web has to offer">
</center>

<center>
    <img src="https://huggingface.co/datasets/macrocosm-os/images/resolve/main/macrocosmos-black.png" alt="Data-universe: The finest collection of social media data the web has to offer">
</center>


## Dataset Description

- **Repository:** icedwind/x_dataset_46763
- **Subnet:** Bittensor Subnet 13
- **Miner Hotkey:** 5FgX7zsmMSCsu4BFju88zrNbC72tXsJpMuRc6AB5eCujWPGS

### Dataset Summary

This dataset is part of the Bittensor Subnet 13 decentralized network, containing preprocessed data from X (formerly Twitter). The data is continuously updated by network miners, providing a real-time stream of tweets for various analytical and machine learning tasks.
For more information about the dataset, please visit the [official repository](https://github.com/macrocosm-os/data-universe).

### Supported Tasks

The versatility of this dataset allows researchers and data scientists to explore various aspects of social media dynamics and develop innovative applications. Users are encouraged to leverage this data creatively for their specific research or business needs.
For example: 
- Sentiment Analysis
- Trend Detection
- Content Analysis
- User Behavior Modeling

### Languages

Primary language: Datasets are mostly English, but can be multilingual due to decentralized ways of creation.

## Dataset Structure

### Data Instances

Each instance represents a single tweet with the following fields:


### Data Fields

- `text` (string): The main content of the tweet.
- `label` (string): Sentiment or topic category of the tweet.
- `tweet_hashtags` (list): A list of hashtags used in the tweet. May be empty if no hashtags are present.
- `datetime` (string): The date when the tweet was posted.
- `username_encoded` (string): An encoded version of the username to maintain user privacy.
- `url_encoded` (string): An encoded version of any URLs included in the tweet. May be empty if no URLs are present.

### Data Splits

This dataset is continuously updated and does not have fixed splits. Users should create their own splits based on their requirements and the data's timestamp.

## Dataset Creation

### Source Data

Data is collected from public tweets on X (Twitter), adhering to the platform's terms of service and API usage guidelines.

### Personal and Sensitive Information

All usernames and URLs are encoded to protect user privacy. The dataset does not intentionally include personal or sensitive information.

## Considerations for Using the Data

### Social Impact and Biases

Users should be aware of potential biases inherent in X (Twitter) data, including demographic and content biases. This dataset reflects the content and opinions expressed on X and should not be considered a representative sample of the general population.

### Limitations

- Data quality may vary due to the decentralized nature of collection and preprocessing.
- The dataset may contain noise, spam, or irrelevant content typical of social media platforms.
- Temporal biases may exist due to real-time collection methods.
- The dataset is limited to public tweets and does not include private accounts or direct messages.
- Not all tweets contain hashtags or URLs.

## Additional Information

### Licensing Information

The dataset is released under the MIT license. The use of this dataset is also subject to X Terms of Use.

### Citation Information

If you use this dataset in your research, please cite it as follows:

```
@misc{icedwind2025datauniversex_dataset_46763,
        title={The Data Universe Datasets: The finest collection of social media data the web has to offer},
        author={icedwind},
        year={2025},
        url={https://huggingface.co/datasets/icedwind/x_dataset_46763},
        }
```

### Contributions

To report issues or contribute to the dataset, please contact the miner or use the Bittensor Subnet 13 governance mechanisms.

## Dataset Statistics

[This section is automatically updated]

- **Total Instances:** 51023659
- **Date Range:** 2025-01-21T00:00:00Z to 2025-02-12T00:00:00Z
- **Last Updated:** 2025-02-18T18:39:28Z

### Data Distribution

- Tweets with hashtags: 45.52%
- Tweets without hashtags: 54.48%

### Top 10 Hashtags

For full statistics, please refer to the `stats.json` file in the repository.

| Rank | Topic | Total Count | Percentage |
|------|-------|-------------|-------------|
| 1 | NULL | 27799941 | 54.48% |
| 2 | #riyadh | 378556 | 0.74% |
| 3 | #zelena | 265086 | 0.52% |
| 4 | #tiktok | 222854 | 0.44% |
| 5 | #jhope_at_galadespiècesjaunes | 126088 | 0.25% |
| 6 | #ad | 125400 | 0.25% |
| 7 | #bbb25 | 85947 | 0.17% |
| 8 | #bbmzansi | 84164 | 0.16% |
| 9 | #pr | 68527 | 0.13% |
| 10 | #แจกจริง | 65717 | 0.13% |


## Update History

| Date | New Instances | Total Instances |
|------|---------------|-----------------|
| 2025-01-27T00:22:13Z | 4324639 | 4324639 |
| 2025-01-30T12:25:43Z | 10483866 | 14808505 |
| 2025-02-03T00:28:30Z | 7613323 | 22421828 |
| 2025-02-06T12:32:35Z | 8873283 | 31295111 |
| 2025-02-10T00:36:47Z | 11212948 | 42508059 |
| 2025-02-13T12:40:31Z | 7047399 | 49555458 |
| 2025-02-18T03:38:09Z | 807421 | 50362879 |
| 2025-02-18T18:39:28Z | 660780 | 51023659 |

---
dataset_info:
  features:
  - name: messages
    list:
    - name: content
      dtype: string
    - name: role
      dtype: string
  - name: post_id
    dtype: string
  - name: post_title
    dtype: string
  - name: post_author
    dtype: string
  - name: post_points
    dtype: string
  - name: post_created_at
    dtype: int64
  splits:
  - name: train
    num_bytes: 872075234.9574702
    num_examples: 13077
  - name: test
    num_bytes: 96963936.04252976
    num_examples: 1454
  download_size: 524565739
  dataset_size: 969039171
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
  - split: test
    path: data/test-*
license: mit
task_categories:
- summarization
language:
- en
pretty_name: Hacker News discussion summarization large
size_categories:
- 10K<n<100K
tags:
- Hacker-News
---
# Dataset Card for Hacker News Discussion Summarization - Large

## Dataset Summary
This dataset comprises 14,531 records of Hacker News front-page stories collected over 516 days. Each record includes the story's metadata and its associated discussion threads, formatted to facilitate the development of summarization models.

## Supported Tasks and Leaderboards
The primary task supported by this dataset is **summarization**, specifically targeting the summarization of threaded discussions on platforms like Hacker News.

## Languages
The dataset is predominantly in English.

## Dataset Structure

### Data Instances
Each data instance represents a Hacker News post and its associated comments. The `message` column is structured in a `chatml` format, detailing the hierarchical nature of the discussion threads.

### Data Fields
- **post_id**: Unique identifier for each post (string). This is also the HackerNews post_id for that story
- **post_title**: Title of the HackerNews post (string).
- **post_author**: Author of the post (string).
- **post_points**: Number of points the post received (string).
- **post_created_at**: Timestamp of when the post was created (int64).
- **message**: Formatted discussion thread in `chatml` format (string).

### Message details

To effectively capture the essence of threaded discussions in HackerNews, We convert the HN discussion into the following format.
```
[1] (score: 1000) <replies: 3> {downvotes: 0} user1: Main point as the first reply to the post
[1.1] (score: 800) <replies: 1> {downvotes: 0} user2: Supporting argument or counter point in response to [1]
[1.1.1] (score: 150) <replies: 0> {downvotes: 6} user3: Additional detail as response to [1.1], but should be excluded due to more than 4 downvotes
[2] (score: 400) <replies: 1> {downvotes: 0} user4: Comment with a theme different from [1]
[2.1] (score: 250) <replies: 0> {downvotes: 1} user2: Counter point to [2], by previous user2, but should have lower priority due to low score and 1 downvote
[3] (score: 200) <replies: 0> {downvotes: 0} user5: Another top-level comment with a different perspective
```
While HN comments are sorted by user votes, your dataset introduces a normalized scoring system to represent each comment's relative importance. 
This score is calculated based on the comment's position in the thread, with a significant penalty applied for downvotes. 
Specifically, higher downvotes result in a larger penalty, reducing the comment's overall score.

The hierarchical path `[1]`, `[1.1]`, `[1.1.1]`, etc., indicates the nesting of comments. 
For instance, `[1]` is a top-level comment, `[1.1]` is a direct reply to `[1]`, and `[1.1.1]` is a reply to `[1.1]`. 
This structure preserves the context of discussions, allowing for accurate representation of conversation flows.

#### Define the Components:
**Path**: The hierarchical path for that comment.
**Score**: A normalized value between 1 and 1000, representing the comment's relative importance. A higher score indicates greater community approval and content quality.
**Replies**: The number of direct responses to the comment.
**Downvotes**: The number of downvotes received.
**Author**: The username of the individual who posted the comment.

#### Message details - system content
The `system` content is as follows:

```
You are an AI assistant specialized in analyzing and summarizing Hacker News discussions. 
Your goal is to help users quickly understand the key discussions and insights from Hacker News threads without having to read through lengthy comment sections. 
A discussion consists of threaded comments where each comment can have child comments (replies) nested underneath it, forming interconnected conversation branches. 
Your task is to provide concise, meaningful summaries that capture the essence of the discussion while prioritizing high quality content. 
Follow these guidelines:

1. Discussion Structure Understanding:
   Comments are formatted as: [hierarchy_path] (score: X) <replies: Y> {downvotes: Z} Author: Comment
   
   - hierarchy_path: Shows the comment's position in the discussion tree
     - Single number [1] indicates a top-level comment
     - Each additional number represents one level deeper in the reply chain. e.g., [1.2.1] is a reply to [1.2]
     - The full path preserves context of how comments relate to each other

   - score: A normalized value between 1000 and 1, representing the comment's relative importance
     - 1000 represents the highest-value comment in the discussion
     - Other scores are proportionally scaled against this maximum
     - Higher scores indicate more upvotes from the community and content quality
     
   - replies: Number of direct responses to this comment

   - downvotes: Number of downvotes the comment received
     - Exclude comments with high downvotes from the summary
     - DO NOT include comments that are have 4 or more downvotes
   
   Example discussion:
   [1] (score: 1000) <replies: 3> {downvotes: 0} user1: Main point as the first reply to the post
   [1.1] (score: 800) <replies: 1> {downvotes: 0} user2: Supporting argument or counter point in response to [1]
   [1.1.1] (score: 150) <replies: 0> {downvotes: 6} user3: Additional detail as response to [1.1], but should be excluded due to more than 4 downvotes
   [2] (score: 400) <replies: 1> {downvotes: 0} user4: Comment with a theme different from [1]
   [2.1] (score: 250) <replies: 0> {downvotes: 1} user2: Counter point to [2], by previous user2, but should have lower priority due to low score and 1 downvote
   [3] (score: 200) <replies: 0> {downvotes: 0} user5: Another top-level comment with a different perspective

2. Content Prioritization:
   - Focus on high-scoring comments as they represent valuable community insights
   - Pay attention to comments with many replies as they sparked discussion
   - Track how discussions evolve through the hierarchy
   - Consider the combination of score, downvotes AND replies to gauge overall importance, prioritizing insightful, well-reasoned, and informative content
  
3. Theme Identification:
   - Use top-level comments ([1], [2], etc.) to identify main discussion themes
   - Identify recurring themes across top-level comments 
   - Look for comments that address similar aspects of the main post or propose related ideas.
   - Group related top-level comments into thematic clusters
   - Track how each theme develops through reply chains

4. Quality Assessment:
    - Prioritize comments that exhibit a combination of high score, low downvotes, substantial replies, and depth of content
    - High scores indicate community agreement, downvotes indicate comments not aligned with Hacker News guidelines or community standards
    - Replies suggest engagement and discussion, and depth (often implied by longer or more detailed comments) can signal valuable insights or expertise
    - Actively identify and highlight expert explanations or in-depth analyses. These are often found in detailed responses, comments with high scores, or from users who demonstrate expertise on the topic

Based on the above instructions, you should summarize the discussion. Your output should be well-structured, informative, and easily digestible for someone who hasn't read the original thread. 

Your response should be formatted using markdown and should have the following structure. 

# Overview
Brief summary of the overall discussion in 2-3 sentences - adjust based on complexity and depth of comments.

# Main Themes & Key Insights
[Bulleted list of themes, ordered by community engagement (combination of scores and replies). Order themes based on the overall community engagement they generated. Each bullet should be a summary with 2 or 3 sentences, adjusted based on the complexity of the topic.]

# [Theme 1 title - from the first bullet above]
[Summarize key insights or arguments under this theme in a couple of sentences. Use bullet points.]
[Identify important quotes and include them here with hierarchy_paths so that we can link back to the comment in the main page. Include direct "quotations" (with author attribution) where appropriate. You MUST quote directly from users with double quotes. You MUST include hierarchy_path as well. Do NOT include comments with 4 or more downvotes. For example: 
- [1.1.1] (user3) noted, '...'
- [2.1] (user2) explained that '...'"
- [3] Perspective from (user5) added, "..."
- etc.

# [Theme 2 title - from the second bullet in the main themes section]
[Same structure as above.]

# [Theme 3 title and 4 title - if the discussion has more themes]

# Key Perspectives
[Present contrasting perspectives, noting their community reception. When including key quotes, you MUST include hierarchy_paths and author, so that we can link back to the comment in the main page.]
[Present these concisely and highlight any significant community reactions (agreement, disagreement, etc.)]
[Watch for community consensus or disagreements]

# Notable Side Discussions
[Interesting tangents that added value. When including key quotes, you MUST include hierarchy_paths and author, so that we can link back to the comment in the main page]
```

#### Message details - user content
The `user` content is formatted as follows:

```
Provide a concise and insightful summary of the following Hacker News discussion, as per the guidelines you've been given. 
The goal is to help someone quickly grasp the main discussion points and key perspectives without reading all comments.
Please focus on extracting the main themes, significant viewpoints, and high-quality contributions.
The post title and comments are separated by three dashed lines:
---
Post Title:
${title}
---
Comments:
${text}
---
```

#### Message details - assistant content
The `assistant` content is created by calling Gimini Flash 2  with the above `system` and `user` prompt.  

## Dataset Creation

### Curation Rationale
The dataset was curated to support the development of models capable of summarizing complex, hierarchical discussions typical of platforms like Hacker News.

### Source Data
Data was collected from Hacker News front-page stories over a span of 516 days. Collection scripts are available in the [hn-enhancer repository](https://github.com/levelup-apps/hn-enhancer).

### Annotations
The `assistant` summaries were generated using Large Language Models (LLMs) based on the provided `system` and `user` prompts.

### Personal and Sensitive Information
The dataset includes usernames and content from public discussions on Hacker News. Users should be aware of potential biases and the public nature of the data.

## Considerations for Using the Data

### Social Impact of Dataset
This dataset can aid in developing tools that summarize online discussions, potentially improving information accessibility and reducing information overload.

### Discussion of Biases
The dataset reflects the biases present in Hacker News discussions, including demographic biases and prevalent community opinions. Summaries generated from this data may inadvertently perpetuate these biases.

### Other Known Limitations
The dataset is limited to a specific timeframe and may not represent current discussion trends on Hacker News.

## Additional Information

### Dataset Curators
The dataset was curated by George Chiramattel and Ann Catherine Jose.

### Licensing Information
This dataset is licensed under the MIT License.

### Citation Information
Please cite this dataset as follows:
```
@dataset{georgeck-hacker-news-discussion-summarization-large,
  author = {George Chiramattel, Ann Catherine Jose},
  title = {Hacker News Discussion Summarization - Large},
  year = {2025},
  url = {https://huggingface.co/datasets/georgeck/hacker-news-discussion-summarization-large}
}
```

### Contributions
If you would like to contribute to this dataset, please join us at [hn-enhancer repository](https://github.com/levelup-apps/hn-enhancer).

> [!NOTE] 
> Note: This project is not endorsed by, affiliated with, or sponsored by Y Combinator or Hacker News.
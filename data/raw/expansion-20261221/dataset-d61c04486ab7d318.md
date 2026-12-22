---
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
license: cc0-1.0
task_categories:
- image-to-text
- text-retrieval
- text-classification
- feature-extraction
language:
- en
tags:
- american-history
- american-revolution
- newspapers
- national-digital-newspaper-program
- loc
- genealogy
- america-250
- revolution-crossroads
- lam
- glam
pretty_name: Chronicling America - Historic American Newspapers 1770–1810
size_categories:
- 100K<n<1M
dataset_info:
  features:
  - name: Web_URL
    dtype: large_string
  - name: newspaper_title
    dtype: large_string
  - name: place_of_publication
    dtype: large_string
  - name: lccn
    dtype: large_string
  - name: issue_date
    dtype: timestamp[ns]
  - name: edition_order
    dtype: int64
  - name: Page
    dtype: int64
  - name: thumbnail_url
    dtype: large_string
  - name: jpeg2000_url
    dtype: large_string
  - name: pdf_url
    dtype: large_string
  - name: source_record_creation_date
    dtype: timestamp[ns]
  - name: ca_ocr_url
    dtype: large_string
  - name: ca_ocr_text
    dtype: large_string
  - name: RevX_OCR_text
    dtype: large_string
  splits:
  - name: train
    num_bytes: 2869841054
    num_examples: 77793
  download_size: 1858603419
  dataset_size: 2869841054
---
# Dataset Card for Chronicling America: Historic American Newspapers 1770–1810

## Table of Contents
- [Table of Contents](#table-of-contents)
- [Dataset Summary](#dataset-summary)
- [Dataset Description](#dataset-description)
  - [Dataset Details](#dataset-details)
  - [Dataset Sources](#dataset-sources)
  - [Curation Rationale](#curation-rationale)
- [Dataset Creation](#dataset-creation)
- [Data Collection and Processing](#data-collection-and-processing)
  - [Processing Steps](#processing-steps)
  - [Supporting Files Available](#supporting-files-available)
  - [Accessing a Specific Data Version](#accessing-a-specific-data-version)
  - [AI OCR Enrichment](#ai-ocr-enrichment)
  - [Quality Considerations](#quality-considerations)
- [Dataset Structure](#dataset-structure)
- [Data Fields](#data-fields)
  - [Core Identifiers](#core-identifiers)
  - [Publication Metadata](#publication-metadata)
  - [Page-Level Metadata](#page-level-metadata)
  - [Media Fields](#media-fields)
  - [Extracted Text (OCR)](#extracted-text-ocr)
- [Source Data](#source-data)
  - [Collection](#collection)
  - [Program](#program)
  - [Historical Background](#historical-background)
  - [Original Format](#original-format)
  - [Source Data Producers](#source-data-producers)
  - [Rights](#rights)
- [Personal and Sensitive Information](#personal-and-sensitive-information)
- [Considerations for Using the Data](#considerations-for-using-the-data)
  - [Risks and Limitations](#risks-and-limitations)
  - [Recommendations](#recommendations)
- [Additional Information](#additional-information)
  - [Citation Information](#citation-information)
  - [Glossary](#glossary)
  - [Dataset Card Contact](#dataset-card-contact)

## Dataset Summary
A dataset drawn from the Library of Congress Chronicling America digital collection, part of the National Digital Newspaper Program (NDNP). This dataset includes page-level records with images, original Chronicling America OCR, AI-generated OCR, and publication metadata for newspapers published between 1770 and 1810. It provides a foundation for research, machine learning, and public history projects in honor of the 250th anniversary of the United States.

## Dataset Description
For the initiative *Revolution Crossroads*, the Smithsonian Institution prepared this dataset using data, metadata, and digital objects publicly available from the Chronicling America digital collection.

The dataset consists of text and images from newspapers published in the United States between 1770 and 1810. It was created by the Library of Congress as part of the National Digital Newspaper Program (NDNP), a partnership between the Library and the National Endowment for the Humanities (NEH).

The dataset includes:
- 77,793 page-level records representing U.S. newspapers published between 1770 and 1810  
- Metadata fields exported from the Chronicling America API and converted to Parquet format for analysis  
- Links to digital surrogates (page images, thumbnails, PDFs, and OCR XML files) with persistent identifiers  
- Extracted text (OCR) for all records  

This dataset was prepared to support research and experimentation at the intersection of cultural heritage and artificial intelligence. It provides a structured corpus for examining Revolutionary-era newspapers, testing OCR performance on historical typography, and developing tools for large-scale text analysis, visualization, and discovery.

### Dataset Details

- **Prepared by**: Smithsonian Institution, Office of Digital & Innovation staff  
- **Shared by**: Revolution Crossroads  
- **Language(s)**: English  
- **License**: Public domain
- **Data Pull Date:** 2026-05-18

### Dataset Sources

- **Repository**: Chronicling America, Library of Congress  
- **Program**: National Digital Newspaper Program (NDNP), a partnership between the Library of Congress and the National Endowment for the Humanities  

### Curation Rationale

This dataset was prepared as part of the Revolution Crossroads project in recognition of the 250th anniversary of the United States. It makes a large-scale collection of Revolutionary-era newspapers available in a structured format to enable a wide range of applications, including:

- Studying the circulation of news and ideas in the early United States  
- Exploring themes, language, and public opinion during the Revolutionary era and early republic  
- Evaluating OCR quality on historical typefaces and 18th-century print conventions (e.g., “long s” characters)  
- Developing retrieval and discovery tools for large-scale historical text corpora  
- Supporting genealogy, public history, and educational projects that use newspapers as sources  

## Dataset Creation
This dataset was assembled for Hugging Face by the Smithsonian Institution’s Office of Digital & Innovation staff as part of the Revolution Crossroads project. Data was accessed from the Chronicling America “data” backend (https://chroniclingamerica.loc.gov/data/) to avoid API rate limits and reduce load on Library of Congress servers.

Batch information containing issue lists was retrieved, filtered to the target date range (1770–1810), and issue metadata was downloaded in MODSXML format along with OCR text in ALTOXML format. These sources were then combined and flattened so that each record corresponds to a single page of a newspaper issue, and stored in Parquet format for efficient analysis and hosting on Hugging Face.

## Data Collection and Processing

### Processing Steps
- Accessed Chronicling America “data” backend (https://chroniclingamerica.loc.gov/data/) to retrieve batch information and issue lists  
- Filtered issues to the target date range of 1770–1810, inclusive. Earlier versions of the dataset excluded issues published during 1810; this refresh incorporates the full year.
- Downloaded issue metadata in MODSXML (bibliographic metadata) format and OCR text in ALTOXML (OCR text + structural information) format
- Additional newspaper title metadata (newspaper_title and place_of_publication) was pulled from the Library of Congress API, based on the lccn list from the filtered issues.
- Combined metadata and text into a single dataset keyed to issue/page identifiers
- Flattened into one record per newspaper page
- Stored in Parquet format for efficient analysis and hosting on Hugging Face

### Supporting Files Available

XML-formatted data from data backend are available in the Files tab:
- "mods_xml_records" -  contains the MODS XML source files for the records from the dataset, stored in directories for each of newspaper lccns (title series numbers). The file naming convention is "[lccn]_[date]_[edition_order].xml". 
- "ocr_alto_xml" -  contains the Alto XML source files for the records from the dataset, stored in directories for each of newspaper lccns (title series numbers). The file naming convention is "[date]_[edition_order].xml".

PDF versions of each page image are available in the Files tab:
- "media" contains the pdf source files for the records from the dataset, stored in directories for each of newspaper lccns (title series numbers). The file naming convention is "[issue_date]_[edition_order]_[page].pdf".
-- please note, the jpeg2000 files, available via the links in the dataset, are of a higher resolution than the pdfs.

### AI OCR Enrichment

This dataset has been enriched with AI-generated OCR produced using **DataLab's Chandra OCR 2**, a Vision Language Model (VLM) for document understanding.

Complete Chandra OCR 2 processing outputs are stored in the **Revolution Crossroads VLM OCR** Hugging Face bucket. The bucket includes a README describing the processing pipeline, output formats, and directory structure.

- **Complete VLM OCR Bucket:** [RevolutionCrossroads_VLM_OCR](https://huggingface.co/buckets/RevolutionCrossroads/RevolutionCrossroads_VLM_OCR)
- **Chronicling America:** [chronicling_america](https://huggingface.co/buckets/RevolutionCrossroads/RevolutionCrossroads_VLM_OCR/tree/chronicling_america)

One additional field has been added:

- **RevX_OCR_text** contains plain text extracted from the page using Chandra OCR 2. This field supplements the original Chronicling America OCR (`ca_ocr_text`) and is provided to support downstream analysis and comparison of OCR methods.

These outputs represent the direct results of automated AI processing. They have **not** been manually validated or corrected and should be treated as machine-generated data.

Not every record in this dataset currently includes Chandra OCR 2 outputs. Initial processing was completed in **March 2026**. Since then, the source collections have been refreshed with additional materials. A second round of Chandra OCR 2 processing is currently underway, and additional processing outputs will be incorporated into future dataset releases.

### Accessing a Specific Data Version

This dataset may be updated over time as source data is revised,
normalized, or restructured. If you are using the data for a project, we
recommend accessing a specific tagged version so your workflow remains
stable and reproducible.

You can access a tagged version using the `revision` parameter in
`load_dataset`:

``` python
from datasets import load_dataset
import polars as pl

dataset_name = "RevolutionCrossroads/loc_chronicling_america_1770-1810"
commit_tag = "Source_2026-05-18"

ds = load_dataset(
    dataset_name,
    revision=commit_tag,
    split="train"
)

# Convert to pandas
pandas_df = ds.data.table.to_pandas()

# Convert to Polars
polars_df = pl.from_arrow(ds.data.table)
```

This example loads the specified tagged dataset version and converts it
to either a pandas or Polars dataframe for analysis.

#### Available Data Versions

- [`Source_2025-08-01`](https://huggingface.co/datasets/RevolutionCrossroads/loc_chronicling_america_1770-1810/tree/Source_2025-08-01) – Initial source data.
- [`Source_2026-05-18`](https://huggingface.co/datasets/RevolutionCrossroads/loc_chronicling_america_1770-1810/tree/Source_2026-05-18) – Updated source data, including the full year 1810, newly contributed issues, and revised metadata.
- [`new_OCR_v1`](https://huggingface.co/datasets/RevolutionCrossroads/loc_chronicling_america_1770-1810/tree/new_OCR_v1) – Adds AI-generated Chandra OCR 2 (`RevX_OCR_text`) while preserving the page-level dataset structure.

Using a tagged version is recommended for research, publication, or project workflows where consistency over time is important.

### Quality Considerations
- OCR accuracy varies depending on print quality, typography, and page condition
- Historical typesetting, e.g., “long s” characters resembling “f”, or "ligatured ct" resembling a "d" or an "f", may result in misread text
- Metadata reflects the Catalog at the time of export and is updated by the Library of Congress on an ongoing basis
 

## Dataset Structure
Each record in the dataset corresponds to a single newspaper page. Issue-level metadata (title, place, date, edition) is repeated across all pages of that issue.

## Data Fields

### Core Identifiers

- **Web_URL** *(large_string)*  
URL to the newspaper issue or page in Chronicling America.  
*Example:* `[https://www.loc.gov/item/sn82016139/1776-07-15/ed-1/](https://www.loc.gov/item/sn82016139/1776-07-15/ed-1/)`

- **lccn** *(large_string)*  
Library of Congress Control Number for the newspaper title.  
*Example:* `sn83045110`

- **newspaper_title** *(large_string)*  
Title of the newspaper.  
*Example:* `The Pennsylvania Packet, and Daily Advertiser`

### Publication Metadata

- **place_of_publication** *(large_string)*  
City and state of publication.  
*Example:* `Philadelphia, Pennsylvania`

- **issue_date** *(timestamp[ns])*  
Date the issue was published.  
*Example:* `1777-05-14`

- **edition_order** *(int64)*  
Edition number/order within the day. The default is 1. Higher numbers indicate additional versions of the same issue published or digitized on that date. These may result from different scans of the same microfilm, rescans from original print, or intentional duplicates to improve OCR quality.  
*Example:* `1`

### Page-Level Metadata

- **Page** *(int64)*  
Page number within the issue.  
*Example:* `1`

### Media Fields

- **thumbnail_url** *(large_string)*  
URL to a thumbnail image of the page.  
*Example:*  
`https://tile.loc.gov/image-services/iiif/service:sgp:sgpbatches:misctop:batch_dlc_misctopsn82016139_ver01:data:sn82016139:print:1776071501:0004/full/pct:6.25/0/default.jpg#h=318&w=202`

- **jpeg2000_url** *(large_string)*  
URL to the high-resolution JPEG2000 page image. This is the highest-resolution image link included in the dataset and is recommended for users working with page images.  
*Example:*  
`https://tile.loc.gov/storage-services/service/ndnp/deu/batch_deu_kedavra_ver01/data/sn82014385/00271740232/1809070801/0074.jp2`

- **pdf_url** *(large_string)*  
URL to the PDF of the page.  
*Example:*  
  `https://tile.loc.gov/storage-services/service/ndnp/deu/batch_deu_kedavra_ver01/data/sn82014385/00271740232/1809071201/0079.pdf`  

- **ca_ocr_url** *(string)*  
URL to the ALTO XML OCR file for the page, as provided by the contributing institution through Chronicling America.   
*Example:*  
`https://tile.loc.gov/storage-services/service/ndnp/deu/batch_deu_kedavra_ver01/data/sn82014385/00271740232/1809071201/0079.xml`

### Extracted Text (OCR)

- **ca_ocr_text** *(string)*  
Original OCR text extracted from the page image by the contributing institution through Chronicling America. Present for all records. 
*Example excerpt:*  
`"In CONGRESS, July 4, 1776. A DECLARATION by the Representatives of the UNITED STATES OF AMERICA..."`

- **RevX_OCR_text** *(large_string)*  
Plain text extracted from the page image using DataLab's Chandra OCR 2 Vision Language Model (VLM). This field contains machine-generated OCR intended to supplement the original Chronicling America OCR. May be null if the page has not yet been processed.  
*Example excerpt:*  
`"THE DELAWARE GAZETTE. VOL. I. WILMINGTON..."`

### Record Creation

- **source_record_creation_date** *(timestamp[ns])*  
Date the source record was created by the contributing institution. This is also a close proxy for when the original OCR file was created and made available through Chronicling America.  
*Example:*  
`2017-05-24T12:39:57`

## Source Data

### Collection
The dataset is drawn from the *[Chronicling America Historic American Newspapers](https://chroniclingamerica.loc.gov/)* digital collection from the Library of Congress, which contains images, full text (OCR), and metadata for over 23 million digitized public domain newspaper pages originally published in the United States from the 1700s through 1963. Chronicling America is a product of the [National Digital Newspaper Program](https://www.loc.gov/ndnp/) (NDNP), a partnership between the National Endowment for the Humanities (NEH) and the Library of Congress.

### Program
The [Chronicling America Historic American Newspapers collection](https://www.loc.gov/collections/chronicling-america/about-this-collection/) provides access to select digitized newspaper pages produced by the National Digital Newspaper Program (NDNP), a partnership between the National Endowment for the Humanities (NEH) and the Library of Congress. As part of the program, cultural heritage institutions apply for and receive awards from an [NEH award program](https://www.neh.gov/grants/preservation/national-digital-newspaper-program) to select and digitize newspaper pages representing the history, geographic coverage, and events of note for their state or territory. Visit the Library of Congress' [NDNP website](https://www.loc.gov/ndnp/) for more information on program guidelines. As part of its role in the NDNP, the Library of Congress also contributes digitized newspaper pages from its own collections to Chronicling America.

### Historical Background
Newspapers are frequently cited as being the “first draft" of U.S. history, capturing the day-to-day life of a community better than any other published record. With the goal of preserving this important format, from 1982 through 2011, the Library of Congress and the National Endowment for the Humanities collaborated to fund and manage the [United States Newspaper Program](https://guides.loc.gov/directory-of-us-newspapers/us-newspaper-program) (USNP), a highly successful effort to locate, catalog, and preserve newspapers published throughout the United States. USNP projects were established and funded in each state and territory to survey every possible repository in an attempt to locate extant issues of every newspaper, inventory and catalog those titles in a national database, and preserve endangered files on microfilm following national and international preservation standards.

In 2003, the NEH and the Library embarked on another partnership, the National Digital Newspaper Program (NDNP). The NDNP is a long-term effort that builds on the legacy of the USNP by increasing access through digitization to the valuable information generated by the USNP. The NDNP provides an opportunity for institutions to select and contribute digitized newspaper content to a freely accessible, national newspaper resource, Chronicling America.

### Original Format
The newspapers in Chronicling America were originally published in newsprint, however participants in NDNP primarily scan from 35mm negative microfilm on which the newsprint was captured. Microfilm standards vary, but many historical newspapers in this dataset were microfilmed under the auspices of the United States Newspaper Program (USNP), 1982–2011. While the technical approach for NDNP digitization is primarily based on images scanned from negative microfilm, some amounts of NDNP batches may consist of images scanned from the original newsprint, positive microfilm, microfiche, or preservation facsimile copies, provided that technical specifications are followed. The original format type is specified in the metadata.

### Source Data Producers
The source data (historical newspapers) was produced by people affiliated with the newspapers (reporters, editors, contributors, etc).

### Rights
The Library of Congress believes that the newspapers in Chronicling America are in the public domain or have no known copyright restrictions. Newspapers published in the United States more than 95 years ago are in the public domain in their entirety. Responsibility for making an independent legal assessment of an item and securing any necessary permissions ultimately rests with persons desiring to use the item.

For more information on Library of Congress policies and disclaimers regarding rights and reproductions, see <https://www.loc.gov/legal/>

## Personal and Sensitive Information
No known personal or sensitive information is included beyond what appeared in publicly circulated newspapers of the time. Users should be aware that newspapers may contain outdated or offensive terminology reflecting the period in which they were created.

## Considerations for Using the Data

### Risks and Limitations
The dataset contains historical materials with language that does not always match the language preferred by members of the communities depicted. It may include negative stereotypes or words that offend. These materials reflect the views of their creators, not the Library of Congress or the United States government. Historical materials may also contain factual errors and should be understood in the context of their particular time and place.

Machine-readable text in the dataset was created using Optical Character Recognition (OCR). OCR is an automated process that converts the visual image of text into machine-readable characters, allowing computer software to search for words, phrases, numbers, or other elements. While OCR is a powerful tool, errors in the process are unavoidable and are present throughout the data, particularly when source images are degraded or typography is unusual.

For content published before 1810, historical typesetting, e.g., “long s” characters resembling “f”, or "ligatured ct" resembling a "d" or an "f", may result in misread text."

Metadata and digitized content are updated by the Library of Congress on an ongoing basis.


### Recommendations
Researchers should validate extracted information against images when accuracy is critical, and be cautious about treating OCR text as complete or authoritative. Users should also distinguish between the original Chronicling America OCR (`ca_ocr_text`) and the AI-generated Chandra OCR 2 outputs (`RevX_OCR_text`) when conducting analyses. Consultation of the Chronicling America collection is recommended for the most up-to-date records.

## Additional Information

### Citation Information

**BibTeX**

`@dataset{RevolutionCrossroads_LOC_2025,
  author = {Revolution Crossroads Project Team},
  title = {Chronicling America: Historic American Newspapers 1770–1810},
  year = {2025},
  publisher = {Hugging Face},
  url = {https://huggingface.co/datasets/RevolutionCrossroads/loc_chronicling_america_1770-1810},
  doi = {10.57967/hf/6526}
}`

**APA**

Revolution Crossroads Project Team. (2025). *Chronicling America: Historic American Newspapers 1770–1810* [Data set]. Hugging Face. https://doi.org/10.57967/hf/6526

### Glossary
- **LCCN**: Library of Congress Control Number, a unique identifier for newspaper titles  
- **OCR (Optical Character Recognition)**: Machine-generated text created from scanned page images. Present for all records in this dataset  
- **NDNP (National Digital Newspaper Program)**: A partnership between LOC and NEH to digitize historic newspapers  
- **USNP (U.S. Newspaper Program)**: A precursor to NDNP, conducted 1982–2011 to inventory microfilmed newspapers nationwide  
- **MODSXML**: Metadata Object Description Schema, a Library of Congress XML format for bibliographic metadata (used for issue-level information in this dataset)  
- **ALTOXML**: An XML schema for storing OCR text and layout information (used for page-level OCR in this dataset)  
- **Issue**: A single publication of a newspaper on a given date, often containing multiple pages. In this dataset, issue-level metadata (title, place, date, edition) is repeated for each page of that issue.  

### Dataset Card Contact
revolutioncrossroads@si.edu
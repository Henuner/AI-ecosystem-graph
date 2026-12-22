---
license: other
task_categories:
- text-to-image
- image-classification
tags:
- pexel
size_categories:
- 100K<n<1M
---

# Images:
There are approximately 130K images, borrowed from pexels.com.
Thanks to those folks for curating a wonderful resource.

There are millions more images on pexels. These particular ones were selected by 
the list of urls at https://github.com/janpf/self-supervised-multi-task-aesthetic-pretraining/blob/main/dataset/urls.txt .
The filenames are based on the md5 hash of each image.

## Download From here or from pexels.com: You choose

For those people who like downloading zip files manually from a single place: you can grab as many or as few
as you like from here

### Download from here:

    First install the "huggingface-cli" tool (via pip)
    Then you can use:
      huggingface-cli download --repo-type dataset opendiffusionai/pexels-photos-janpf \
       --local-dir . --include '*.zip'
    Finally, unzip all the files. On linux you can use a loop, with
      for f in *.zip ; do unzip $f ; done

### Download from pexels directly

You can download them from pexels.com directly, using the "img2dataset" tool.

    ### How to download from pexels.com :
    Download the files [metadata.parquet] and [autodownload.sh]
    Also install the img2dataset pip program if you do not already have it.
    Then, edit the autodownload.sh script to set things like format, 
    resize values, and destination directory.
    You can also choose which captioning set to use right there.
    Finally, run the script, and go have a coffee!

## Image file locations here on huggingface

The actual images are organized in subdirectories "00" - "ff", split into 64 zip archives.
So, archive 0_0-3.zip covers directories 00,01,02, and 03, 
etc.

## Captions for the images

We have precalculated captions from WD14(booru style), InternLM, and LLava-38b VLMs.
If you are using the autodownloader, edit the script to pick which one to use.

If you are downloading frmo here by hand, you then have a choice of caption files:

    txt-ilm7qant.zip
    txt-wd14.zip
    txt-llava38bi4.zip

Pick ONE of them, to have pre-generated captions for the images.

General comparison of them:

The "WD14"vit2 LLM is very convenient and fast.... but lacks accuracy. There are a number of images tagged "1girl" that
do not in any way shape or form have a girl in them. (See the "Subsets" section for a fix for that)

ilm7quant uses the InternLM 7b (quantized) VLM.
See https://github.com/ppbrown/vlm-utils/blob/main/ilm-7b-q_batch.py
for the actual script used to generate the captions.
It uses natural language, but in somewhat concise, "objective" terms

Then, there is the big boy: LLava 38b
It is probably the most "complete", and also accurate, captioning

## Image format
Note that the image sizes are not standardized; they are raw downloads from pexels. 
Some are 3000 pixels to a side. Some are 4000. Some are 6000 !

Also they are a mix of .jpg, and .png

If you want to standardize the format, and/or standardize the resolution, you can use the img2dataset
tool mentioned above, to do it in one automated run.

# Acknowlegements
Thank you to the good folks of Pexels.com who have put together a great free resource.
It's still the best place to go if you want a nice human-friendly interface to browse and possibly download

# Selecting and deselecting images

There are two main ways to do this. One way to do it is by using the "metadata" info.

The other way, is to extract your choice of caption sets (mentioneda bove) into .txt files, and do searches that way.


## Filtering using .txt files

If you want to find all images with a particular thing tagged, for example, "dog",
then in Linux, you can do something like

    find ?? -name '*.txt' | xargs grep -l dog >/tmp/list-dog.txt

Contrariwise, if you want a list of images WITHOUT dogs, use

    find ?? -name '*.txt' | xargs grep -vl dog >/tmp/list-nodog.txt

Finally, to get rid of all images with dogs you can then use

    for f in `sed s/.txt// /tmp/list-dog.txt` ; do rm ${f}.* ; done

Or, to get rid of all images NOT in your list, you can use this longer form:

    for f in $(find ?? -name '*.jpg' -o -name '*.png') ; do
      grep -ql $f list-dog.txt || rm $f
    done

Please note: If you are using the last one, It is crucially important to use the same syntax for "find" as was used to create it.
If the filenames in your list.txt file start with "./" then use "find ."
If on the other hand they just start with the directory name (ie:  "ab/ab324g3a8ed1.jpg") then you must use "find ??"



## Metadata and metadata queries

A metadata file is provided in parquet format:  "[metadata.parquet](metadata.parquet)"
The metadata includes upstream URL, and caption info, in the three formats we provide (WD, InternLM and LLAVA)

At this point, you will have to write some code to do queries, but some sample working code
is provided for you. See "[makequery.py](makequery.py)"


# Dataset Subsets
For those people who might be interested in that sort of thing, i've started to put together a few lists of targetted
subsets of the images hosted here.
Note that these lists only work if you download from here, not pexels, since the filenames here have been
changed to match their md5 checksum.

    list-cleaned.txt     - Removed black-and-white images, and also some images that were too
                           "artsy" or overly photoshopped, to be good for model training.
                           (around 100k images)
    
    list-woman-18000.txt - Starting from the LLAVA side, targetting "woman",
                      then hand-removing children, and random non-sequiturs.
                    (around 18,000+ images)
                      
    list-pww-1000.txt   - trimmed down from the above list. Around 1000 images 

See the instructions higher up, on "Filtering using .txt files" for how to use them.

# "Sharp" images

If you are most interested in sharp focused, "clean" image, you will probably prefer this sub dataset:

[opendiffusionai/pexels-janpf-sharp](https://huggingface.co/datasets/opendiffusionai/pexels-janpf-sharp)
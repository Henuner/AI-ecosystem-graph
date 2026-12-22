---
license: mit

configs:
  - config_name: default1
    data_files:
      - split: md5
        path: "wai_character_md5_v160.csv"
  - config_name: default2
    data_files:
      - split: base64_gzipped_webp
        path: "wai_character_thumbs_v160.json"
  - config_name: default3
    data_files:
      - split: name
        path: "wai_characters_v160.json"
size_categories:
  - n<6K
---

https://github.com/mirabarukaso/character_select_stand_alone_app
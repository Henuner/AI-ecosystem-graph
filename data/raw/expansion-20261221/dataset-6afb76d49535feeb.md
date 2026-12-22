---
license: mit
language:
- zh
- en
task_categories:
- text-to-image
pretty_name: GPT-Generated Image Collection
configs:
- config_name: default
  data_files:
  - split: train
    path: [metadata/batch-0001.jsonl, metadata/batch-0002.jsonl, metadata/batch-0003.jsonl, metadata/batch-0004.jsonl, metadata/batch-0005.jsonl, metadata/batch-0006.jsonl, metadata/batch-0007.jsonl, metadata/batch-0008.jsonl, metadata/batch-0009.jsonl, metadata/batch-0010.jsonl, metadata/batch-0011.jsonl, metadata/batch-0012.jsonl, metadata/batch-0013.jsonl, metadata/batch-0014.jsonl, metadata/batch-0015.jsonl, metadata/batch-0016.jsonl, metadata/batch-0017.jsonl, metadata/batch-0018.jsonl, metadata/batch-0019.jsonl, metadata/batch-0020.jsonl, metadata/batch-0021.jsonl, metadata/batch-0022.jsonl, metadata/batch-0023.jsonl, metadata/batch-0024.jsonl, metadata/batch-0025.jsonl, metadata/batch-0026.jsonl, metadata/batch-0027.jsonl, metadata/batch-0028.jsonl, metadata/batch-0029.jsonl, metadata/batch-0030.jsonl, metadata/batch-0031.jsonl, metadata/batch-0032.jsonl, metadata/batch-0033.jsonl, metadata/batch-0034.jsonl, metadata/batch-0035.jsonl, metadata/batch-0036.jsonl, metadata/batch-0037.jsonl, metadata/batch-0038.jsonl, metadata/batch-0039.jsonl, metadata/batch-0040.jsonl, metadata/batch-0041.jsonl, metadata/batch-0042.jsonl, metadata/batch-0043.jsonl, metadata/batch-0044.jsonl, metadata/batch-0045.jsonl, metadata/batch-0046.jsonl, metadata/batch-0047.jsonl, metadata/batch-0048.jsonl, metadata/batch-0049.jsonl, metadata/batch-0050.jsonl, metadata/batch-0051.jsonl, metadata/batch-0052.jsonl, metadata/batch-0053.jsonl, metadata/batch-0054.jsonl, metadata/batch-0055.jsonl, metadata/batch-0056.jsonl, metadata/batch-0057.jsonl, metadata/batch-0058.jsonl, metadata/batch-0059.jsonl, metadata/batch-0060.jsonl, metadata/batch-0061.jsonl, metadata/batch-0062.jsonl, metadata/batch-0063.jsonl, metadata/batch-0064.jsonl, metadata/batch-0065.jsonl, metadata/batch-0066.jsonl, metadata/batch-0067.jsonl, metadata/batch-0068.jsonl, metadata/batch-0069.jsonl, metadata/batch-0070.jsonl, metadata/batch-0071.jsonl, metadata/batch-0072.jsonl, metadata/batch-0073.jsonl, metadata/batch-0074.jsonl, metadata/batch-0075.jsonl, metadata/batch-0076.jsonl, metadata/batch-0077.jsonl]
- config_name: upscaled
  data_files:
  - split: train
    path: [metadata/batch-0001-4K.jsonl, metadata/batch-0002-4K.jsonl, metadata/batch-0003-4K.jsonl, metadata/batch-0004-4K.jsonl, metadata/batch-0005-4K.jsonl, metadata/batch-0006-4K.jsonl, metadata/batch-0007-4K.jsonl, metadata/batch-0008-4K.jsonl, metadata/batch-0009-4K.jsonl, metadata/batch-0010-4K.jsonl, metadata/batch-0011-4K.jsonl, metadata/batch-0012-4K.jsonl, metadata/batch-0013-4K.jsonl, metadata/batch-0014-4K.jsonl, metadata/batch-0015-4K.jsonl, metadata/batch-0016-4K.jsonl, metadata/batch-0017-4K.jsonl, metadata/batch-0018-4K.jsonl, metadata/batch-0019-4K.jsonl, metadata/batch-0020-4K.jsonl, metadata/batch-0021-4K.jsonl, metadata/batch-0022-4K.jsonl]
---

# GPT-Generated Image Collection

[简体中文](README.zh-CN.md)

A generated image collection spanning photography, anime, traditional art, 3D visuals, graphic design and coloring-book illustrations, organized across **GPT** and **Gemini** subsets. Subjects include people and everyday life, natural and urban environments, animals and plants, food and products, science fiction and fantasy, as well as typography, interfaces, technical drawings and transparent assets.

## Collection size and layout

| Content | Images | Location and coverage |
|---|---:|---|
| GPT originals | 20,416 | 102 batches (0001–0102) in `images/GPT/batches/` and `images/GPT/archives/` |
| GPT paired 4K upscales | 4,416 | Batches 0001–0022 in `images/GPT/batches/batch-*-4K/` |
| Gemini originals (`banana3`) | 208 | `images/Gemini/banana3-1.tar.xz` & `banana3-2.tar.xz` (bit-exact lossless WebP archives) |

```text
images/
├── GPT/
│   ├── batches/          # batch-0001 .. batch-0102 original folders and batch-0001-4K .. batch-0022-4K upscale folders
│   └── archives/         # Multi-codec archives (.zip / .tar.xz and split parts) for batches 0001 .. 0102
└── Gemini/
    ├── banana3-1.tar.xz  # Lossless archive of Gemini images 1–86 (86 images)
    └── banana3-2.tar.xz  # Lossless archive of Gemini images 87–208 (122 images)
```

## Gemini subset (`banana3`)

`images/Gemini/` contains **208** open-subject, multi-style images generated with Google Gemini across two bit-exact lossless WebP archives (prompted for non-repeating styles across consecutive turns and alternating between `4:3` and `16:9` aspect ratios):

- **Archive layout:**
  - `images/Gemini/banana3-1.tar.xz` (`343.94 MB`): extracts to `banana3/banana3-1.webp` through `banana3/banana3-86.webp` (86 images; 48 at `4:3`, 38 at `16:9`).
  - `images/Gemini/banana3-2.tar.xz` (`496.96 MB`): extracts to `banana3/banana3-87.webp` through `banana3/banana3-208.webp` (122 images; 62 at `4:3`, 60 at `16:9`).
- **Native resolutions:** `2336 × 1752` (4:3, 110 images) and `2720 × 1530` (16:9, 98 images).
- **Lossless encoding:** encoded from the original PNG outputs using `cwebp -z 9 -exact` (max lossless preset) and packed with `xz -9e`. Decoded RGBA pixels are 100% bit-identical to the original PNGs and can be restored losslessly to PNG via `dwebp` or standard image tools.

## GPT subject coverage

The categories below organize the GPT batches (0001–0102) by subject and visual style; a single image may span both a subject category and a visual style.

| Category | Included content | Main browsing locations |
|---|---|---|
| Portraits and environmental portraits | People with varied ages, skin tones, hairstyles and body types; close-up, half-length and full-body compositions; occupations, everyday clothing, fashion and personal interests | 0012–0014, 0038, 0051, 0061 |
| Profile avatars | 600 square avatars: 100 chibi people, 100 flat-illustration people, 100 animals, 100 anthropomorphic characters and 200 photographic-style people; varied expressions, hairstyles, clothing, accessories and simple backgrounds | 0075–0077 |
| Selfies and travel group photos | Solo front-camera and mirror selfies, two-person and group selfies; individual sightseeing portraits, couples, friends and family travel groups | 0065–0069 |
| Family and everyday life | Cooking, cleaning, laundry, storage, gardening, pet care, family meals, birthdays, graduation celebrations and social interaction; lived-in rooms and household objects | 0051, 0059–0061, 0064, 0071–0072 |
| Food, drinks and kitchens | Home meals, breakfasts, bread and desserts, fruit and vegetables, drinks, ingredient preparation and cooking; markets, restaurants, takeaway meals and after-meal scenes | 0003, 0040, 0056, 0062 |
| Cities, streets and travel | Residential neighborhoods, old-town lanes, villages, markets, parks, waterfront paths, stations and travel stops; destinations in China and elsewhere, with everyday travel viewpoints | 0002–0003, 0054, 0063, 0068–0069 |
| Architecture and interiors | Homes, public buildings, shops, courtyards, stairs, doors, windows, corridors and bridges; living rooms, kitchens, workspaces and architectural details | 0002, 0040, 0055, 0059, 0074 |
| Geography and landscapes | Mountains, lakes, rivers, forests, wetlands, deserts, coasts, snow, ice and polar terrain; gardens, seasonal change, fog, dawn, dusk and night environments | 0002, 0039, 0052, 0073 |
| Animals, plants and ecology | Pets such as cats and dogs, farm animals, birds, wildlife and marine life; flowers, trees, leaves, fungi, seeds and their habitats | 0003, 0017, 0040, 0052–0053, 0064, 0073 |
| Work, commuting, sports and hobbies | Everyday work, crafts, tool use, public transport and travel routines; ball games, walking, cycling, outdoor activities, pottery and community gatherings | 0005, 0012, 0038, 0057–0058, 0060, 0074 |
| Products, still life and object condition | E-commerce products, packaging and labels, electronics, furniture, clothing, stationery and tools; secondhand-item displays, scratches and wear, unboxing and accessory records | 0031, 0040, 0064, 0070, 0072 |
| Transport, industry and machinery | Roads, rail transport, boats and ports; machine parts, gears, metal equipment, factories and industrial assembly environments | 0010, 0015, 0019, 0040, 0058, 0074 |
| Anime characters and story scenes | Everyday life, school settings, cities, travel, sports, performances and festivals; Japanese-style anime, manga and narrative illustrations combining characters with environments | 0001, 0006, 0024–0030 |
| Science fiction and fantasy | Space, planets, space stations, futuristic cities and robots; East Asian fantasy, enchanted forests, castles, steampunk and fairy-tale towns | 0001, 0004, 0010, 0027–0028, 0073–0074 |
| Typography, information and digital interfaces | Chinese and English posters, menus, branding layouts, publications and infographics; websites, desktop software, spreadsheets, dashboards, editors, documents and conversation layouts | 0007, 0022, 0050 |
| Technical and structural drawings | Architectural plans and elevations, mechanical components, circuits, force relationships, lattices and ductwork; fine lines, dimension marks and technical diagrams | 0015 |
| Uncolored coloring line art | 400 black-and-white coloring-book illustrations with unfilled interiors; nature, animals, plants, people and everyday scenes | 0078–0079 |
| Sequential comics | 400 wordless narrative comic pages: 200 predominantly monochrome or duotone pages and 200 color pages; everyday activities, small obstacles and visual story resolutions | 0080–0081 |
| Standalone expression stickers | 200 independent character stickers with varied expressions and gestures; the first 100 use transparent backgrounds and the remaining 100 use white backgrounds | 0082 |
| E-commerce product displays | 250 square retail visuals covering clothing, packaged food, kitchenware, personal care, home accessories, electronics, pet supplies, sports equipment and everyday tools; hero shots, detail views and catalog-style layouts | 0083 |
| Social photo collages | 250 multi-panel personal-album designs about travel, food, pets, family, clothing, hobbies and seasonal life; editorial grids, scrapbooks, film diaries and memory boards | 0084 |
| Non-pixel game concepts | 200 illustrated 2D and stylized 3D gameplay-style images with scenes and interface elements; puzzles, management, building, exploration, racing and crafting concepts | 0085 |
| Art journals and sketchbooks | 150 portrait-format personal journal pages combining handwriting, sketches, paper textures and collage; travel, nature, food, reading, crafts, planning and everyday observations | 0086 |
| Banners and long-format posters | 150 event, exhibition, travel, community and product designs: 75 horizontal banners and 75 vertical posters; photographic, graphic, painted, paper-cut and dimensional treatments | 0087 |
| Photographic-style animal studies | 1,000 generated animal images: 200 cats, dogs and small pets; 200 wild mammals; 200 birds; 200 aquatic animals; 200 insects, amphibians and reptiles; close-up, full-body and habitat compositions | 0088–0092 |
| Anime illustration collection | 2,000 two-dimensional anime illustrations: 600 female solo, 300 male solo, 300 pairs/groups, 300 daily/campus, 300 fantasy/science-fiction/action, and 200 unpeopled scenery; cel shading, painterly, fresh Japanese and retro-animation styles | 0093–0102 |

Batch 0087 preserves native output dimensions (128 images are exact 3:1 or 1:3, and the remaining 22 are within 2% of the target ratio) without cropping or resizing.

“Main browsing locations” refers to GPT original batch numbers, for example 0073 corresponds to `images/GPT/batches/batch-0073/`; early mixed batches cover multiple subjects.

## Visual styles and media

| Style or medium | Specific coverage |
|---|---|
| Photographic styles | Environmental portraits, everyday snapshots, street and travel scenes, landscapes, food and still life, commercial products, macro, aerial and low-light imagery |
| Anime and cartoons | Cel shading, Japanese-style character illustration, color manga pages, picture books, cartoon forms and animation backgrounds with varied mark-making |
| Drawing and line art | Graphite, charcoal, crosshatched pen and ink, colored pencil, pastel, sanguine and silverpoint styles, concentrated in 0035 |
| Painting | Impasto oil, watercolor, gouache, acrylic, East Asian ink wash and gongbi, egg tempera and digital painting, mainly in 0009 and 0036–0037 |
| Printmaking and mixed media | Woodcut, engraved linework, handmade-print effects, collage, torn paper, mixed materials and decorative painting, mainly in 0009 and 0037 |
| 3D visuals | Product and industrial design, material spheres, miniature scenes, clay-like surfaces, low-poly forms, voxels and volumetric effects, concentrated in 0010 |
| Pixel art | 8-bit and 16-bit-style characters, game scenes, isometric spaces, item icons, interfaces and posters, concentrated in 0016 |
| Decorative arts and crafts | Stained glass, mosaics, decorative tiles, carving, paper cutting, shadow puppetry, mandalas, embroidery and textile crafts, mainly in 0018 and 0020 |
| Graphic design and typography | Large and small type, Chinese and English layouts, text-image combinations, cards, buttons, tables and light/dark interfaces; includes the programmatically rendered layouts in 0050 |
| Broad-color coloring illustrations | Completed coloring-game-style artwork with enclosed color regions and flat compositions; bold, fine or absent outlines; simple broad divisions through more elaborate scene subdivisions, concentrated in 0073–0074 |
| Minimalism and abstraction | Geometric shapes, small subjects with extensive negative space, low-detail backgrounds, broad color fields, smooth gradients and abstract light fields, mainly in 0031–0033 |
| Transparent and translucent assets | Cutouts featuring hair, feathers, fur, plant fibers and fabric fringes; smoke, mist, glass, shadows and translucent layers, mainly in 0031 and 0044–0045 |

## Image-characteristic coverage

The collection also spans different scene structures, lighting conditions and material characteristics:

- **Low contrast and closely related tones:** dark objects, white-on-white scenes, gray still life, same-hue layers and foggy landscapes, concentrated in 0041.
- **Night and low light:** shadow detail, grain, dim indoor lamps, night streets and twilight landscapes, concentrated in 0042; everyday snapshots also include direct flash, backlighting and mixed light.
- **Depth of field and motion:** shallow focus, bokeh, defocused foregrounds, sharp subjects against blurred backgrounds, motion trails, splashes, fire and smoke, mainly in 0021 and 0043.
- **Fine detail and dense structures:** macro natural textures, textiles, leather, meshes, thin lines, repeating structures, clutter and occlusion, mainly in 0017–0018, 0023 and 0034.
- **Reflection and transmission:** glass refraction, water reflections, polished metal, backlit leaves and wet-ground reflections, concentrated in 0046.
- **Paper and print surfaces:** aged-photo styles, folds, halftone dots, photocopy textures and faded pigment, concentrated in 0047.
- **Fine chromatic boundaries:** saturated adjacent colors in neon lighting, woven fabrics, miniature ornaments and thin-line structures, concentrated in 0048.
- **Simple and complex regions together:** broad skies, water, walls or clean backgrounds alongside detailed buildings, fur, vegetation or coastlines, concentrated in 0049.

See [catalog.json](catalog.json) for GPT batch locations and counts, and [UPSCALE.md](UPSCALE.md) for paired upscale information.

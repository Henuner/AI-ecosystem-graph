---
license: cc-by-nc-nd-4.0
task_categories:
- text-retrieval
- image-text-to-text
- image-to-image
- any-to-any
language:
- vi
tags:
- e-commerce
- multimodal
- learning-to-rank
- user-generated-reviews
- product-information
size_categories:
- 10K<n<100K
---

# A Multimodal Product Reviews Dataset Collected from Lazada (2024)

### Description

This dataset comprises:

- **Product Information**: including both product images and textual descriptions  
- **User-Generated Reviews**: including review images and textual reviews

_Language: **Vietnamese**_

The data was collected from the Lazada e-commerce platform in 2024. <br> 

### Example
```json
 {
        "product_id": "1086202",
        "product_information": {
            "product_images": [
                "babies_toys/product_images/1086202/1086202_1.jpg",
                "babies_toys/product_images/1086202/1086202_10.jpg",
                "babies_toys/product_images/1086202/1086202_11.jpg",
                "babies_toys/product_images/1086202/1086202_12.jpg",
                "babies_toys/product_images/1086202/1086202_13.jpg",
                "babies_toys/product_images/1086202/1086202_14.jpg",
                "babies_toys/product_images/1086202/1086202_2.jpg",
                "babies_toys/product_images/1086202/1086202_3.jpg",
                "babies_toys/product_images/1086202/1086202_4.jpg",
                "babies_toys/product_images/1086202/1086202_5.jpg",
                "babies_toys/product_images/1086202/1086202_6.jpg",
                "babies_toys/product_images/1086202/1086202_7.jpg",
                "babies_toys/product_images/1086202/1086202_8.jpg",
                "babies_toys/product_images/1086202/1086202_9.jpg"
            ],
            "product_info": "Sữa bột Abbott Grow 4 1700g (Không kèm quà)"
        },
        "reviews": [
            {
                "review_id": "1086202",
                "comment": "Chất lượng:Công thức chất lượng cao cho dinh dưỡng tối ưu,\n Động cơ:Cung cấp các vitamin và khoáng chất cần thiết, \n Mùi vị:Vị ngon cho trẻ em,  ",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_1/1086202_1.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "sản phẩm giống y hình  Kết cấu mịn và dễ dàng pha chế,  ",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_2/1086202_2_1.jpg",
                    "babies_toys/review_images/1086202/1086202_2/1086202_2_2.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "Hang nhin be ngoai nhu mong doi. Dong goi can than tranh roi rot va be vo .",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_3/1086202_3.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "Okjhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_4/1086202_4.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "ngon ngon rat ngon qua ngon re re re hop tui tien moi ng mua ung hô ",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_5/1086202_5.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "hài lòng hgfbhffbbvccbbcfhjvcvjjvccgjccgbccghvvgggvfgvvcghvcggvfgvggcfhggggggg",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_6/1086202_6.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "Shop giao hàng rất nhanh đóng gói kỹ chắc chắn, sữa hàng date mới có tem chính hãng, chất lượng ổn áp. ",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_7/1086202_7.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "sản phẩm tốt moi nguoi nên mua.dhklllhghsxnmvytjkqeryuiopkhgfdacbnmmkkjhfsaastuopp",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_8/1086202_8.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "okkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkjkk",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_9/1086202_9.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "ok.giao hàng nhanh",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_10/1086202_10.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "giao hàng nhanh, đong gói chắc chắn, sản phẩm đúng mô tả, chất lượng tốt , sẽ ủng hộ shop tiếp nè",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_11/1086202_11.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "ok.sữa đã nhận.date xa.shop đóng gói cẩn thận lắm.hộp còn nguyên vẹn...sẽ mua tiếp ",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_12/1086202_12.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "Chất lượng:  vị sữa nhạt, bé rất thích. Giao hàng nhanh, sẽ ủng hộ tiếp cho shop ",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_13/1086202_13.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "Chất lượng:ok\n Động cơ:ok\n Mùi vị:ok ",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_14/1086202_14.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "Chất lượng:Check mã vạch ok\nHàng chính hãng nên mua nhé mọi người ",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_15/1086202_15.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "sữa bột GROW uống rất ngon xứng đáng được 5sao  ",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_16/1086202_16_1.jpg",
                    "babies_toys/review_images/1086202/1086202_16/1086202_16_2.jpg",
                    "babies_toys/review_images/1086202/1086202_16/1086202_16_3.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "hàng mới giống mô tả, 5 sao",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_17/1086202_17_1.jpg",
                    "babies_toys/review_images/1086202/1086202_17/1086202_17_2.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "hàng chất lượng, date xa, đóng gói cẩn thận, lần sau sẽ mua tiếp. thanks shop",
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_18/1086202_18_1.jpg",
                    "babies_toys/review_images/1086202/1086202_18/1086202_18_2.jpg",
                    "babies_toys/review_images/1086202/1086202_18/1086202_18_3.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": null,
                "review_images": [
                    "babies_toys/review_images/1086202/1086202_19/1086202_19.jpg"
                ]
            },
            {
                "review_id": "1086202",
                "comment": "Chất lượng tuyệt vời, bé rất thích mình đã mua ở Shop này lần 2. Tặng shop  5*****.",
                "review_images": []
            }
        ]
    },
```
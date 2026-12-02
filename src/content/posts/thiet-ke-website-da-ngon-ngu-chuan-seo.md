---
title: "Thiết kế website đa ngôn ngữ chuẩn SEO: cấu trúc URL, hreflang và nội dung"
description: "Cách thiết kế website song ngữ hoặc đa ngôn ngữ để mỗi phiên bản xếp hạng đúng thị trường: chọn cấu trúc URL, cài hreflang, dịch nội dung và tránh lỗi trùng lặp."
pubDate: 2026-12-23
category: seo
tags: ["Website đa ngôn ngữ", "Hreflang", "SEO quốc tế"]
service: web
cover: { id: 326503, slug: "two-imac-s-with-keyboard-and-phones-on-desk-326503", alt: "Hai màn hình hiển thị website nhiều ngôn ngữ" }
faq:
  - q: "Dùng plugin dịch tự động có được không?"
    a: "Bản dịch máy không qua biên tập thường kém tự nhiên, có thể bị coi là nội dung chất lượng thấp. Nên dùng dịch máy làm bản nháp rồi có người biên tập, đặc biệt với trang dịch vụ và sản phẩm."
  - q: "Có nên tự chuyển ngôn ngữ theo IP người dùng?"
    a: "Không nên chuyển hướng bắt buộc. Hãy gợi ý ngôn ngữ phù hợp bằng một thanh thông báo và để người dùng tự chọn. Chuyển hướng tự động có thể khiến Google không thu thập được các phiên bản khác."
---

Doanh nghiệp xuất khẩu, du lịch, giáo dục quốc tế hay khách sạn thường cần website ít nhất hai ngôn ngữ. Làm đa ngôn ngữ sai cách dẫn đến tình trạng phổ biến: bản tiếng Anh không bao giờ xuất hiện trên Google ở nước ngoài, hoặc hai phiên bản tranh nhau và cùng tụt hạng.

## Bước 1: Chọn cấu trúc URL

| Cấu trúc | Ví dụ | Ưu điểm | Nhược điểm |
|---|---|---|---|
| Thư mục con | `example.com/en/` | Dùng chung uy tín tên miền, dễ quản lý | Một server cho mọi thị trường |
| Tên miền phụ | `en.example.com` | Tách hạ tầng được | Uy tín tên miền ít được chia sẻ hơn |
| Tên miền quốc gia | `example.co.uk` | Tín hiệu quốc gia mạnh nhất | Đắt, mỗi tên miền phải xây uy tín riêng |
| Tham số | `example.com?lang=en` | Dễ làm | Không khuyến nghị |

Với đa số doanh nghiệp vừa và nhỏ, **thư mục con** là lựa chọn hợp lý nhất. Website chính của Tấn Phát Digital cũng dùng cấu trúc `/vi/` và `/en/`.

## Bước 2: Cài hreflang đúng

Hreflang cho Google biết các trang là bản dịch của nhau và phiên bản nào dành cho ngôn ngữ, khu vực nào.

```html
<link rel="alternate" hreflang="vi" href="https://example.com/vi/dich-vu/" />
<link rel="alternate" hreflang="en" href="https://example.com/en/services/" />
<link rel="alternate" hreflang="x-default" href="https://example.com/en/services/" />
```

Quy tắc bắt buộc:

- **Trả về hai chiều:** trang tiếng Việt trỏ sang tiếng Anh thì trang tiếng Anh cũng phải trỏ lại tiếng Việt.
- **Tự trỏ về chính nó** trong danh sách.
- **Mã ngôn ngữ đúng chuẩn:** `vi`, `en`, `en-US`, `zh-Hans`... Lỗi hay gặp là dùng `vn` (mã quốc gia) thay cho `vi` (mã ngôn ngữ).
- **Canonical của mỗi phiên bản trỏ về chính nó**, không trỏ sang bản ngôn ngữ khác.
- `x-default` cho trang dùng khi không khớp ngôn ngữ nào.

Với Next.js, khai báo trong `alternates.languages` của metadata, xem [SEO cho Next.js](/bai-viet/seo-cho-nextjs-ssr-ssg-metadata-sitemap/).

## Bước 3: Nội dung cho từng thị trường

Dịch đúng chữ chưa đủ. Khách nước ngoài tìm bằng từ khóa khác, quan tâm thông tin khác:

- **Nghiên cứu từ khóa riêng** cho từng ngôn ngữ. "Thiết kế website" dịch sát là "website design", nhưng khách quốc tế có thể tìm "web development agency Vietnam".
- **Slug URL theo ngôn ngữ đó:** `/en/services/web-design/`, không giữ `/en/dich-vu/`.
- **Đơn vị tiền tệ, múi giờ, phương thức liên hệ** phù hợp (WhatsApp, email thay cho Zalo).
- **Bằng chứng phù hợp thị trường:** dự án với khách quốc tế, chứng nhận quốc tế.

## Bước 4: Thiết kế giao diện cho nhiều ngôn ngữ

- Bộ chọn ngôn ngữ dễ thấy, dùng tên ngôn ngữ (English, Tiếng Việt), không chỉ dùng cờ.
- Bố cục chịu được độ dài chữ khác nhau. Tiếng Đức có thể dài hơn tiếng Anh đáng kể, tiếng Trung ngắn hơn.
- Font hỗ trợ đầy đủ dấu tiếng Việt và ký tự các ngôn ngữ khác.
- Ảnh có chữ phải có bản theo từng ngôn ngữ, hoặc tốt hơn là không dùng ảnh chứa chữ.

## Lỗi hay gặp khi audit

- Chỉ dịch menu và trang chủ, các trang khác vẫn tiếng Việt dưới URL `/en/`.
- Hreflang trỏ đến URL đã redirect hoặc 404.
- Dùng JavaScript đổi ngôn ngữ trên cùng một URL, Google chỉ thấy một phiên bản.
- Sitemap chỉ có bản tiếng Việt.

## Kiểm tra sau khi ra mắt

- Search Console: lọc báo cáo Hiệu suất theo quốc gia để xem bản tiếng Anh có lượt hiển thị ở thị trường mục tiêu không.
- Crawl website, kiểm tra hreflang trả về hai chiều trên toàn bộ trang.

Website đa ngôn ngữ nằm trong gói Chuyên nghiệp của [dịch vụ thiết kế website Tấn Phát Digital](https://tanphatdigital.com/vi/services/dich-vu-thiet-ke-website-tai-ho-chi-minh), cấu hình hreflang và sitemap theo ngôn ngữ ngay từ đầu. Xem thêm cách đặt [cấu trúc URL và sitemap](/bai-viet/cau-truc-url-sitemap-website-chuan-seo/).

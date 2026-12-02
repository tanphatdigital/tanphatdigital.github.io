---
title: "Schema markup cho website doanh nghiệp: loại nào cần, cách triển khai và kiểm tra"
description: "Hướng dẫn chọn và triển khai schema (dữ liệu có cấu trúc) cho website doanh nghiệp: Organization, LocalBusiness, BreadcrumbList, Article, Product, kèm mã JSON-LD mẫu."
pubDate: 2026-12-03
category: seo
tags: ["Schema", "Dữ liệu có cấu trúc", "Technical SEO"]
service: seo
cover: { id: 270360, slug: "turned-on-computer-monitor-displaying-text-270360", alt: "Màn hình máy tính hiển thị mã HTML" }
faq:
  - q: "Thêm schema có giúp tăng thứ hạng không?"
    a: "Schema không trực tiếp đẩy thứ hạng. Nó giúp Google hiểu chính xác nội dung và có thể giúp trang đủ điều kiện hiển thị kết quả nhiều định dạng, từ đó cải thiện tỉ lệ nhấp."
  - q: "Nên dùng JSON-LD hay Microdata?"
    a: "Google khuyến nghị JSON-LD vì tách khỏi HTML hiển thị, dễ viết, dễ bảo trì và ít lỗi hơn."
  - q: "Có bị phạt khi khai báo schema sai không?"
    a: "Khai báo thông tin không có trên trang, như đánh giá giả, có thể bị Google xử lý thủ công và mất quyền hiển thị kết quả nhiều định dạng. Schema phải khớp với nội dung người dùng nhìn thấy."
---

Schema markup (dữ liệu có cấu trúc) là đoạn mã mô tả nội dung trang theo chuẩn [Schema.org](https://schema.org), để công cụ tìm kiếm hiểu chính xác: đây là doanh nghiệp, đây là sản phẩm có giá này, đây là bài viết của tác giả này. Bài viết hướng dẫn những loại schema một website doanh nghiệp thực sự cần, tránh việc cài plugin rồi để nó sinh ra mọi thứ.

## Schema mang lại gì

1. **Giúp Google hiểu thực thể:** tên doanh nghiệp, địa chỉ, các trang mạng xã hội thuộc cùng một thương hiệu.
2. **Đủ điều kiện hiển thị kết quả nhiều định dạng (rich results):** breadcrumb thay cho URL, giá và tình trạng còn hàng của sản phẩm, đánh giá sao.
3. **Hỗ trợ các hệ thống AI và trợ lý tìm kiếm** đọc thông tin chính xác hơn.

Lưu ý quan trọng: từ năm 2023, Google đã thu hẹp kết quả nhiều định dạng dạng FAQ, chủ yếu chỉ hiển thị cho website chính phủ và y tế uy tín, đồng thời ngừng hiển thị HowTo. Schema FAQ vẫn hợp lệ và giúp máy hiểu nội dung, nhưng đừng kỳ vọng nó hiện thành danh sách câu hỏi trên kết quả tìm kiếm.

## Những loại schema doanh nghiệp nên có

| Loại schema | Đặt ở đâu | Mục đích |
|---|---|---|
| `Organization` | Toàn website | Khai báo thương hiệu, logo, liên hệ, mạng xã hội |
| `LocalBusiness` (hoặc loại con) | Trang chủ, trang liên hệ | Doanh nghiệp có địa chỉ phục vụ khách |
| `WebSite` | Trang chủ | Tên website |
| `BreadcrumbList` | Mọi trang trừ trang chủ | Hiển thị đường dẫn trên kết quả tìm kiếm |
| `Article` / `BlogPosting` | Bài viết | Tác giả, ngày đăng, ngày cập nhật |
| `Product` + `Offer` | Trang sản phẩm | Giá, tình trạng còn hàng |
| `Service` | Trang dịch vụ | Mô tả dịch vụ và khu vực phục vụ |
| `FAQPage` | Trang có mục hỏi đáp hiển thị | Giúp máy hiểu cặp câu hỏi – trả lời |

## Mã mẫu JSON-LD

### Organization

Đặt trong `<head>` của mọi trang:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://example.com/#organization",
  "name": "Công ty ABC",
  "url": "https://example.com",
  "logo": "https://example.com/logo.png",
  "telephone": "+84900000000",
  "email": "info@example.com",
  "sameAs": [
    "https://www.facebook.com/abc",
    "https://www.youtube.com/@abc"
  ]
}
</script>
```

Thuộc tính `@id` giúp các schema khác tham chiếu đến cùng một doanh nghiệp. Ví dụ, bài viết khai báo `"publisher": {"@id": "https://example.com/#organization"}` thay vì lặp lại toàn bộ thông tin.

### BreadcrumbList

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": "https://example.com/" },
    { "@type": "ListItem", "position": 2, "name": "Dịch vụ", "item": "https://example.com/dich-vu/" },
    { "@type": "ListItem", "position": 3, "name": "Thiết kế website" }
  ]
}
```

### BlogPosting

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Tiêu đề bài viết",
  "datePublished": "2026-12-03T08:00:00+07:00",
  "dateModified": "2026-12-03T08:00:00+07:00",
  "author": { "@type": "Person", "name": "Nguyễn Văn A", "url": "https://example.com/tac-gia/a/" },
  "publisher": { "@id": "https://example.com/#organization" },
  "image": "https://example.com/anh-bai-viet.jpg"
}
```

## Những lỗi chúng tôi hay gặp khi audit

- **Schema chồng chéo:** theme sinh một bộ, plugin SEO sinh một bộ, plugin review sinh thêm một bộ. Kết quả là ba khai báo `Organization` khác nhau trên cùng một trang.
- **Khai báo thông tin không có trên trang:** điểm đánh giá 5 sao không hiển thị cho người dùng, giá sản phẩm khác với giá trên trang.
- **`dateModified` tự cập nhật mỗi lần build** dù nội dung không đổi. Google có thể bỏ qua tín hiệu này nếu thấy nó không đáng tin.
- **Dùng sai loại:** gắn `Product` cho trang dịch vụ, gắn `LocalBusiness` cho doanh nghiệp chỉ bán online.
- **Thiếu thuộc tính bắt buộc**, ví dụ `Product` thiếu `offers`, `review` hoặc `aggregateRating`, nên không đủ điều kiện hiển thị.

## Kiểm tra sau khi triển khai

1. **Rich Results Test** của Google: kiểm tra trang có đủ điều kiện hiển thị kết quả nhiều định dạng không.
2. **Schema Markup Validator** (validator.schema.org): kiểm tra cú pháp theo chuẩn Schema.org.
3. **Search Console → mục Cải tiến:** theo dõi lỗi và cảnh báo trên toàn website sau khi Google crawl lại.

## Triển khai bền vững

Với website code riêng như Next.js hay Astro, hãy sinh schema **từ dữ liệu**: lấy tên, giá, ngày đăng từ CMS rồi dựng JSON-LD tự động, không viết tay cho từng trang. Website bạn đang đọc làm đúng như vậy: mỗi bài tự sinh `BlogPosting`, `BreadcrumbList` và `FAQPage` từ phần khai báo đầu bài.

Với WordPress, chọn **một** plugin SEO chịu trách nhiệm schema và tắt tính năng schema ở theme và các plugin khác.

Schema là một phần của technical SEO, và là hạng mục bắt buộc trong mọi gói [dịch vụ SEO website](https://tanphatdigital.com/vi/services/seo-website) của Tấn Phát Digital. Nếu website đang gặp vấn đề lập chỉ mục, hãy xử lý trước theo hướng dẫn [lỗi "Đã thu thập dữ liệu – chưa lập chỉ mục"](/bai-viet/da-thu-thap-du-lieu-chua-lap-chi-muc/).

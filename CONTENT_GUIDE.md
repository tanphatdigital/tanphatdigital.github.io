# Hướng dẫn viết và lên lịch bài cho TPD Knowledge

Tài liệu này dùng cho mọi đợt viết bài mới (kể cả đợt viết tự động hằng tuần). Đọc hết trước khi viết.

## 1. Lịch đăng

- 2 bài mỗi ngày, ngày đăng nối tiếp ngay sau **ngày đăng xa nhất hiện có** (`python3 tools/check_posts.py` in ra ngày này).
- Mỗi đợt hằng tuần: 14 bài = 7 ngày × 2 bài.
- Nếu ngày đăng xa nhất đã cách hôm nay hơn 21 ngày: **không viết thêm**, dừng đợt đó (giữ hàng chờ vừa phải).
- Bài có `pubDate` trong tương lai sẽ tự ẩn và tự lên lúc 08:00 giờ Việt Nam nhờ workflow `.github/workflows/deploy.yml` chạy hằng ngày.
- Mỗi ngày nên ghép 2 bài khác chuyên mục.

## 2. Frontmatter

```yaml
---
title: "Tiêu đề rõ ràng, có từ khóa chính"
description: "Tối đa 200 ký tự, nêu bài có gì."
pubDate: 2027-01-07
category: seo            # cong-nghe-web | seo | crm-dashboard | geo
tags: ["Tag 1", "Tag 2", "Tag 3"]
mainKeyword: "từ khóa chính"
secondaryKeywords: ["5 đến 8 từ khóa phụ", "..."]
service: seo             # web | seo | maintain | contact | crm | geo | seoTotal | maps | landing | ecommerce | speed | wordpress | uiux | content | enterprise
cover: { id: 12345, slug: "ten-anh-pexels-12345", alt: "Mô tả ảnh bằng tiếng Việt" }
faq:
  - q: "Câu hỏi thật của khách?"
    a: "Trả lời trực tiếp, 1–3 câu."
---
```

- Không thêm hậu tố "| Tấn Phát Digital" vào title hay seoTitle.
- 4 câu hỏi trong `faq`.
- Ảnh bìa: ảnh Pexels (id + slug lấy từ đường dẫn `pexels.com/photo/<slug>/`). Nếu không tìm được ảnh mới, dùng lại một ảnh bìa phù hợp chủ đề từ bài khác trong repo (tìm bằng `grep -h "^cover:" src/content/posts/*.md`). Có thể bỏ `cover` nếu không có ảnh phù hợp.
- Tên file = slug không dấu, chữ thường, gạch nối: `src/content/posts/<slug>.md`.

## 3. Nội dung

- Tiếng Việt, xưng "doanh nghiệp/bạn", văn phong rõ ràng, chuyên môn, không sáo rỗng.
- **Tối thiểu 2.000 chữ** phần thân bài (kiểm bằng `tools/check_posts.py`), viết chuyên sâu, không độn chữ.
- Cấu trúc gợi ý: mở đầu nêu vấn đề → giải thích → các bước/khối nội dung có bảng, danh sách, ví dụ → ví dụ tình huống minh họa → lỗi thường gặp → `## Tóm tắt những điểm chính` (5 ý) → `## Làm cùng Tấn Phát Digital` (đoạn kết).
- Từ khóa chính trong tiêu đề, đoạn đầu và vài heading một cách tự nhiên; không nhồi.
- **Liên kết nội bộ:** 4–8 link dạng `[mô tả](/bai-viet/<slug>/)` chỉ tới bài **đã có trong repo**. Anchor text mô tả rõ.
- **Link trang dịch vụ:** ít nhất 1 link đầy đủ tới trang dịch vụ phù hợp nhất trên tanphatdigital.com (danh sách URL trong `src/consts.ts`, mục `SERVICES`), đặt trong đoạn kết.
- **Trung thực:** không bịa tên khách hàng, số liệu dự án, giải thưởng, giá cụ thể của Tấn Phát Digital, chương trình khuyến mãi. Ví dụ ghi rõ là minh họa, không nêu tên doanh nghiệp thật.
- Pháp lý, y tế, tài chính: mô tả ở mức chung, khuyên tham khảo chuyên gia/luật sư. Mốc pháp lý đã biết: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 hiệu lực 01/01/2026.
- Năm dùng làm nhãn ("năm 2027") khi nội dung cập nhật; giữ nguyên năm của sự kiện có thật.
- Không lặp chủ đề đã có: kiểm tra `ls src/content/posts/` và tiêu đề bằng `grep -h "^title" src/content/posts/*.md`.

## 4. Kiểm tra và đẩy lên

```bash
python3 tools/check_posts.py <slug-1> <slug-2> ...   # các bài mới, phải OK
npm ci && npx astro build                             # phải build thành công
git add -A
git -c user.name="Tấn Phát Digital" -c user.email="info@tanphatdigital.com" commit -m "Đợt bài mới <từ ngày> – <đến ngày>"
git push
```

## 5. Chủ đề dự trữ (chọn những chủ đề chưa có, ưu tiên từ trên xuống)

**Công nghệ web**
- Thiết kế website cho spa, thẩm mỹ viện
- Thiết kế website công ty xây dựng, nhà thầu
- Website khách sạn, homestay có đặt phòng trực tiếp
- Website công ty du lịch, tour
- Website công ty logistics, vận tải
- Website trường học, trung tâm mầm non
- Trang tuyển dụng (career page) chuẩn SEO
- Tên miền .vn hay .com cho doanh nghiệp
- CDN là gì, có cần cho website doanh nghiệp không
- Khả năng tiếp cận (accessibility) cho website doanh nghiệp
- Website xuất khẩu B2B cho khách quốc tế

**SEO**
- Đọc báo cáo Hiệu suất trong Search Console
- Ăn thịt từ khóa (keyword cannibalization) và cách xử lý
- Cập nhật nội dung cũ (content refresh) để lấy lại thứ hạng
- SEO hình ảnh
- Thẻ canonical: dùng đúng và lỗi thường gặp
- Redirect 301, 302, 410: khi nào dùng loại nào
- SEO cho doanh nghiệp nhiều chi nhánh
- SEO trang danh mục thương mại điện tử
- Làm gì khi Google cập nhật thuật toán

**CRM & Dashboard**
- CRM cho agency, công ty dịch vụ marketing
- CRM cho spa, thẩm mỹ viện
- CRM cho công ty xây dựng, nhà thầu
- Cổng khách hàng (client portal) cho doanh nghiệp dịch vụ
- Quản lý hợp đồng và gia hạn trong CRM
- Tự động hóa tin nhắn Zalo ZNS cho chăm sóc khách hàng
- Dashboard sản xuất
- Dashboard chăm sóc khách hàng
- Hướng dẫn Looker Studio cho doanh nghiệp nhỏ

**GEO & AI Search**
- Tối ưu nội dung cho ChatGPT Search, Perplexity
- Nội dung so sánh và AI Search
- GEO cho doanh nghiệp B2B
- Theo dõi thương hiệu trên các trợ lý AI
- Câu hỏi thường gặp (FAQ) tối ưu cho AI

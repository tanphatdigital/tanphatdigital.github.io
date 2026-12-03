# Tấn Phát Digital Knowledge

Trang kiến thức công nghệ web & SEO của Tấn Phát Digital: https://tanphatdigital.github.io

Xây bằng [Astro](https://astro.build), deploy tự động lên GitHub Pages mỗi lần push vào nhánh `main`.

## Chạy trên máy

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # xuất ra thư mục dist/
```

## Đăng bài mới

Tạo file `.md` trong `src/content/posts/`. **Tên file = đường dẫn bài** (không dấu, nối bằng gạch ngang).

```markdown
---
title: "Tiêu đề hiển thị (H1)"
seoTitle: "Thẻ title cho Google, tùy chọn, không thêm hậu tố thương hiệu"
description: "Mô tả 140–160 ký tự."
pubDate: 2026-12-10
updatedDate: 2026-12-20      # tùy chọn
category: seo                # seo | cong-nghe-web
tags: ["Technical SEO", "Next.js"]
service: seo                 # web | seo | maintain | contact → hộp CTA cuối bài
faq:                         # tùy chọn → hiển thị cuối bài + schema FAQPage
  - q: "Câu hỏi?"
    a: "Trả lời."
draft: false
---

Nội dung bài viết bằng Markdown. Dùng ## cho mục chính (tự tạo mục lục).
```

Quy tắc nội dung:

- Viết mới, không chép từ blog tanphatdigital.com. Nếu đăng lại, cần thêm canonical về bài gốc.
- Mỗi bài có ít nhất 1 link trong thân bài về trang dịch vụ phù hợp và 2–3 link tới bài liên quan (`/bai-viet/<ten-file>/`).

## Cấu hình

- `src/consts.ts`: thông tin site, tác giả, link dịch vụ, mã xác minh Google Search Console và Bing (`googleVerification`, `bingVerification`).
- `public/logo.png`, `public/og-default.png`: thay bằng logo chính thức nếu cần.

## SEO có sẵn

sitemap duy nhất (`/sitemap.xml`, tự cập nhật bài hẹn giờ mỗi ngày), `robots.txt`, RSS (`/rss.xml`), canonical, Open Graph/Twitter, schema `Organization`, `WebSite`, `BlogPosting`, `BreadcrumbList`, `FAQPage`, `ProfilePage`. Trang tag đặt `noindex` và không nằm trong sitemap.

---
title: "Thiết kế website WordPress chuẩn SEO: theme, plugin, cấu hình và những điều nên tránh"
description: "Hướng dẫn làm website WordPress chuẩn SEO đúng cách: chọn theme nhẹ, số lượng plugin hợp lý, cấu hình Rank Math hoặc Yoast, permalink, tốc độ, bảo mật và quy trình bàn giao."
pubDate: 2026-12-24
category: cong-nghe-web
tags: ["WordPress", "Thiết kế website chuẩn SEO", "Plugin SEO"]
service: wordpress
cover: { id: 270360, slug: "turned-on-computer-monitor-displaying-text-270360", alt: "Màn hình quản trị website" }
faq:
  - q: "Nên dùng Rank Math hay Yoast SEO?"
    a: "Cả hai đều tốt cho các cấu hình SEO cơ bản. Chọn một và cấu hình đúng quan trọng hơn chọn cái nào. Không cài cả hai cùng lúc vì sẽ sinh thẻ meta và schema trùng lặp."
  - q: "Page builder có làm website WordPress chậm không?"
    a: "Một số page builder sinh nhiều mã HTML, CSS và JavaScript, làm tăng kích thước trang và ảnh hưởng Core Web Vitals. Trình soạn thảo khối mặc định của WordPress kết hợp theme nhẹ thường cho tốc độ tốt hơn."
---

WordPress vẫn là nền tảng phù hợp cho rất nhiều doanh nghiệp: dễ tự quản trị, hệ sinh thái lớn, chi phí ban đầu hợp lý. Vấn đề là WordPress **dễ làm nhưng cũng dễ làm sai**: theme nặng, ba mươi plugin, page builder chồng page builder. Bài này tổng hợp cách làm website WordPress chuẩn SEO mà chúng tôi áp dụng.

## 1. Chọn theme

- Ưu tiên **theme nhẹ, tuân thủ chuẩn**, hỗ trợ trình soạn thảo khối của WordPress.
- Tránh theme "đa năng" kèm hàng chục tính năng, slider, page builder riêng mà bạn không dùng.
- Kiểm tra demo theme bằng PageSpeed Insights trên di động trước khi mua.
- Dùng **child theme** cho mọi tùy chỉnh để cập nhật theme không mất thay đổi.

## 2. Số lượng plugin

Không có con số cố định, nhưng mỗi plugin là thêm mã, thêm truy vấn, thêm rủi ro bảo mật. Nguyên tắc:

- Mỗi plugin phải có lý do rõ ràng.
- Ưu tiên plugin được cập nhật thường xuyên, nhiều người dùng, đánh giá tốt.
- Một chức năng chỉ một plugin.
- Gỡ hẳn plugin không dùng, không chỉ tắt.

Bộ plugin cơ bản cho website doanh nghiệp thường gồm: SEO, cache, nén ảnh, form liên hệ, bảo mật, sao lưu.

## 3. Cấu hình SEO

**Cài đặt WordPress:**

- Permalink dạng **Tên bài viết** (`/%postname%/`), cấu hình ngay từ đầu.
- Bỏ chọn "Ngăn công cụ tìm kiếm lập chỉ mục" khi ra mắt. Đây là lỗi kinh điển khi chuyển từ môi trường thử sang thật.
- Tắt trang đính kèm (attachment page) để tránh hàng trăm trang mỏng.

**Plugin SEO (Rank Math hoặc Yoast):**

- Title, meta description cho trang chủ, trang dịch vụ, danh mục.
- Noindex trang tag, trang tác giả (nếu chỉ một tác giả), trang lưu trữ theo ngày.
- Sitemap XML chỉ gồm loại nội dung cần index.
- Thông tin doanh nghiệp cho schema Organization hoặc LocalBusiness.
- Breadcrumb.

Xem thêm [cấu trúc URL và sitemap](/bai-viet/cau-truc-url-sitemap-website-chuan-seo/) và [schema markup](/bai-viet/schema-markup-cho-website-doanh-nghiep/).

## 4. Tốc độ

- Plugin cache trang, hoặc cache ở tầng máy chủ nếu hosting hỗ trợ.
- Nén ảnh, chuyển sang WebP, đặt kích thước đúng.
- Không lazy-load ảnh đầu trang.
- Hạn chế font web, script bên thứ ba.
- Hosting đủ mạnh, xem [chọn hosting cho website](/bai-viet/chon-hosting-vps-cho-website-doanh-nghiep/).

Mục tiêu: Core Web Vitals đạt trên di động. Xem [Core Web Vitals](/bai-viet/core-web-vitals-do-va-toi-uu/).

## 5. Bảo mật từ ngày đầu

- Không dùng tên đăng nhập `admin`, bật xác thực hai lớp.
- Tắt sửa file trong trang quản trị.
- Sao lưu tự động lưu ngoài server.
- Cập nhật lõi, theme, plugin định kỳ.

Danh sách đầy đủ trong bài [bảo mật website WordPress: 12 việc cần làm](/bai-viet/bao-mat-website-wordpress-12-viec-can-lam/).

## 6. Trải nghiệm quản trị cho khách hàng

Website WordPress tốt không chỉ nhanh mà còn **dễ cho người không biết kỹ thuật cập nhật**:

- Mẫu trang (block pattern) cho các loại trang hay dùng: dịch vụ, dự án, bài viết.
- Phân quyền: người viết bài chỉ có quyền Biên tập viên hoặc Tác giả.
- Tài liệu hướng dẫn ngắn bằng tiếng Việt, kèm video thao tác.

## Khi nào WordPress không phải lựa chọn tốt

- Cần tốc độ rất cao và giao diện, chức năng hoàn toàn riêng.
- Cần tích hợp sâu với hệ thống nội bộ, CRM, ứng dụng di động.
- Không có ai bảo trì cập nhật định kỳ.

Khi đó xem [so sánh Next.js và WordPress](/bai-viet/nextjs-hay-wordpress-cho-website-doanh-nghiep/).

[Dịch vụ thiết kế website WordPress của Tấn Phát Digital](https://tanphatdigital.com/vi/services/thiet-ke-website-wordpress) cấu hình SEO, tốc độ, bảo mật theo đúng các bước trên và bàn giao kèm hướng dẫn quản trị. Sau bàn giao, website có thể được theo dõi trong [gói bảo trì](/bai-viet/bao-tri-va-cham-soc-website-khac-nhau/).

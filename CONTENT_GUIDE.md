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

## 5. Bản đồ cụm từ khóa và các trường hợp cần phủ

Mỗi nhóm từ khóa có một bài trụ (pillar) và các bài vệ tinh phủ đủ các "case" mà người tìm kiếm có thể gặp: định nghĩa, chi phí, quy trình, so sánh, chọn đơn vị, theo ngành, sai lầm, đo lường. Khi chọn chủ đề mới, **ưu tiên lấp ô còn trống (☐) trong bảng dưới**, rồi mới đến chủ đề dự trữ ở mục 6. Mỗi bài mới phải liên kết về bài trụ của cụm và ít nhất 2 bài cùng cụm. Không viết bài mới trùng ý định tìm kiếm với bài đã có (tránh ăn thịt từ khóa): kiểm tra `ls src/content/posts` trước.

### Cụm 1 — Thiết kế website chuẩn SEO (trụ: dich-vu-thiet-ke-website-chuan-seo)

| Case | Bài đã có | Còn trống |
|---|---|---|
| Định nghĩa, tiêu chí | tieu-chi-website-chuan-seo-checklist-nghiem-thu | |
| Chi phí | chi-phi-thiet-ke-website-gom-nhung-gi | ☐ Bảng giá thiết kế website theo loại (giới thiệu, bán hàng, landing) |
| Quy trình | quy-trinh-thiet-ke-website-chuan-seo | |
| Chọn đơn vị | chon-cong-ty-thiet-ke-website-uy-tin | ☐ Hợp đồng thiết kế website: điều khoản cần có |
| So sánh giải pháp | website-theo-mau-hay-theo-yeu-cau, nextjs-hay-wordpress-cho-website-doanh-nghiep, headless-cms-strapi-la-gi | ☐ Shopify, Haravan hay website riêng |
| Theo loại website | thiet-ke-website-gioi-thieu-cong-ty, thiet-ke-landing-page-chuyen-doi-cao, thiet-ke-website-thuong-mai-dien-tu-chuan-seo, thiet-ke-website-da-ngon-ngu-chuan-seo, thiet-ke-website-wordpress-chuan-seo | ☐ Website tuyển dụng (career page) |
| Theo ngành | bat-dong-san, nha-hang-quan-cafe, doanh-nghiep-dich-vu | ☐ Spa/thẩm mỹ viện ☐ Xây dựng/nhà thầu ☐ Khách sạn/homestay ☐ Du lịch/tour ☐ Sản xuất/xuất khẩu B2B ☐ Giáo dục/trường học ☐ Phòng khám ☐ Logistics |
| Làm lại, chuyển đổi | thiet-ke-lai-website-redesign, chuyen-website-cu-sang-moi-khong-mat-seo | |
| Sau ra mắt | bao-tri-va-cham-soc-website-khac-nhau, checklist-bao-tri-website-hang-thang, bao-mat-website-wordpress-12-viec-can-lam, dich-vu-toi-uu-toc-do-website, chon-hosting-vps | ☐ Tên miền .vn hay .com ☐ CDN có cần không |
| Trải nghiệm, chuyển đổi | ui-ux-tang-ty-le-chuyen-doi, thiet-ke-website-mobile-first, chatbot-ai-cho-website | ☐ Accessibility cho website doanh nghiệp ☐ Form liên hệ tăng chuyển đổi |
| Pháp lý | website-tuan-thu-luat-bao-ve-du-lieu-ca-nhan | ☐ Thông báo website với Bộ Công Thương |

### Cụm 2 — SEO tổng thể (trụ: dich-vu-seo-tong-the-gom-nhung-gi)

| Case | Bài đã có | Còn trống |
|---|---|---|
| Kỹ thuật | audit-seo-website, core-web-vitals, schema-markup, cau-truc-url-sitemap, da-thu-thap-du-lieu-chua-lap-chi-muc, seo-cho-nextjs, the-canonical-dung-dung-loi-thuong-gap, redirect-301-302-410-khi-nao-dung, seo-hinh-anh | ☐ JavaScript SEO ☐ Hreflang chi tiết |
| Nội dung | content-seo-pillar-cluster, viet-noi-dung-trang-dich-vu, toi-uu-title-meta, nghien-cuu-tu-khoa, internal-link-cau-truc-silo, cap-nhat-noi-dung-cu-content-refresh, keyword-cannibalization-an-thit-tu-khoa | ☐ Dùng AI viết nội dung SEO đúng cách |
| Uy tín | backlink-an-toan, eeat, digital-pr-cho-doanh-nghiep-nho | |
| Địa phương | seo-google-maps-google-business-profile, seo-nhieu-chi-nhanh | |
| Đo lường | thiet-lap-ga4, doc-bao-cao-hieu-suat-search-console, bao-cao-seo-hang-thang-gom-gi | |
| Chi phí, chọn đơn vị | chi-phi-dich-vu-seo, tu-lam-seo-hay-thue-ngoai | |
| Tình huống | seo-cho-website-moi-90-ngay-dau, mat-thu-hang-dot-ngot-chan-doan, google-cap-nhat-thuat-toan-lam-gi | |
| Thương mại điện tử | seo-trang-danh-muc-thuong-mai-dien-tu | |

### Cụm 3 — CRM doanh nghiệp (trụ: dich-vu-thiet-ke-crm-doanh-nghiep)

| Case | Bài đã có | Còn trống |
|---|---|---|
| Định nghĩa | crm-la-gi-khi-nao-doanh-nghiep-can | |
| Chức năng | cac-module-can-co-trong-crm, ai-agent-trong-crm | ☐ Quản lý hợp đồng và gia hạn trong CRM |
| Chi phí | chi-phi-xay-dung-crm-rieng | |
| Quy trình triển khai | quy-trinh-xay-dung-crm-doanh-nghiep, chuyen-du-lieu-khach-hang-tu-excel-sang-crm | ☐ Vì sao triển khai CRM thất bại và cách tránh |
| So sánh | crm-may-do-hay-crm-co-san | ☐ CRM mã nguồn mở có phù hợp DN Việt |
| Vận hành | quy-trinh-cham-soc-khach-hang-tren-crm, tich-hop-crm-zalo-oa-website-tong-dai, bao-mat-du-lieu-khach-hang-trong-crm, do-luong-hieu-qua-crm | ☐ Zalo ZNS tự động hóa chăm sóc ☐ Quản lý pipeline bán hàng B2B |
| Theo ngành | bat-dong-san, phan-phoi-b2b, nha-khoa, trung-tam-dao-tao, spa-tham-my-vien | ☐ Agency/dịch vụ marketing ☐ Xây dựng/nhà thầu ☐ Bảo hiểm/tài chính ☐ Du lịch ☐ Showroom ô tô, nội thất |
| Mở rộng | phan-mem-quan-ly-noi-bo-web-app | ☐ Cổng khách hàng (client portal) |

### Cụm 4 — Dashboard doanh nghiệp (trụ: dich-vu-thiet-ke-dashboard-doanh-nghiep)

| Case | Bài đã có | Còn trống |
|---|---|---|
| Định nghĩa, phân loại | dashboard-la-gi-cac-loai-dashboard | ☐ KPI là gì, cách chọn KPI cho từng phòng ban |
| Chi phí | chi-phi-thiet-ke-dashboard | |
| Công cụ | dashboard-may-do-hay-power-bi-looker-studio, huong-dan-looker-studio-cho-doanh-nghiep | ☐ Power BI cho doanh nghiệp nhỏ ☐ Dashboard bằng Google Sheets |
| Dữ liệu | kien-truc-du-lieu-cho-dashboard, tu-bao-cao-excel-den-dashboard-tu-dong | ☐ Từ điển chỉ số (data dictionary) |
| Thiết kế | nguyen-tac-thiet-ke-dashboard-de-doc | |
| Theo phòng ban | dieu-hanh, ban-hang, marketing, tai-chinh, nhan-su, van-hanh-kho | ☐ Chăm sóc khách hàng ☐ Sản xuất ☐ Dự án |
| Theo ngành | | ☐ Dashboard chuỗi bán lẻ, F&B ☐ Dashboard thương mại điện tử đa sàn |

### Cụm 5 — GEO, AI Search (trụ: dich-vu-geo-tong-the-2027)

| Case | Bài đã có | Còn trống |
|---|---|---|
| Định nghĩa | geo-la-gi-khac-seo-the-nao, aeo-geo-seo-khac-nhau-the-nao | |
| Theo nền tảng | ai-overviews-ai-mode, toi-uu-hien-thi-tren-chatgpt-perplexity | ☐ Bing Webmaster Tools, IndexNow cho Copilot |
| Kỹ thuật | quan-ly-bot-ai-robots-txt, llms-txt, thuc-the-thuong-hieu | ☐ Schema cho AI Search |
| Nội dung | viet-noi-dung-de-ai-trich-dan, video-cho-seo-va-geo | ☐ Nội dung so sánh và AI ☐ FAQ tối ưu cho AI |
| Uy tín | bao-ve-uy-tin-thuong-hieu-tren-ai | ☐ Đánh giá khách hàng và AI |
| Đo lường | do-luong-hieu-qua-geo, checklist-geo-2027 | ☐ Thiết lập nhóm kênh AI trong GA4 (hướng dẫn từng bước) |
| Chi phí, chọn đơn vị | | ☐ Chi phí dịch vụ GEO, cách đánh giá đơn vị GEO |
| Theo ngành | geo-cho-thuong-mai-dien-tu, geo-cho-doanh-nghiep-dia-phuong | ☐ GEO cho B2B ☐ GEO cho y tế, giáo dục (YMYL) |

**Thứ tự ưu tiên lấp ô ☐ (theo đợt 14 bài):**
1. SEO: chi phí, kỹ thuật, nội dung, đo lường (đợt 14–20/01/2027, đã viết; còn JavaScript SEO, hreflang, AI viết nội dung).
2. GEO: chi phí dịch vụ GEO, nhóm kênh AI trong GA4, Bing/IndexNow, schema cho AI, FAQ cho AI, nội dung so sánh, GEO cho B2B, GEO cho YMYL, đánh giá khách hàng và AI.
3. Website theo ngành: spa, xây dựng, khách sạn, du lịch, sản xuất/xuất khẩu B2B, phòng khám, giáo dục, logistics; cộng hợp đồng thiết kế website, bảng giá theo loại website.
4. CRM/Dashboard: CRM cho agency, xây dựng; cổng khách hàng; hợp đồng và gia hạn; Zalo ZNS; triển khai CRM thất bại; KPI theo phòng ban; dashboard bán lẻ/F&B, đa sàn, chăm sóc khách hàng, sản xuất.
5. Phần còn lại của bảng, rồi mục 6.

Khi viết xong một bài lấp ô ☐, sửa bảng này: chuyển slug sang cột "Bài đã có" trong cùng commit.

## 6. Chủ đề dự trữ (ngoài bản đồ cụm, dùng khi các ô ☐ đã hết)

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
- CRM cho công ty xây dựng, nhà thầu
- Cổng khách hàng (client portal) cho doanh nghiệp dịch vụ
- Quản lý hợp đồng và gia hạn trong CRM
- Tự động hóa tin nhắn Zalo ZNS cho chăm sóc khách hàng
- Dashboard sản xuất
- Dashboard chăm sóc khách hàng

**GEO & AI Search**
- Nội dung so sánh và AI Search
- GEO cho doanh nghiệp B2B
- Câu hỏi thường gặp (FAQ) tối ưu cho AI

## 7. Dữ liệu thật của Tấn Phát Digital được phép dùng trong bài

Ưu tiên dùng các dữ liệu sau thay cho ví dụ giả định (ghi rõ là dự án, số liệu của Tấn Phát Digital, kèm link nguồn trên tanphatdigital.com). Không bịa thêm khách hàng, số liệu ngoài danh sách này.

- Bảng giá website (từ): Cơ bản 5 triệu (1–5 trang), Chuyên nghiệp 12 triệu (5–15 trang), Thương mại điện tử 25 triệu, Giải pháp doanh nghiệp 50 triệu; bảo hành 12 tháng, miễn phí tên miền năm đầu, bàn giao mã nguồn. Nguồn: trang chủ.
- SEO tổng thể/tháng: 12 / 25 / 50 triệu (30 / 50–100 / 200+ từ khóa; 5 / 10–15 / 30+ bài). Không cam kết thứ hạng. Nguồn: /vi/services/dich-vu-seo-tong-the.
- Kết quả SEO công bố: Amor Spa (2 tháng, top 3 "spa quận 1 uy tín", 150+ đặt lịch/tháng); Vạn Phúc City (4 tháng, +350% traffic tự nhiên, +200% đăng ký tư vấn); Yarraland Group (3 tháng, +120% traffic, +40% tỉ lệ gửi form).
- GEO (website tanphatdigital.com, 03–30/11/2026): 7.790 lượt nhấp, 270.000 hiển thị từ AI Overviews/AI Mode; CTR AI 2,9% so 2,4% toàn site; gần 10% tổng lượt nhấp. Nguồn: /vi/services/dich-vu-geo.
- Dịch vụ Excel/dashboard: từ 15 triệu.
- Dự án (tên, ngành, thời gian): CRM SmartLink POS (12 tuần, 7 vai trò × 5 thao tác); CRM Xuyên Việt Group (16 tuần, 17 phân hệ, lãi lỗ thời gian thực); PSY Việt Nam (12 tuần); Mavis (8 tuần); Floria Garden (10 tuần, tư vấn hoa bằng AI, quản lý kho); SellKit (16 tuần, thanh toán Sepay/Momo tự động); Bo Dệt An Dương (5 tuần, song ngữ, 95 mẫu); Phó Võ Tech (6 tuần); Kim Hải (4 tuần, đặt lịch, công cụ chẩn đoán); The56 Cellar (8 tuần, song ngữ); CUP CUP Bakery (8 tuần, VNPAY/Momo); RealFruits (6 tuần); Amor Spa (6 tuần, đặt lịch); Ruby Spa (5 tuần); SGI Dental (2 tuần); EchoMedi (12 tuần, TMĐT thiết bị y tế); BYD Long Biên (5 tuần, đặt lái thử); Meratech, Socalrise, DZUS (nền tảng học trực tuyến 10–14 tuần); Vạn Phúc City (2 tuần) và Vạn Phúc City cho thuê (7 tuần, 360°). Nguồn: /vi/projects/featured.
- Quy trình phần mềm 6 bước: khảo sát miễn phí → chốt phạm vi, báo giá cố định → duyệt UX/UI → phát triển theo giai đoạn → nghiệm thu → bảo hành, bảo trì.

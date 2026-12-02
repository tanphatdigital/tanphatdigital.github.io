---
title: "Chuyển website cũ sang website mới mà không mất thứ hạng SEO"
description: "Checklist di chuyển website (đổi nền tảng, đổi giao diện, đổi tên miền) giữ nguyên thứ hạng: lập bản đồ URL, redirect 301, giữ nội dung, kiểm tra sau ra mắt."
pubDate: 2026-12-17
category: seo
tags: ["Di chuyển website", "Redirect 301", "Thiết kế website chuẩn SEO"]
service: web
cover: { id: 205316, slug: "silver-imac-near-white-ceramic-kettle-205316", alt: "Máy tính iMac trên bàn làm việc" }
faq:
  - q: "Sau khi chuyển website, traffic giảm bao lâu thì hồi phục?"
    a: "Nếu làm đúng, thường dao động nhẹ trong 2–6 tuần rồi ổn định. Traffic giảm mạnh và kéo dài thường do thiếu redirect, mất nội dung hoặc lỗi kỹ thuật chặn index."
  - q: "Redirect 301 cần giữ bao lâu?"
    a: "Tối thiểu một năm, tốt nhất là giữ vĩnh viễn, vì backlink cũ từ website khác vẫn trỏ về URL cũ."
  - q: "Có nên đổi tên miền cùng lúc với làm website mới?"
    a: "Nên tránh nếu có thể. Làm từng thay đổi một giúp dễ xác định nguyên nhân nếu thứ hạng giảm."
---

Làm website mới là lúc dễ mất traffic nhất. Chúng tôi từng nhận nhiều ca website mới đẹp hơn, nhanh hơn, nhưng traffic tự nhiên giảm một nửa sau khi ra mắt. Nguyên nhân gần như luôn giống nhau: **URL cũ không được chuyển hướng**, hoặc nội dung đang xếp hạng bị bỏ đi trong lúc thiết kế lại.

## Ba loại di chuyển và mức rủi ro

| Loại thay đổi | Ví dụ | Rủi ro |
|---|---|---|
| Đổi giao diện, giữ URL | Thiết kế lại trên cùng WordPress | Thấp |
| Đổi nền tảng, đổi URL | WordPress sang Next.js, cấu trúc URL mới | Trung bình đến cao |
| Đổi tên miền | `.com` sang `.vn`, đổi thương hiệu | Cao |

Càng nhiều thay đổi cùng lúc, càng khó tìm nguyên nhân khi có sự cố.

## Giai đoạn 1: Trước khi thiết kế

**Thu thập toàn bộ URL đang có.** Kết hợp nhiều nguồn vì không nguồn nào đầy đủ:

- Sitemap XML hiện tại.
- Công cụ crawl (Screaming Frog bản miễn phí đến 500 URL).
- Search Console: báo cáo Trang và báo cáo Hiệu suất (trang có lượt hiển thị).
- Google Analytics: trang có lượt truy cập 12 tháng gần nhất.
- Trang có backlink từ website khác.

**Đánh dấu trang quan trọng:** trang có traffic, có thứ hạng, có backlink, có chuyển đổi. Những trang này phải được giữ nội dung trên website mới, không được tóm gọn hay bỏ đi.

## Giai đoạn 2: Lập bản đồ chuyển hướng

Tạo bảng 1-1: mỗi URL cũ trỏ đến URL mới **có nội dung tương ứng nhất**.

| URL cũ | URL mới | Ghi chú |
|---|---|---|
| /?p=123 | /bai-viet/huong-dan-x/ | Bài viết giữ nguyên nội dung |
| /dich-vu.html | /dich-vu/ | |
| /san-pham-cu-ngung-ban/ | /danh-muc-lien-quan/ | Sản phẩm ngừng bán → danh mục gần nhất |

Nguyên tắc:

- **Không redirect tất cả về trang chủ.** Google thường coi đó là soft 404, giá trị của trang cũ bị mất.
- **Tránh chuỗi redirect** (A → B → C). Trỏ thẳng A → C.
- Trang thật sự không còn giá trị và không có backlink thì có thể để trả về 404 hoặc 410.

## Giai đoạn 3: Trên website mới (staging)

- Giữ nguyên hoặc cải thiện nội dung các trang quan trọng: tiêu đề, heading, đoạn văn, ảnh, FAQ.
- Chuyển title và meta description từ website cũ, chỉnh lại nếu cần.
- Cập nhật **liên kết nội bộ** trỏ thẳng đến URL mới, không dựa vào redirect.
- Cài redirect 301 ở tầng server hoặc cấu hình framework (với Next.js là `redirects` trong `next.config`).
- Chặn index môi trường staging bằng mật khẩu hoặc `noindex`.

## Giai đoạn 4: Ngày ra mắt

1. Gỡ chặn index, kiểm tra `robots.txt` không còn `Disallow: /`. Đây là lỗi gây mất traffic phổ biến bậc nhất.
2. Kiểm tra mẫu 20–50 URL cũ quan trọng: có trả về 301 đến đúng URL mới không.
3. Gửi sitemap mới trong Search Console.
4. Nếu đổi tên miền: dùng công cụ **Thay đổi địa chỉ** trong Search Console.
5. Kiểm tra Analytics vẫn ghi nhận dữ liệu.

## Giai đoạn 5: 30–90 ngày sau

- Theo dõi báo cáo **Trang** trong Search Console: lỗi 404, lỗi chuyển hướng, trang bị loại trừ.
- So sánh lượt nhấp theo trang trước và sau. Trang nào giảm mạnh thì kiểm tra redirect và nội dung trước.
- Crawl lại website mới để tìm link hỏng còn sót.

Nếu thấy nhiều URL rơi vào trạng thái chưa lập chỉ mục, xem bài [xử lý lỗi "Đã thu thập dữ liệu – chưa lập chỉ mục"](/bai-viet/da-thu-thap-du-lieu-chua-lap-chi-muc/).

## Ai chịu trách nhiệm phần này?

Hãy hỏi rõ đơn vị thiết kế: **redirect 301 và chuyển nội dung có nằm trong phạm vi báo giá không**. Nhiều báo giá rẻ không có, và doanh nghiệp chỉ phát hiện khi traffic đã giảm. Xem thêm [chi phí thiết kế website gồm những gì](/bai-viet/chi-phi-thiet-ke-website-gom-nhung-gi/).

Với các dự án làm lại website, [Tấn Phát Digital](https://tanphatdigital.com/vi/services/dich-vu-thiet-ke-website-tai-ho-chi-minh) lập bản đồ URL ngay từ bước khảo sát và theo dõi Search Console 30 ngày sau ra mắt. Nếu website của bạn đã chuyển và đang mất traffic, [dịch vụ SEO website](https://tanphatdigital.com/vi/services/seo-website) có thể audit và khôi phục.

---
title: "Checklist bảo trì website hằng tháng cho doanh nghiệp"
description: "Danh sách việc cần làm mỗi tháng để website doanh nghiệp an toàn, nhanh và không mất thứ hạng: sao lưu, cập nhật, bảo mật, tốc độ, SEO kỹ thuật và nội dung."
pubDate: 2026-12-03
category: cong-nghe-web
tags: ["Bảo trì website", "Bảo mật", "Vận hành website"]
service: maintain
cover: { id: 577195, slug: "turned-on-laptop-computer-577195", alt: "Laptop mở trên bàn làm việc khi bảo trì website" }
faq:
  - q: "Website ít cập nhật nội dung có cần bảo trì không?"
    a: "Có. Mã nguồn, plugin, máy chủ và chứng chỉ SSL vẫn cần cập nhật. Website bỏ mặc lâu ngày là mục tiêu dễ bị tấn công nhất."
  - q: "Bảo trì website mất bao nhiêu thời gian mỗi tháng?"
    a: "Với website doanh nghiệp thông thường, khoảng 2–6 giờ mỗi tháng nếu có quy trình rõ ràng và công cụ giám sát tự động."
  - q: "Website Next.js có cần bảo trì như WordPress không?"
    a: "Ít việc hơn nhưng vẫn cần: cập nhật thư viện có lỗ hổng, cập nhật CMS, server, sao lưu cơ sở dữ liệu và theo dõi Search Console."
---

Website không phải làm một lần là xong. Mỗi tháng có thư viện mới vá lỗ hổng, plugin cập nhật, chứng chỉ sắp hết hạn, trang bị lỗi 404 do ai đó đổi đường dẫn. Dưới đây là checklist chúng tôi dùng khi bảo trì website cho khách hàng. Bạn có thể in ra và tự làm.

## 1. Sao lưu (làm trước mọi việc khác)

- [ ] Kiểm tra bản sao lưu tự động hằng ngày vẫn chạy và **có file thật**.
- [ ] Sao lưu thủ công đầy đủ (mã nguồn + cơ sở dữ liệu + thư mục upload) trước khi cập nhật.
- [ ] Bản sao lưu được lưu **ở nơi khác server chính**: cloud storage hoặc server dự phòng.
- [ ] Mỗi quý, **thử khôi phục** một bản sao lưu lên môi trường thử. Bản sao lưu chưa từng được thử khôi phục thì chưa chắc dùng được.

## 2. Cập nhật phần mềm

- [ ] Cập nhật lõi CMS (WordPress, Strapi) lên bản ổn định mới nhất.
- [ ] Cập nhật plugin, theme. Đọc changelog với bản cập nhật lớn.
- [ ] Với website code riêng: chạy `npm audit` (hoặc công cụ tương đương), cập nhật thư viện có lỗ hổng.
- [ ] Cập nhật phiên bản PHP hoặc Node.js khi phiên bản hiện tại sắp hết hạn hỗ trợ.
- [ ] Cập nhật trên **môi trường thử (staging)** trước, kiểm tra xong mới đưa lên website thật.

## 3. Bảo mật

- [ ] Xóa tài khoản quản trị không còn dùng (nhân viên đã nghỉ, đối tác cũ).
- [ ] Xóa plugin, theme đã tắt. Plugin tắt nhưng còn file vẫn có thể bị khai thác.
- [ ] Kiểm tra nhật ký đăng nhập bất thường.
- [ ] Quét mã độc, kiểm tra file lạ trong thư mục upload.
- [ ] Kiểm tra chứng chỉ SSL còn hạn và tự gia hạn đúng.
- [ ] Đảm bảo xác thực 2 lớp đang bật cho tài khoản quản trị.

Với WordPress, xem danh sách chi tiết trong bài [12 việc cần làm để bảo mật website WordPress](/bai-viet/bao-mat-website-wordpress-12-viec-can-lam/).

## 4. Tốc độ và uptime

- [ ] Xem báo cáo uptime: tháng qua website có bị sập lần nào không, kéo dài bao lâu.
- [ ] Kiểm tra báo cáo **Core Web Vitals** trong Search Console, so với tháng trước.
- [ ] Chạy PageSpeed Insights cho trang chủ và 2–3 trang quan trọng nhất.
- [ ] Kiểm tra dung lượng ổ đĩa, RAM của server, kích thước cơ sở dữ liệu.
- [ ] Dọn bản nháp cũ, revision, dữ liệu rác, log quá hạn.

Nếu chỉ số tụt, xem cách xử lý trong bài [Core Web Vitals](/bai-viet/core-web-vitals-do-va-toi-uu/).

## 5. SEO kỹ thuật

- [ ] Mở **Search Console → Trang**: số trang được lập chỉ mục có giảm bất thường không?
- [ ] Kiểm tra lỗi 404, lỗi server (5xx), chuyển hướng lỗi.
- [ ] Sitemap vẫn được Google đọc thành công, không chứa URL lỗi.
- [ ] Kiểm tra thông báo **Tác vụ thủ công** và **Vấn đề bảo mật** (mong đợi: không có gì).
- [ ] Xem truy vấn và trang có lượt nhấp giảm mạnh so với tháng trước.

## 6. Chức năng và chuyển đổi

- [ ] **Gửi thử form liên hệ** và kiểm tra email có về hộp thư không. Đây là lỗi âm thầm gây mất khách nhiều nhất.
- [ ] Kiểm tra nút gọi, nút Zalo, chat trên di động.
- [ ] Với website bán hàng: đặt thử một đơn, kiểm tra thanh toán và email xác nhận.
- [ ] Kiểm tra mã theo dõi (Google Analytics, Tag Manager, pixel) vẫn ghi nhận dữ liệu.

## 7. Nội dung

- [ ] Cập nhật thông tin đã cũ: giá, khuyến mãi hết hạn, giờ làm việc, số điện thoại.
- [ ] Rà lại 1–2 bài viết cũ có traffic để bổ sung thông tin mới và ngày cập nhật.
- [ ] Kiểm tra liên kết ngoài bị hỏng.

## 8. Báo cáo

Cuối tháng, ghi lại ngắn gọn: đã cập nhật gì, phát hiện vấn đề gì, chỉ số traffic và chuyển đổi so với tháng trước. Báo cáo đều đặn giúp phát hiện xu hướng xấu trước khi nó thành sự cố.

## Tự làm hay thuê ngoài?

Checklist trên mất khoảng 2–6 giờ mỗi tháng nếu bạn quen tay. Nếu doanh nghiệp không có người phụ trách kỹ thuật, hoặc website là kênh bán hàng chính, thuê đơn vị bảo trì thường rẻ hơn chi phí của một lần website bị hack hoặc mất dữ liệu. [Dịch vụ bảo trì website của Tấn Phát Digital](https://tanphatdigital.com/vi/services/dich-vu-bao-tri-website-tai-ho-chi-minh) thực hiện đúng checklist này mỗi tháng và gửi báo cáo cho doanh nghiệp.

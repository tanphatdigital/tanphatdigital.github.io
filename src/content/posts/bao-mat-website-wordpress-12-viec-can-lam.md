---
title: "Bảo mật website WordPress: 12 việc cần làm ngay"
description: "12 biện pháp bảo mật WordPress xếp theo mức độ ưu tiên: cập nhật, tài khoản, xác thực 2 lớp, phân quyền file, tường lửa, sao lưu và cách xử lý khi website bị hack."
pubDate: 2026-12-03
category: cong-nghe-web
tags: ["WordPress", "Bảo mật", "Bảo trì website"]
service: maintain
cover: { id: 1102797, slug: "programming-codes-screengrab-1102797", alt: "Đoạn mã nguồn trên màn hình máy tính" }
faq:
  - q: "Website nhỏ có bị hacker nhắm tới không?"
    a: "Có. Phần lớn cuộc tấn công WordPress là tự động: bot quét hàng loạt website tìm plugin có lỗ hổng, không phân biệt website lớn hay nhỏ."
  - q: "Cài một plugin bảo mật là đủ chưa?"
    a: "Chưa. Plugin bảo mật hữu ích nhưng không thay thế được việc cập nhật thường xuyên, mật khẩu mạnh, xác thực 2 lớp và sao lưu ngoài server."
  - q: "Website bị hack thì làm gì đầu tiên?"
    a: "Đưa website về chế độ bảo trì, đổi toàn bộ mật khẩu (quản trị, hosting, cơ sở dữ liệu), xác định thời điểm bị nhiễm, rồi khôi phục từ bản sao lưu sạch trước thời điểm đó và vá lỗ hổng."
---

WordPress là nền tảng website phổ biến nhất thế giới, và cũng vì thế mà bị tấn công nhiều nhất. Tin tốt là phần lớn sự cố chúng tôi xử lý đều có thể phòng tránh bằng những việc cơ bản. Dưới đây là 12 việc, xếp theo thứ tự ưu tiên.

## Nhóm 1: Bắt buộc (làm ngay hôm nay)

### 1. Cập nhật lõi, plugin và theme

Lỗ hổng trong plugin là nguyên nhân hàng đầu khiến website WordPress bị xâm nhập. Khi một lỗ hổng được công bố, bot bắt đầu quét hàng loạt website chỉ sau vài giờ hoặc vài ngày.

- Bật tự động cập nhật cho bản vá bảo mật nhỏ.
- Với bản cập nhật lớn, thử trên môi trường staging trước.
- Ưu tiên plugin còn được tác giả phát triển. Plugin đã bị bỏ rơi trên 1 năm nên tìm thay thế.

### 2. Xóa plugin và theme không dùng

Plugin đã **tắt** vẫn còn file trên server và vẫn có thể bị khai thác. Chỉ giữ một theme dự phòng mặc định, xóa phần còn lại.

### 3. Sao lưu tự động, lưu ngoài server

Sao lưu hằng ngày cả file lẫn cơ sở dữ liệu, lưu ở nơi khác server chính, giữ ít nhất 14–30 bản. Nếu bản sao lưu nằm cùng server với website, khi server bị chiếm quyền thì bản sao lưu cũng mất.

### 4. Mật khẩu mạnh và xác thực 2 lớp

- Mỗi tài khoản quản trị dùng mật khẩu riêng, dài, lưu trong trình quản lý mật khẩu.
- Bật xác thực 2 lớp (2FA) cho mọi tài khoản có quyền Quản trị viên và Biên tập viên.
- Không dùng tên đăng nhập `admin`.

## Nhóm 2: Quan trọng (làm trong tuần)

### 5. Phân quyền người dùng tối thiểu

Người viết bài chỉ cần vai trò **Tác giả** hoặc **Cộng tác viên**, không cần Quản trị viên. Rà danh sách người dùng định kỳ, xóa tài khoản của nhân viên đã nghỉ và đối tác cũ.

### 6. Giới hạn đăng nhập sai

Chặn tạm thời IP đăng nhập sai nhiều lần để chống dò mật khẩu. Có thể đổi đường dẫn trang đăng nhập để giảm lưu lượng bot, nhưng đừng coi đó là biện pháp bảo mật chính.

### 7. Tường lửa ứng dụng web (WAF)

WAF chặn các yêu cầu độc hại trước khi chúng tới website. Có hai dạng: WAF ở tầng DNS/CDN như Cloudflare, hoặc plugin như Wordfence. WAF ở tầng CDN còn giúp giảm tải cho server.

### 8. HTTPS và các header bảo mật

- Toàn bộ website chạy HTTPS, chuyển hướng 301 từ HTTP.
- Thêm các header: `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options` (hoặc `frame-ancestors` trong CSP), `Referrer-Policy`.

## Nhóm 3: Tăng cường (làm khi có kỹ thuật viên)

### 9. Tắt sửa file trong trang quản trị

Thêm vào `wp-config.php`:

```php
define( 'DISALLOW_FILE_EDIT', true );
```

Nếu kẻ xấu chiếm được tài khoản quản trị, họ không thể chèn mã độc trực tiếp qua trình sửa theme và plugin.

### 10. Phân quyền file và thư mục đúng chuẩn

- Thư mục: `755`, file: `644`, `wp-config.php`: `600` hoặc `640`.
- Chặn thực thi PHP trong thư mục `wp-content/uploads`.

### 11. Tắt XML-RPC nếu không dùng

`xmlrpc.php` thường bị lợi dụng để dò mật khẩu hàng loạt. Nếu website không dùng app WordPress di động hay Jetpack, hãy chặn nó.

### 12. Giám sát và nhận cảnh báo

- Giám sát uptime để biết ngay khi website sập.
- Nhận cảnh báo khi có file lõi bị thay đổi hoặc có tài khoản quản trị mới.
- Theo dõi mục **Vấn đề bảo mật** trong Google Search Console. Google sẽ báo nếu phát hiện mã độc hoặc nội dung bị chèn.

## Dấu hiệu website đã bị hack

- Google hiển thị cảnh báo "Trang web này có thể đã bị tấn công".
- Kết quả tìm kiếm của website xuất hiện tiêu đề lạ (cờ bạc, thuốc, tiếng Nhật, tiếng Trung).
- Website chuyển hướng sang trang lạ, **thường chỉ khi truy cập từ Google hoặc trên di động**, nên chủ website khó tự phát hiện.
- Xuất hiện tài khoản quản trị lạ, file PHP lạ trong thư mục uploads.
- Hosting báo website gửi spam hoặc dùng tài nguyên bất thường.

## Xử lý khi bị hack

1. Bật chế độ bảo trì, đổi toàn bộ mật khẩu: WordPress, hosting, FTP/SSH, cơ sở dữ liệu.
2. Xác định thời điểm bị nhiễm qua log và thời gian sửa đổi file.
3. Khôi phục từ bản sao lưu sạch, hoặc làm sạch thủ công nếu không có bản sao lưu phù hợp.
4. Vá lỗ hổng gốc. Nếu không vá, website sẽ bị nhiễm lại.
5. Gửi yêu cầu xem xét lại trong Search Console nếu Google đã gắn cảnh báo.

## Bảo mật là việc định kỳ

12 việc trên không làm một lần là xong. Cập nhật, rà tài khoản, kiểm tra sao lưu cần lặp lại mỗi tháng. Xem quy trình đầy đủ trong [checklist bảo trì website hằng tháng](/bai-viet/checklist-bao-tri-website-hang-thang/). Nếu không có người phụ trách kỹ thuật, [dịch vụ bảo trì website](https://tanphatdigital.com/vi/services/dich-vu-bao-tri-website-tai-ho-chi-minh) của Tấn Phát Digital đảm nhận toàn bộ các việc này và báo cáo hằng tháng.

Nếu website WordPress của bạn cũ, nặng plugin và thường xuyên gặp sự cố, có thể đã đến lúc cân nhắc nền tảng khác. Tham khảo [so sánh Next.js và WordPress](/bai-viet/nextjs-hay-wordpress-cho-website-doanh-nghiep/).

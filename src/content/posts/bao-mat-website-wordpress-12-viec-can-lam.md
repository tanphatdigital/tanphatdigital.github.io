---
title: "Bảo mật website WordPress: 12 việc cần làm và cách xử lý khi bị hack"
description: "12 việc bảo mật WordPress theo mức ưu tiên: cập nhật, tài khoản, xác thực hai lớp, plugin, quyền file, tường lửa, sao lưu, giám sát, kèm dấu hiệu bị hack và quy trình xử lý sự cố."
pubDate: 2026-12-03
category: cong-nghe-web
tags: ["WordPress", "Bảo mật website", "Bảo trì"]
mainKeyword: "bảo mật website WordPress"
secondaryKeywords: ["website WordPress bị hack", "bảo mật WordPress", "plugin bảo mật WordPress", "xử lý mã độc WordPress", "tăng cường bảo mật website", "website bị chèn link lạ"]
service: maintain
cover: { id: 1102797, slug: "programming-codes-screengrab-1102797", alt: "Đoạn mã nguồn trên màn hình máy tính" }
faq:
  - q: "WordPress có kém bảo mật không?"
    a: "Lõi WordPress được duy trì và vá lỗi tích cực. Phần lớn sự cố đến từ plugin, theme lỗi thời hoặc không rõ nguồn gốc, mật khẩu yếu và hosting kém. Cấu hình và bảo trì đúng thì WordPress an toàn ở mức phù hợp cho website doanh nghiệp."
  - q: "Cài plugin bảo mật là đủ chưa?"
    a: "Chưa. Plugin bảo mật giúp tường lửa, quét mã độc, giới hạn đăng nhập, nhưng không thay thế cập nhật đều đặn, mật khẩu mạnh, sao lưu tách biệt và hosting tốt."
  - q: "Website bị Google cảnh báo nguy hiểm thì làm sao gỡ?"
    a: "Làm sạch hoàn toàn mã độc, vá nguyên nhân, kiểm tra mục Vấn đề bảo mật trong Search Console, rồi gửi yêu cầu xem xét lại. Google sẽ kiểm tra và gỡ cảnh báo nếu website đã sạch."
  - q: "Dùng theme, plugin bản crack có sao không?"
    a: "Rất rủi ro. Bản crack thường bị chèn mã độc, cửa hậu, không nhận được bản vá bảo mật. Đây là một trong những nguyên nhân phổ biến khiến website bị hack."
---

WordPress vận hành một phần rất lớn website trên thế giới, nên cũng là mục tiêu phổ biến của các công cụ tấn công tự động. Những công cụ này không chọn website lớn hay nhỏ, chúng quét hàng loạt để tìm plugin lỗi thời, mật khẩu yếu, cấu hình sai. Website doanh nghiệp nhỏ bị hack thường không phải vì ai đó nhắm vào, mà vì có lỗ hổng bị quét trúng.

Bài này liệt kê 12 việc **bảo mật website WordPress** theo thứ tự ưu tiên, dấu hiệu nhận biết website bị hack và quy trình xử lý khi có sự cố.

## Hậu quả của website bị hack

- Bị chèn liên kết, trang spam (cờ bạc, thuốc, hàng giả) làm hỏng uy tín và SEO.
- Chuyển hướng khách sang website lừa đảo, đặc biệt khi truy cập từ Google trên điện thoại.
- Google, trình duyệt hiển thị cảnh báo "trang web nguy hiểm", traffic gần như về 0.
- Đánh cắp dữ liệu khách hàng từ form, đơn hàng.
- Dùng máy chủ để gửi thư rác, khiến email doanh nghiệp bị chặn.
- Mất dữ liệu nếu không có bản sao lưu sạch.

## 12 việc cần làm

### 1. Cập nhật lõi, theme, plugin đều đặn

Đây là việc quan trọng nhất. Phần lớn lỗ hổng bị khai thác là lỗ hổng **đã có bản vá** nhưng website chưa cập nhật.

- Bật tự động cập nhật cho bản vá bảo mật nhỏ của lõi WordPress.
- Cập nhật plugin, theme hằng tuần hoặc ngay khi có thông báo lỗ hổng nghiêm trọng.
- Website quan trọng (bán hàng): thử cập nhật lớn trên staging trước.
- Cập nhật phiên bản PHP được hỗ trợ.

### 2. Gỡ plugin, theme không dùng và không rõ nguồn gốc

- Gỡ hẳn (không chỉ tắt) plugin, theme không dùng; chỉ giữ một theme dự phòng mặc định.
- Thay plugin không còn được nhà phát triển cập nhật.
- **Không dùng bản crack, "nulled"**: nguồn mã độc, cửa hậu phổ biến.
- Chỉ cài từ kho chính thức hoặc nhà phát triển uy tín.

### 3. Tài khoản quản trị an toàn

- Mỗi người một tài khoản, không dùng chung.
- Không dùng tên đăng nhập "admin".
- Mật khẩu dài, duy nhất, quản lý bằng trình quản lý mật khẩu.
- Cấp quyền tối thiểu: người viết bài dùng vai trò Tác giả hoặc Biên tập viên, không phải Quản trị viên.
- Xóa tài khoản của nhân viên đã nghỉ, đơn vị cũ.

### 4. Bật xác thực hai lớp

Xác thực hai lớp (mã từ ứng dụng xác thực) cho mọi tài khoản quản trị. Mật khẩu bị lộ do lừa đảo hoặc dùng lại trên website khác vẫn không đủ để đăng nhập.

### 5. Bảo vệ trang đăng nhập

- Giới hạn số lần đăng nhập sai, khóa tạm thời.
- Có thể đổi đường dẫn đăng nhập mặc định để giảm tấn công dò mật khẩu tự động (biện pháp phụ, không thay thế các biện pháp khác).
- Giới hạn truy cập trang quản trị theo IP nếu đội ngũ làm việc từ địa điểm cố định.
- Tắt XML-RPC nếu không dùng ứng dụng hoặc dịch vụ cần đến nó.

### 6. Tường lửa ứng dụng web

Tường lửa (WAF) chặn các kiểu tấn công phổ biến trước khi đến WordPress: dò mật khẩu, khai thác lỗ hổng đã biết, bot độc hại. Có thể dùng ở tầng DNS/CDN, tầng máy chủ, hoặc plugin bảo mật. Tường lửa tầng CDN còn giảm tải cho máy chủ.

### 7. Sao lưu tách biệt và thử khôi phục

- Sao lưu tự động hằng ngày cả file và cơ sở dữ liệu.
- Lưu **ngoài máy chủ** (lưu trữ đám mây riêng), giữ nhiều phiên bản trong vài tuần.
- Thử khôi phục định kỳ.
- Khi bị hack, bản sao lưu sạch là cứu cánh nhanh nhất. Chỉ có bản sao lưu nằm cùng máy chủ thì có thể mất cả hai.

### 8. Quyền file và cấu hình

- Quyền thư mục 755, file 644, `wp-config.php` hạn chế hơn (ví dụ 640 hoặc 600 tùy máy chủ).
- Tắt chỉnh sửa file trong trang quản trị: thêm `define('DISALLOW_FILE_EDIT', true);` vào `wp-config.php`.
- Chặn thực thi PHP trong thư mục tải lên.
- Khóa bí mật (salt) trong `wp-config.php` là duy nhất, đổi sau sự cố.
- Không để file sao lưu, file cài đặt, `phpinfo` ở thư mục công khai.

### 9. HTTPS và tiêu đề bảo mật

- Chứng chỉ SSL, chuyển hướng toàn bộ HTTP sang HTTPS.
- Các tiêu đề bảo mật cơ bản: HSTS, X-Content-Type-Options, chính sách khung (chống nhúng trang vào website khác).

### 10. Hosting an toàn

- Nhà cung cấp cách ly tốt giữa các tài khoản (shared hosting).
- Phiên bản phần mềm máy chủ được cập nhật.
- Có quét mã độc, sao lưu, hỗ trợ khi sự cố.
- Không đặt nhiều website không ai quản lý chung một tài khoản hosting: một website bị hack có thể lây sang các website khác.

Xem [chọn hosting, VPS cho website doanh nghiệp](/bai-viet/chon-hosting-vps-cho-website-doanh-nghiep/).

### 11. Giám sát

- Giám sát uptime.
- Theo dõi thay đổi file lõi, file mới lạ.
- Nhật ký đăng nhập, thay đổi người dùng, cài plugin.
- Bật thông báo Search Console để nhận cảnh báo bảo mật từ Google.

### 12. Bảo vệ form và dữ liệu khách hàng

- Chống spam form bằng CAPTCHA không gây phiền hoặc kiểm tra phía máy chủ.
- Không lưu dữ liệu nhạy cảm không cần thiết trong cơ sở dữ liệu WordPress.
- Đẩy lead vào CRM an toàn, hạn chế lưu trùng lặp ở nhiều nơi.
- Cấu hình gửi email qua SMTP có xác thực, tên miền có SPF, DKIM, DMARC.

Với dữ liệu khách hàng, xem thêm [bảo mật dữ liệu khách hàng trong CRM](/bai-viet/bao-mat-du-lieu-khach-hang-trong-crm/).

## Bảng ưu tiên nhanh

| Mức | Việc | Công sức |
|---|---|---|
| Làm ngay | Cập nhật, gỡ plugin thừa và bản crack, mật khẩu mạnh, xác thực hai lớp, sao lưu ngoài máy chủ | Thấp |
| Trong tháng | Tường lửa, giới hạn đăng nhập, tắt sửa file, quyền file, giám sát uptime | Thấp–trung bình |
| Định kỳ | Rà tài khoản, thử khôi phục, quét mã độc, xem nhật ký | Thấp |
| Khi có điều kiện | Giới hạn IP trang quản trị, tiêu đề bảo mật nâng cao, staging cho cập nhật | Trung bình |

## Dấu hiệu website đã bị hack

- Kết quả Google hiển thị tiêu đề, mô tả lạ (tiếng nước ngoài, nội dung spam).
- Tìm `site:tenmien.com` thấy nhiều trang lạ bạn không tạo.
- Truy cập từ Google trên điện thoại bị chuyển sang website khác, nhưng gõ trực tiếp thì bình thường.
- Trình duyệt, Google cảnh báo website nguy hiểm.
- Search Console báo vấn đề bảo mật hoặc thao tác thủ công.
- Tài khoản quản trị lạ, plugin lạ.
- Website chậm bất thường, hosting báo tài nguyên tăng đột biến hoặc gửi nhiều email.
- File PHP lạ trong thư mục tải lên.

## Quy trình xử lý khi bị hack

1. **Giữ bình tĩnh, ghi lại hiện trạng:** chụp màn hình, ghi thời điểm phát hiện, dấu hiệu.
2. **Hạn chế thiệt hại:** bật chế độ bảo trì nếu website đang chuyển hướng khách sang trang độc hại.
3. **Đổi toàn bộ mật khẩu:** WordPress, hosting, FTP/SFTP, cơ sở dữ liệu, email; đổi khóa bí mật trong `wp-config.php`.
4. **Xác định phạm vi:** file bị sửa, file lạ, tài khoản lạ, bản ghi lạ trong cơ sở dữ liệu.
5. **Làm sạch:** khôi phục từ bản sao lưu sạch (trước thời điểm bị nhiễm) hoặc làm sạch thủ công; tải lại lõi WordPress, plugin, theme từ nguồn chính thức.
6. **Vá nguyên nhân:** cập nhật plugin có lỗ hổng, gỡ plugin crack, đóng lỗ hổng đã bị khai thác. Không vá thì sẽ bị lại.
7. **Kiểm tra lại:** quét mã độc, kiểm tra trang lạ, chuyển hướng trên điện thoại.
8. **Xử lý với Google:** gỡ trang spam khỏi chỉ mục (trả 404/410, dùng công cụ Xóa URL tạm thời nếu cần), gửi yêu cầu xem xét lại trong mục Vấn đề bảo mật.
9. **Thông báo** nếu dữ liệu khách hàng có thể bị lộ, theo quy định về bảo vệ dữ liệu cá nhân.
10. **Rút kinh nghiệm:** bổ sung các biện pháp còn thiếu trong 12 việc ở trên.

Website bị hack nhiều lần, mã nguồn rối, không ai nắm rõ: cân nhắc dựng lại sạch và chuyển nội dung sang. Xem [chuyển website cũ sang mới không mất SEO](/bai-viet/chuyen-website-cu-sang-moi-khong-mat-seo/).

## Bảo mật WooCommerce và website có thanh toán

Website bán hàng có thêm rủi ro vì xử lý đơn hàng, thông tin khách và thanh toán:

- **Không lưu thông tin thẻ** trên website; dùng cổng thanh toán chuyển hướng hoặc nhúng của nhà cung cấp đạt chuẩn bảo mật thanh toán.
- **Cập nhật WooCommerce và tiện ích thanh toán** ưu tiên cao nhất, vì đây là mục tiêu tấn công hấp dẫn.
- **Giám sát đơn hàng bất thường:** nhiều đơn thử thẻ giá trị nhỏ liên tiếp là dấu hiệu bot dò thẻ, cần giới hạn tốc độ, thêm xác minh.
- **Hạn chế quyền xem đơn hàng** cho nhân viên theo nhu cầu.
- **Xóa tài khoản khách hàng giả** tạo hàng loạt bởi bot.
- **Kiểm tra mã lạ trên trang thanh toán:** một kiểu tấn công phổ biến là chèn JavaScript đánh cắp thông tin nhập ở trang thanh toán.

## Bảo mật khi làm việc với đơn vị bên ngoài

Nhiều sự cố đến từ quyền truy cập cấp cho freelancer, đơn vị cũ mà không thu hồi:

- Cấp tài khoản riêng cho đơn vị bên ngoài, có thời hạn, đúng quyền cần thiết.
- Không gửi mật khẩu quản trị, hosting qua tin nhắn; dùng tính năng chia sẻ của trình quản lý mật khẩu.
- Thu hồi quyền và đổi mật khẩu khi kết thúc hợp đồng.
- Tên miền, hosting, tài khoản quản trị cao nhất luôn thuộc doanh nghiệp.

## WordPress hay nền tảng khác về bảo mật

Website tạo trang tĩnh (ví dụ Next.js xuất trang tĩnh qua CDN) có bề mặt tấn công nhỏ hơn vì không có trang quản trị và plugin chạy trên cùng website công khai. Tuy nhiên CMS headless, API vẫn cần bảo trì. Chọn nền tảng không nên chỉ dựa vào bảo mật; WordPress được bảo trì tốt vẫn an toàn cho phần lớn doanh nghiệp. Xem [Next.js hay WordPress](/bai-viet/nextjs-hay-wordpress-cho-website-doanh-nghiep/).

## Checklist tự kiểm tra 10 phút

- [ ] Không còn bản cập nhật nào đang chờ trong trang quản trị.
- [ ] Không có plugin, theme không dùng hoặc bản crack.
- [ ] Không có tài khoản "admin", tài khoản lạ, tài khoản nhân viên cũ.
- [ ] Tài khoản quản trị đã bật xác thực hai lớp.
- [ ] Có bản sao lưu ngoài máy chủ trong 24 giờ qua.
- [ ] Đã tắt chỉnh sửa file trong trang quản trị.
- [ ] Có tường lửa và giới hạn đăng nhập.
- [ ] Search Console không có cảnh báo bảo mật.
- [ ] `site:tenmien.com` không có trang lạ.
- [ ] Website dùng HTTPS toàn bộ.

## Làm cùng Tấn Phát Digital

[Dịch vụ bảo trì website của Tấn Phát Digital](https://tanphatdigital.com/vi/services/dich-vu-bao-tri-website-tai-ho-chi-minh) thực hiện 12 việc trên theo định kỳ, sao lưu tách biệt, giám sát và xử lý sự cố, kèm báo cáo hằng tháng. Nếu website đang có dấu hiệu bị hack, chúng tôi hỗ trợ làm sạch, vá lỗ hổng và gỡ cảnh báo Google. Xem [checklist bảo trì website hằng tháng](/bai-viet/checklist-bao-tri-website-hang-thang/) và [thiết kế website WordPress chuẩn SEO](/bai-viet/thiet-ke-website-wordpress-chuan-seo/).

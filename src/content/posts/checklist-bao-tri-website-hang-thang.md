---
title: "Checklist bảo trì website hằng tháng: 40 việc giữ website an toàn, nhanh và đúng chuẩn SEO"
description: "Checklist bảo trì website theo tuần, tháng, quý, năm: cập nhật, sao lưu, bảo mật, tốc độ, Search Console, form, nội dung, tên miền, kèm mẫu báo cáo và cách phân công."
pubDate: 2026-12-03
category: cong-nghe-web
tags: ["Bảo trì website", "Checklist", "Vận hành"]
mainKeyword: "checklist bảo trì website"
secondaryKeywords: ["bảo trì website hằng tháng", "quy trình bảo trì website", "bảo trì website WordPress", "kiểm tra website định kỳ", "sao lưu website", "báo cáo bảo trì website"]
service: maintain
cover: { id: 577195, slug: "turned-on-laptop-computer-577195", alt: "Laptop mở trên bàn làm việc khi bảo trì website" }
faq:
  - q: "Bảo trì website mất bao nhiêu thời gian mỗi tháng?"
    a: "Với website doanh nghiệp vừa và nhỏ, phần định kỳ thường mất vài giờ mỗi tháng nếu đã tự động hóa sao lưu và giám sát. Website thương mại điện tử, nhiều plugin hoặc có ứng dụng đi kèm cần nhiều hơn."
  - q: "Có nên bật tự động cập nhật plugin WordPress không?"
    a: "Với bản vá bảo mật nhỏ, tự động cập nhật giúp vá nhanh. Với cập nhật lớn, đặc biệt trên website bán hàng, nên thử trên staging trước để tránh xung đột làm lỗi website."
  - q: "Website ít người truy cập có cần bảo trì không?"
    a: "Có. Các cuộc tấn công tự động quét mọi website bất kể lượng truy cập. Website bị chèn mã độc có thể bị Google cảnh báo và ảnh hưởng uy tín thương hiệu."
  - q: "Ai nên giữ bản sao lưu?"
    a: "Doanh nghiệp nên có quyền truy cập bản sao lưu của chính mình, lưu ở nơi tách biệt với hosting và đơn vị bảo trì, để luôn có thể khôi phục hoặc chuyển đơn vị."
---

Website không phải làm xong là xong. Mỗi tháng có bản vá bảo mật mới, plugin cập nhật, chứng chỉ sắp hết hạn, form có thể ngừng gửi email mà không ai hay, tốc độ giảm dần vì thêm script. Phần lớn sự cố website doanh nghiệp có thể phòng được bằng một danh sách kiểm tra định kỳ đơn giản.

Đây là **checklist bảo trì website** chúng tôi dùng cho khách hàng, chia theo tần suất, kèm cách làm, công cụ, mẫu báo cáo và cách phân công. Bạn có thể tự áp dụng hoặc dùng để kiểm tra đơn vị đang bảo trì website của mình.

## Tự động hóa trước, kiểm tra sau

Trước khi đi vào danh sách, hãy thiết lập những thứ chạy tự động để không phụ thuộc trí nhớ:

| Tự động hóa | Công cụ, cách làm |
|---|---|
| Sao lưu hằng ngày, lưu ngoài máy chủ | Tính năng hosting, plugin sao lưu, script lên lưu trữ đám mây |
| Giám sát uptime, cảnh báo qua email, Zalo | Dịch vụ giám sát uptime |
| Gia hạn chứng chỉ SSL | Let's Encrypt tự gia hạn hoặc chứng chỉ của hosting |
| Gia hạn tên miền | Bật tự gia hạn, thẻ thanh toán còn hạn |
| Cảnh báo Search Console | Bật thông báo email cho tài khoản chính |
| Quét mã độc định kỳ | Plugin bảo mật, công cụ của hosting |

## Hằng tuần (10–20 phút)

- [ ] **1.** Kiểm tra cảnh báo uptime trong tuần: website có lần nào không truy cập được không, bao lâu, vì sao.
- [ ] **2.** Áp dụng **bản vá bảo mật** cho lõi CMS, plugin, theme, thư viện nếu có thông báo lỗ hổng.
- [ ] **3.** Xác nhận sao lưu tự động chạy thành công (có file mới, dung lượng hợp lý).
- [ ] **4.** Gửi thử form liên hệ chính, kiểm tra email hoặc CRM nhận được.
- [ ] **5.** Xem nhanh email cảnh báo từ Search Console, plugin bảo mật.

Gửi thử form nghe đơn giản nhưng là việc phát hiện nhiều sự cố nhất: email chuyển vào thư rác sau khi đổi cấu hình, plugin form xung đột sau cập nhật, tích hợp CRM lỗi. Mỗi tuần form lỗi là mỗi tuần mất khách.

## Hằng tháng (2–4 giờ)

### Cập nhật

- [ ] **6.** Cập nhật lõi CMS, theme, plugin, thư viện (thử trên staging trước với website quan trọng).
- [ ] **7.** Gỡ plugin, theme không dùng.
- [ ] **8.** Kiểm tra plugin không còn được nhà phát triển cập nhật, lên kế hoạch thay thế.
- [ ] **9.** Kiểm tra phiên bản PHP, Node.js còn được hỗ trợ.

### Bảo mật

- [ ] **10.** Rà soát tài khoản quản trị: có tài khoản lạ, tài khoản của nhân viên đã nghỉ không.
- [ ] **11.** Xem nhật ký đăng nhập thất bại, truy cập bất thường.
- [ ] **12.** Quét mã độc, kiểm tra file lạ trong thư mục tải lên.
- [ ] **13.** Kiểm tra website không bị chèn liên kết lạ, chuyển hướng lạ (thử truy cập từ kết quả Google trên điện thoại).

Chi tiết bảo mật WordPress: [12 việc cần làm](/bai-viet/bao-mat-website-wordpress-12-viec-can-lam/).

### Tốc độ

- [ ] **14.** Xem báo cáo Core Web Vitals trong Search Console, nhóm trang nào chuyển xấu.
- [ ] **15.** Chạy PageSpeed Insights cho trang chủ và 2–3 trang quan trọng trên di động.
- [ ] **16.** Kiểm tra ảnh mới tải lên đã được nén.
- [ ] **17.** Rà script mới thêm vào (pixel, chat, widget) có làm chậm trang không.

Xem [Core Web Vitals: cách đo và tối ưu](/bai-viet/core-web-vitals-do-va-toi-uu/).

### SEO kỹ thuật

- [ ] **18.** Báo cáo Lập chỉ mục trang: trang quan trọng có bị loại khỏi chỉ mục không, lỗi máy chủ, 404 mới.
- [ ] **19.** Sitemap được xử lý thành công, số URL hợp lý.
- [ ] **20.** robots.txt không bị thay đổi ngoài ý muốn.
- [ ] **21.** Kiểm tra liên kết hỏng (nội bộ và ra ngoài) bằng công cụ crawl.
- [ ] **22.** Báo cáo Kết quả nhiều định dạng không có lỗi schema mới.
- [ ] **23.** Mục Bảo mật và Thao tác thủ công trong Search Console không có cảnh báo.

Nếu thấy nhiều trang ở trạng thái chưa lập chỉ mục: [cách xử lý](/bai-viet/da-thu-thap-du-lieu-chua-lap-chi-muc/).

### Chức năng

- [ ] **24.** Kiểm tra mọi form, nút gọi, nút Zalo, liên kết đặt lịch trên di động.
- [ ] **25.** Website bán hàng: đặt thử đơn, thanh toán thử, kiểm tra email xác nhận.
- [ ] **26.** Kiểm tra hiển thị trên Chrome, Safari (iPhone) và trình duyệt nhúng của Zalo, Facebook.
- [ ] **27.** Tracking GA4, mã chuyển đổi quảng cáo vẫn ghi nhận đúng.

### Nội dung

- [ ] **28.** Thông tin liên hệ, giờ làm việc, giá, khuyến mãi còn đúng.
- [ ] **29.** Gỡ banner, chương trình đã hết hạn.
- [ ] **30.** Trả lời bình luận, xóa bình luận rác.

## Hằng quý

- [ ] **31.** **Thử khôi phục** từ bản sao lưu trên môi trường thử nghiệm. Bản sao lưu chưa từng khôi phục thử thì chưa chắc dùng được.
- [ ] **32.** Rà soát quyền người dùng trên website, hosting, Search Console, GA4, tên miền.
- [ ] **33.** Đổi mật khẩu các tài khoản dùng chung (nếu buộc phải có), khóa API quan trọng.
- [ ] **34.** Tối ưu cơ sở dữ liệu, dọn bản nháp, dữ liệu plugin đã gỡ.
- [ ] **35.** Rà soát nội dung cũ: bài có thông tin lỗi thời, trang dịch vụ cần cập nhật.
- [ ] **36.** Xem truy vấn mới trong Search Console để bổ sung FAQ, nội dung.

## Hằng năm

- [ ] **37.** Kiểm tra hạn tên miền, hosting, giấy phép plugin, theme trả phí; xác nhận đứng tên doanh nghiệp.
- [ ] **38.** Đánh giá hosting: tốc độ, ổn định, giá gia hạn, có cần nâng cấp hoặc chuyển. Xem [chọn hosting, VPS](/bai-viet/chon-hosting-vps-cho-website-doanh-nghiep/).
- [ ] **39.** Nâng cấp phiên bản lớn (framework, CMS, PHP, Node.js) theo kế hoạch.
- [ ] **40.** Đánh giá tổng thể website: thiết kế, chức năng còn phù hợp mục tiêu kinh doanh không, kế hoạch cải tiến năm tới.

## Checklist theo nền tảng

### WordPress

Trọng tâm: cập nhật plugin, theme; số lượng plugin; xung đột sau cập nhật; bảo mật trang đăng nhập; trang rác (đính kèm, tag). Xem [thiết kế website WordPress chuẩn SEO](/bai-viet/thiet-ke-website-wordpress-chuan-seo/).

### Next.js, website tự xây

Trọng tâm: cập nhật gói npm có lỗ hổng (`npm audit`), phiên bản framework, Node.js; CMS headless đi kèm (Strapi); nhật ký lỗi ứng dụng; tiến trình chạy nền.

### Website bán hàng

Thêm: kiểm tra thanh toán, phí vận chuyển, đồng bộ tồn kho với sàn, email giao dịch, sản phẩm hết hàng, nguồn cấp dữ liệu Merchant Center.

## Trước mùa cao điểm và chiến dịch lớn

Trước Tết, ngày khuyến mãi lớn, đợt mở bán hoặc chiến dịch quảng cáo lớn, làm thêm một vòng kiểm tra:

- [ ] Không cập nhật lớn trong tuần trước chiến dịch, chỉ vá bảo mật khẩn cấp.
- [ ] Sao lưu đầy đủ ngay trước ngày chạy.
- [ ] Kiểm tra tài nguyên máy chủ, cache, CDN đủ chịu lượng truy cập tăng.
- [ ] Gửi thử form, đặt thử đơn, thanh toán thử trên điện thoại.
- [ ] Landing page chiến dịch tải nhanh trên di động.
- [ ] Tracking và UTM của chiến dịch ghi nhận đúng.
- [ ] Có người trực xử lý sự cố trong thời gian chiến dịch, có số liên lạc của hosting.

Website sập đúng ngày chạy quảng cáo lớn là thiệt hại kép: mất chi phí quảng cáo và mất khách.

## Mẫu báo cáo bảo trì hằng tháng

```text
BÁO CÁO BẢO TRÌ WEBSITE – THÁNG [ ]

1. Tình trạng chung: Ổn định / Có sự cố
2. Uptime: [ ]% — Gián đoạn: [số lần, thời gian, nguyên nhân]
3. Cập nhật đã thực hiện: [lõi, plugin, thư viện, phiên bản]
4. Sao lưu: [số bản, nơi lưu] — Lần thử khôi phục gần nhất: [ ]
5. Bảo mật: [kết quả quét, tài khoản đã rà soát, sự cố]
6. Tốc độ: Core Web Vitals di động [Tốt/Cần cải thiện/Kém] — thay đổi so với tháng trước
7. Search Console: [lỗi lập chỉ mục mới, lỗi đã xử lý]
8. Kiểm tra chức năng: [form, thanh toán, tracking]
9. Việc cần doanh nghiệp quyết định: [ ]
10. Kế hoạch tháng sau: [ ]
```

Báo cáo ngắn, đều đặn giúp doanh nghiệp biết website đang ổn và đơn vị bảo trì đang thực sự làm việc.

## Công cụ gợi ý

| Mục đích | Công cụ |
|---|---|
| Giám sát uptime | Dịch vụ giám sát uptime có cảnh báo email, ứng dụng nhắn tin |
| Sao lưu | Tính năng hosting, plugin sao lưu (WordPress), script `pg_dump` đẩy lên lưu trữ đám mây (PostgreSQL) |
| Tốc độ | PageSpeed Insights, Search Console, Chrome DevTools |
| SEO kỹ thuật | Search Console, công cụ crawl website |
| Bảo mật WordPress | Plugin bảo mật có tường lửa, quét mã độc, giới hạn đăng nhập |
| Thư viện JavaScript | `npm audit`, cảnh báo lỗ hổng của kho mã nguồn |
| Liên kết hỏng | Công cụ crawl, báo cáo 404 trong Search Console |
| Email từ website | Công cụ kiểm tra SPF, DKIM, DMARC của tên miền |

Không cần mua nhiều công cụ trả phí. Phần lớn việc trên làm được bằng công cụ miễn phí của Google và tính năng có sẵn của hosting.

## Dấu hiệu website đang bị bỏ quên

Nếu bạn không chắc website có đang được bảo trì, hãy kiểm tra:

- Trang quản trị báo nhiều bản cập nhật đang chờ.
- Năm bản quyền ở chân trang là nhiều năm trước.
- Khuyến mãi, sự kiện đã qua vẫn hiển thị.
- Gửi thử form không nhận được email.
- Search Console có cảnh báo chưa ai xem.
- Không ai trong công ty biết mật khẩu hosting, tên miền.

Có từ hai dấu hiệu trở lên, nên rà soát ngay.

## Phân công

| Việc | Ai làm |
|---|---|
| Cập nhật, bảo mật, sao lưu, tốc độ, SEO kỹ thuật | Kỹ thuật viên nội bộ hoặc đơn vị bảo trì |
| Kiểm tra form, nội dung, thông tin liên hệ | Nhân viên marketing |
| Quyết định nâng cấp, gia hạn, chi phí | Chủ doanh nghiệp, quản lý |
| Giữ tài khoản tên miền, hosting, sao lưu | Doanh nghiệp (không chỉ đơn vị bên ngoài) |

## Khi phát hiện sự cố

1. **Website không truy cập được:** kiểm tra hosting, tên miền, chứng chỉ SSL, liên hệ hosting.
2. **Bị chèn mã độc, chuyển hướng lạ:** đưa website vào chế độ bảo trì nếu cần, đổi toàn bộ mật khẩu, khôi phục bản sạch hoặc làm sạch, vá lỗ hổng, yêu cầu Google xem xét lại nếu bị cảnh báo.
3. **Form không gửi:** kiểm tra cấu hình email (SMTP, SPF, DKIM), plugin form, tích hợp CRM.
4. **Tốc độ giảm đột ngột:** xem thay đổi gần nhất (plugin, script, cập nhật), tài nguyên máy chủ.
5. **Traffic từ Google giảm mạnh:** kiểm tra noindex, robots.txt, chuyển hướng, lỗi máy chủ, thao tác thủ công trong Search Console.

## Làm cùng Tấn Phát Digital

[Dịch vụ bảo trì website của Tấn Phát Digital](https://tanphatdigital.com/vi/services/dich-vu-bao-tri-website-tai-ho-chi-minh) thực hiện checklist trên theo định kỳ, gửi báo cáo hằng tháng theo mẫu, giám sát uptime và xử lý sự cố, cho website WordPress, Next.js và website tự xây. Muốn website không chỉ an toàn mà còn có nội dung mới đều đặn, xem [bảo trì và chăm sóc website khác nhau thế nào](/bai-viet/bao-tri-va-cham-soc-website-khac-nhau/).

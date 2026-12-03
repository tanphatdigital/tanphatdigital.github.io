---
title: "Dashboard marketing hợp nhất: gom Google Ads, Meta, SEO, CRM vào một màn hình"
description: "Cách xây dashboard marketing hợp nhất cho doanh nghiệp: nguồn dữ liệu, UTM, chỉ số từ chi phí đến doanh thu, phân bổ kênh, bố cục theo vai trò, tần suất cập nhật và các bẫy khi đọc số liệu."
pubDate: 2026-12-18
category: crm-dashboard
tags: ["Dashboard marketing", "Đo lường", "UTM"]
mainKeyword: "dashboard marketing"
secondaryKeywords: ["báo cáo marketing tổng hợp", "dashboard quảng cáo", "đo lường ROAS", "chi phí trên mỗi khách hàng", "UTM tracking", "marketing attribution", "dashboard đa kênh"]
service: crm
cover: { id: 12969403, slug: "close-up-shot-of-a-laptop-computer-12969403", alt: "Laptop hiển thị số liệu marketing" }
faq:
  - q: "Vì sao số chuyển đổi trên Google Ads, Meta và CRM không khớp nhau?"
    a: "Mỗi nền tảng dùng cách ghi nhận khác nhau (khung thời gian, mô hình phân bổ, chuyển đổi xem quảng cáo) và mỗi nền tảng đều có xu hướng ghi nhận về mình. Dashboard hợp nhất nên lấy CRM làm nguồn chính cho lead và khách hàng thật."
  - q: "Doanh nghiệp nhỏ có cần dashboard marketing không?"
    a: "Khi chạy từ hai kênh trở lên với ngân sách đáng kể, một bảng hợp nhất đơn giản đã giúp ra quyết định tốt hơn nhiều so với xem riêng từng trình quản lý quảng cáo."
  - q: "Có thể dùng Looker Studio làm dashboard marketing không?"
    a: "Có, Looker Studio kết nối sẵn Google Ads, GA4, Search Console. Với dữ liệu Meta và CRM, thường cần thêm bộ kết nối hoặc kho dữ liệu trung gian."
  - q: "Nên chọn mô hình phân bổ nào?"
    a: "Không có mô hình hoàn hảo. Nên bắt đầu bằng nguồn đầu tiên và nguồn cuối cùng được ghi trong CRM, so sánh hai góc nhìn, rồi bổ sung khảo sát khách hàng tự khai nguồn."
---

Phòng marketing của nhiều doanh nghiệp mở năm tab mỗi sáng: Google Ads, Meta Ads Manager, TikTok Ads, Google Analytics, Search Console, rồi một file Excel để gom số. Mỗi nền tảng báo một con số chuyển đổi khác nhau, cộng lại lớn hơn số khách thật. Cuối tháng, ban giám đốc hỏi "chi 300 triệu quảng cáo được bao nhiêu khách hàng?" và không ai trả lời chắc chắn được.

**Dashboard marketing** hợp nhất giải quyết vấn đề này: gom dữ liệu chi phí từ các nền tảng, nối với dữ liệu lead và doanh thu thật trong CRM, hiển thị trên một màn hình. Bài này hướng dẫn cách xây.

## Câu hỏi dashboard cần trả lời

- Tháng này chi bao nhiêu cho marketing, theo kênh?
- Mỗi kênh mang về bao nhiêu lead, bao nhiêu lead đạt chất lượng, bao nhiêu khách hàng?
- Chi phí trên mỗi khách hàng và doanh thu trên chi phí theo kênh là bao nhiêu?
- Chiến dịch nào nên tăng ngân sách, chiến dịch nào nên dừng?
- Kênh tự nhiên (SEO, GEO, Google Maps) đóng góp bao nhiêu?

## Nguồn dữ liệu

| Nguồn | Dữ liệu lấy | Cách kết nối |
|---|---|---|
| Google Ads | Chi phí, lượt hiển thị, lượt nhấp theo chiến dịch | API, kết nối sẵn của công cụ BI |
| Meta Ads | Chi phí, kết quả theo chiến dịch | Marketing API, bộ kết nối |
| TikTok Ads, Zalo Ads | Chi phí theo chiến dịch | API hoặc xuất file định kỳ |
| GA4 | Phiên truy cập, chuyển đổi theo nguồn | API, BigQuery export |
| Search Console | Lượt nhấp, hiển thị tự nhiên | API |
| CRM | Lead, chất lượng, cơ hội, khách hàng, doanh thu theo nguồn | API, cơ sở dữ liệu |
| Kế toán | Doanh thu thực thu | API hoặc file |
| Chi phí khác | Lương nội dung, thuê ngoài, công cụ | Nhập tay hằng tháng |

Điểm mấu chốt: **CRM là nơi nối chi phí với kết quả thật**. Không có CRM ghi nguồn của từng lead, dashboard chỉ dừng ở số liệu của nền tảng quảng cáo.

## Nền móng: UTM và lưu nguồn vào CRM

### Quy ước UTM thống nhất

```text
utm_source   = google | facebook | tiktok | zalo | email | ...
utm_medium   = cpc | paid_social | organic_social | email | referral
utm_campaign = [năm-tháng]_[sản phẩm]_[mục tiêu], ví dụ 2027-01_crm_leads
utm_content  = mã mẫu quảng cáo
```

Viết quy ước thành tài liệu, dùng chữ thường, không dấu, không khoảng trắng. Một chiến dịch gắn "Facebook" và chiến dịch khác gắn "facebook" sẽ bị tách thành hai nguồn.

### Lưu nguồn khi khách gửi form

Website lưu UTM và mã nhấp quảng cáo ngay từ trang đầu tiên khách truy cập, gửi kèm khi khách điền form. CRM lưu nguồn đầu tiên và nguồn gần nhất. Xem [tích hợp CRM với website](/bai-viet/tich-hop-crm-zalo-oa-website-tong-dai/).

### Lead từ điện thoại, Zalo

Lead gọi điện hoặc nhắn Zalo không mang UTM. Cách xử lý:

- Số điện thoại riêng cho từng kênh lớn (qua tổng đài).
- Nhân viên chọn nguồn khi tạo lead thủ công, với danh sách nguồn cố định.
- Hỏi khách "Anh chị biết đến bên em qua đâu?" và ghi lại.

## Bộ chỉ số theo phễu

```text
Chi phí → Hiển thị → Nhấp → Lead → Lead đạt chuẩn → Cơ hội → Khách hàng → Doanh thu
```

| Chỉ số | Công thức | Nguồn |
|---|---|---|
| Chi phí | Tổng chi theo kênh | Nền tảng quảng cáo |
| CPL | Chi phí / số lead | Quảng cáo + CRM |
| Tỉ lệ lead đạt chuẩn | Lead đạt chuẩn / lead | CRM |
| Chi phí trên lead đạt chuẩn | Chi phí / lead đạt chuẩn | Quảng cáo + CRM |
| Tỉ lệ chốt | Khách hàng / lead | CRM |
| CAC | Chi phí / khách hàng mới | Quảng cáo + CRM |
| Doanh thu theo kênh | Tổng giá trị hợp đồng của khách từ kênh | CRM, kế toán |
| ROAS | Doanh thu / chi phí quảng cáo | |

**CPL rẻ không có nghĩa là kênh tốt.** Một kênh có CPL bằng một nửa nhưng tỉ lệ chốt chỉ bằng một phần năm thì CAC đắt hơn nhiều. Đây là phát hiện phổ biến nhất khi doanh nghiệp lần đầu nhìn dashboard hợp nhất.

## Bố cục

### Trang tổng quan (cho ban giám đốc)

```text
┌──────────────────────────────────────────────────────────┐
│ Chi phí │ Lead │ Khách hàng mới │ CAC │ Doanh thu │ ROAS   │
│ (so với tháng trước, so với kế hoạch)                     │
├────────────────────────────┬─────────────────────────────┤
│ Bảng hiệu quả theo kênh     │ Xu hướng CAC theo tháng      │
│ Chi phí, lead, KH, CAC, ROAS│ theo kênh                    │
├────────────────────────────┴─────────────────────────────┤
│ Cảnh báo: chiến dịch CAC vượt ngưỡng, ngân sách sắp hết   │
└──────────────────────────────────────────────────────────┘
```

### Trang chiến dịch (cho người chạy quảng cáo)

- Bảng chiến dịch: chi phí, lead, tỉ lệ lead đạt chuẩn, khách hàng, CAC.
- Lọc theo kênh, thời gian, sản phẩm.
- Đi sâu đến nhóm quảng cáo, mẫu quảng cáo (qua utm_content).

### Trang kênh tự nhiên

- Lượt nhấp tự nhiên từ Search Console, theo nhóm trang (dịch vụ, bài viết).
- Lead và khách hàng từ tìm kiếm tự nhiên, Google Maps, trợ lý AI.
- Lượt hiển thị trong tính năng AI của Google. Xem [đo lường hiệu quả GEO](/bai-viet/do-luong-hieu-qua-geo/).

Bố cục áp dụng các nguyên tắc ở bài [thiết kế dashboard dễ đọc](/bai-viet/nguyen-tac-thiet-ke-dashboard-de-doc/).

## Phân bổ kênh (attribution)

Khách hàng thường chạm nhiều kênh: thấy quảng cáo Facebook, tìm trên Google, đọc bài blog, rồi gọi điện. Kênh nào được ghi công?

| Góc nhìn | Ưu | Nhược |
|---|---|---|
| Nguồn đầu tiên | Thấy kênh tạo nhu cầu | Bỏ qua kênh giúp chốt |
| Nguồn cuối cùng | Đơn giản, phổ biến | Đánh giá thấp kênh nhận diện |
| Khách tự khai | Phản ánh nhận thức của khách | Không đầy đủ, chủ quan |
| Mô hình dựa trên dữ liệu (GA4) | Tính nhiều điểm chạm | Chỉ trong phạm vi GA4 theo dõi được |

Cách thực tế cho doanh nghiệp vừa và nhỏ: hiển thị **nguồn đầu tiên và nguồn cuối cùng** từ CRM song song, kèm số liệu khách tự khai. Khi ba góc nhìn cùng chỉ về một hướng, quyết định đáng tin hơn.

## Tần suất cập nhật

| Dữ liệu | Tần suất phù hợp |
|---|---|
| Chi phí quảng cáo | Hằng ngày |
| Lead từ CRM | Gần thời gian thực hoặc mỗi giờ |
| Khách hàng, doanh thu | Hằng ngày |
| Search Console | Hằng ngày (dữ liệu có độ trễ vài ngày) |
| Chi phí ngoài quảng cáo | Hằng tháng |

Ghi rõ thời điểm cập nhật trên dashboard để tránh hiểu nhầm.

## Bẫy khi đọc số liệu

1. **Cộng chuyển đổi từ các nền tảng:** mỗi nền tảng tự ghi nhận, cộng lại sẽ lớn hơn thực tế. Dùng CRM làm nguồn chính.
2. **Đánh giá chiến dịch quá sớm:** với chu kỳ bán dài, khách hàng xuất hiện vài tuần sau lead. So sánh theo nhóm lead (cohort) theo tháng tạo.
3. **Bỏ quên chi phí ngoài quảng cáo:** nội dung, thiết kế, công cụ, nhân sự. CAC chỉ tính quảng cáo sẽ đẹp hơn thực tế.
4. **Khác biệt tiền tệ, thuế:** chi phí trên nền tảng có thể chưa gồm thuế hoặc tính bằng ngoại tệ.
5. **Thay đổi quy ước UTM giữa chừng** làm vỡ chuỗi dữ liệu.
6. **Dữ liệu chất lượng lead không được cập nhật** vì sale không đánh giá lead trong CRM.

## Ví dụ: đọc dashboard và ra quyết định

Một doanh nghiệp giáo dục chạy ba kênh trong tháng (số liệu minh họa):

| Kênh | Chi phí | Lead | CPL | Lead đạt chuẩn | Khách hàng | CAC |
|---|---|---|---|---|---|---|
| Facebook Lead Ads | 60 triệu | 600 | 100 nghìn | 120 | 12 | 5 triệu |
| Google Search | 60 triệu | 200 | 300 nghìn | 110 | 20 | 3 triệu |
| SEO, Google Maps | 15 triệu (nội dung) | 90 | 167 nghìn | 60 | 12 | 1,25 triệu |

Nếu chỉ nhìn trình quản lý quảng cáo, Facebook có CPL rẻ nhất và trông là kênh tốt nhất. Dashboard hợp nhất cho thấy điều ngược lại: chi phí để có một học viên từ Facebook cao gần gấp đôi Google Search, và kênh tự nhiên rẻ nhất.

Quyết định hợp lý không phải là tắt Facebook, mà là:

- Gửi dữ liệu lead đạt chuẩn về Meta để tối ưu theo chất lượng.
- Thử đổi form tức thì sang form có câu hỏi sàng lọc.
- Chuyển một phần ngân sách sang Google Search nếu còn dư địa.
- Đầu tư thêm nội dung SEO cho các chủ đề có lượt tìm.

Tháng sau, so sánh lại với cùng bộ chỉ số.

## Họp marketing hằng tuần với dashboard

1. **Tổng quan (5 phút):** chi phí, khách hàng mới, CAC so với kế hoạch.
2. **Kênh (10 phút):** kênh nào thay đổi bất thường, vì sao.
3. **Chiến dịch (10 phút):** dừng, tăng, thử nghiệm gì tuần này.
4. **Chất lượng lead (5 phút):** phản hồi từ đội sale về lead từng kênh.

Cuộc họp dựa trên cùng một nguồn số liệu giúp marketing và kinh doanh thôi tranh luận "lead kém" hay "sale chốt kém".

## Gửi dữ liệu ngược về nền tảng quảng cáo

Khi đã có dữ liệu lead đạt chuẩn và khách hàng trong CRM, gửi ngược về Google Ads và Meta qua cơ chế chuyển đổi offline hoặc chuyển đổi từ máy chủ. Thuật toán sẽ tối ưu theo khách hàng thật thay vì lượt điền form. Với ngành có nhiều lead rác, đây thường là thay đổi cải thiện CAC rõ rệt nhất.

## Triển khai

### Phương án 1: Công cụ BI có sẵn

Looker Studio, Power BI kết nối Google Ads, GA4, Search Console nhanh. Meta và CRM cần bộ kết nối trả phí hoặc kho dữ liệu trung gian. Phù hợp khi nhu cầu đơn giản. Xem [dashboard may đo hay Power BI, Looker Studio](/bai-viet/dashboard-may-do-hay-power-bi-looker-studio/).

### Phương án 2: Kho dữ liệu và dashboard may đo

Dữ liệu từ mọi nguồn được kéo về kho dữ liệu theo lịch, chuẩn hóa, rồi hiển thị trên dashboard riêng gắn với CRM. Phù hợp khi có nhiều kênh, cần phân quyền, cần cảnh báo và gửi chuyển đổi ngược. Xem [kiến trúc dữ liệu cho dashboard](/bai-viet/kien-truc-du-lieu-cho-dashboard/).

### Các bước

1. Thống nhất từ điển chỉ số và quy ước UTM.
2. Đảm bảo CRM lưu nguồn của mọi lead, sale đánh giá chất lượng lead.
3. Kết nối nguồn chi phí.
4. Dựng trang tổng quan trước, trang chi tiết sau.
5. Đối chiếu với số liệu của từng nền tảng và kế toán trong 1–2 tháng.
6. Đưa vào cuộc họp marketing hằng tuần.

## Tóm tắt những điểm chính

1. CRM là nơi nối chi phí quảng cáo với khách hàng thật; không có CRM, dashboard chỉ dừng ở số liệu của nền tảng.
2. Quy ước UTM thống nhất là nền móng, viết thành tài liệu và dùng chữ thường.
3. So sánh kênh bằng chi phí trên mỗi khách hàng, không phải chi phí trên mỗi lead.
4. Không cộng chuyển đổi từ các nền tảng quảng cáo; mỗi nền tảng tự ghi nhận về mình.
5. Gửi dữ liệu khách hàng thật ngược về nền tảng quảng cáo để tối ưu theo chất lượng.

## Làm cùng Tấn Phát Digital

[Tấn Phát Digital](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) xây dashboard marketing nối chi phí quảng cáo với lead và doanh thu thật trong CRM, bắt đầu từ quy ước UTM và từ điển chỉ số. Xem tổng quan [dịch vụ thiết kế Dashboard doanh nghiệp](/bai-viet/dich-vu-thiet-ke-dashboard-doanh-nghiep/) và [dashboard bán hàng theo thời gian thực](/bai-viet/dashboard-ban-hang-thoi-gian-thuc/).

---
title: "Hướng dẫn Looker Studio cho doanh nghiệp: tạo dashboard marketing và bán hàng"
description: "Hướng dẫn Looker Studio từ đầu: kết nối GA4, Search Console, Google Ads, Sheets; dựng dashboard marketing, bán hàng; trường tính toán, chia sẻ, giới hạn và khi nào chuyển giải pháp khác."
pubDate: 2027-01-12
category: crm-dashboard
tags: ["Looker Studio", "Dashboard", "Báo cáo marketing"]
mainKeyword: "hướng dẫn Looker Studio"
secondaryKeywords: ["Looker Studio là gì", "Google Data Studio", "dashboard Looker Studio", "báo cáo GA4 Looker Studio", "kết nối Google Sheets Looker Studio", "mẫu báo cáo Looker Studio"]
service: crm
cover: { id: 7013068, slug: "person-using-black-laptop-7013068", alt: "Người dùng laptop xem báo cáo dữ liệu" }
faq:
  - q: "Looker Studio có miễn phí không?"
    a: "Looker Studio có bản miễn phí dùng được cho hầu hết nhu cầu báo cáo của doanh nghiệp vừa và nhỏ. Google cũng có bản Looker Studio Pro trả phí với tính năng quản trị cho tổ chức. Một số trình kết nối của bên thứ ba thu phí riêng."
  - q: "Looker Studio và Google Data Studio khác nhau thế nào?"
    a: "Là cùng một sản phẩm. Google Data Studio được đổi tên thành Looker Studio năm 2022."
  - q: "Dashboard Looker Studio chậm thì làm sao?"
    a: "Giảm số biểu đồ mỗi trang, dùng bảng dữ liệu đã tổng hợp thay vì dữ liệu chi tiết, hạn chế trường tính toán phức tạp, dùng tính năng trích xuất dữ liệu, tách thành nhiều trang."
  - q: "Có kết nối Looker Studio với CRM được không?"
    a: "Được nếu CRM có trình kết nối, xuất dữ liệu ra Google Sheets hoặc cơ sở dữ liệu mà Looker Studio đọc được như BigQuery, MySQL, PostgreSQL. Với CRM may đo, thường xây bảng tổng hợp riêng cho báo cáo."
---

Looker Studio (trước đây là Google Data Studio) là công cụ dashboard miễn phí của Google và là điểm bắt đầu phổ biến nhất cho doanh nghiệp vừa và nhỏ muốn thay báo cáo Excel bằng dashboard tự động. Công cụ dễ dùng, kết nối tốt với dữ liệu Google, nhưng cũng có giới hạn mà doanh nghiệp nên biết trước.

Bài này là **hướng dẫn Looker Studio** từ đầu cho người làm marketing, bán hàng và quản lý: kết nối nguồn, dựng dashboard marketing và bán hàng, trường tính toán, bộ lọc, chia sẻ, mẹo tăng tốc và khi nào nên chuyển sang giải pháp khác.

## Looker Studio là gì, phù hợp với ai

Looker Studio là công cụ trực quan hóa dữ liệu chạy trên trình duyệt. Bạn kết nối nguồn dữ liệu, kéo thả biểu đồ, bảng, bộ lọc để tạo báo cáo, rồi chia sẻ link như Google Docs.

**Phù hợp khi:**

- Dữ liệu chủ yếu nằm ở GA4, Search Console, Google Ads, YouTube, Google Sheets.
- Cần dashboard marketing, báo cáo cho khách hàng (với agency), báo cáo bán hàng từ Sheets.
- Ngân sách hạn chế, chưa có đội dữ liệu.

**Không phù hợp lắm khi:**

- Cần phân quyền theo từng dòng dữ liệu phức tạp (mỗi trưởng vùng chỉ xem vùng mình).
- Dữ liệu lớn, nhiều nguồn cần kết hợp phức tạp.
- Cần thao tác trên dashboard (giao việc, phê duyệt).

Xem so sánh: [dashboard may đo hay Power BI, Looker Studio](/bai-viet/dashboard-may-do-hay-power-bi-looker-studio/).

## Chuẩn bị trước khi bắt đầu

1. **Tài khoản Google** của doanh nghiệp (nên dùng tài khoản công ty, không dùng tài khoản cá nhân nhân viên).
2. **Quyền truy cập nguồn:** GA4 (quyền xem trở lên), Search Console, Google Ads, Sheets.
3. **Danh sách câu hỏi và chỉ số** dashboard cần trả lời. Xem [dashboard là gì, các loại dashboard](/bai-viet/dashboard-la-gi-cac-loai-dashboard/).
4. **Dữ liệu Sheets chuẩn hóa:** một hàng tiêu đề, mỗi cột một loại dữ liệu, ngày tháng đúng định dạng, không gộp ô.

## Bước 1: Tạo báo cáo và kết nối nguồn

1. Vào lookerstudio.google.com, chọn **Tạo → Báo cáo**.
2. Chọn trình kết nối: Google Analytics, Search Console, Google Ads, Google Sheets…
3. Chọn tài khoản, thuộc tính (GA4), trang web (Search Console) hoặc file, trang tính (Sheets).
4. Bấm **Thêm**. Nguồn dữ liệu xuất hiện trong báo cáo.

Mỗi báo cáo có thể dùng nhiều nguồn. Mỗi biểu đồ lấy dữ liệu từ một nguồn (hoặc nguồn kết hợp).

### Trình kết nối thường dùng

| Trình kết nối | Dữ liệu |
|---|---|
| Google Analytics (GA4) | Phiên, người dùng, sự kiện, sự kiện chính, nguồn, trang |
| Search Console | Truy vấn, trang, lượt hiển thị, lượt nhấp, CTR, vị trí |
| Google Ads | Chi phí, lượt nhấp, chuyển đổi, chiến dịch |
| Google Sheets | Dữ liệu bán hàng, mục tiêu, chi phí kênh khác |
| BigQuery | Dữ liệu lớn, xuất GA4 thô |
| MySQL, PostgreSQL | Cơ sở dữ liệu nội bộ, CRM |
| Trình kết nối đối tác | Facebook Ads, TikTok Ads… (thường trả phí) |

## Bước 2: Dựng dashboard marketing

Bố cục gợi ý cho một trang:

```text
[Bộ chọn ngày]  [Bộ lọc kênh]
[Thẻ: Phiên] [Thẻ: Người dùng mới] [Thẻ: Sự kiện chính] [Thẻ: Tỉ lệ chuyển đổi]
[Biểu đồ đường: Phiên và sự kiện chính theo ngày]
[Bảng: Nhóm kênh mặc định — phiên, sự kiện chính, tỉ lệ]  [Bảng: Trang đích — phiên, sự kiện chính]
[Bảng Search Console: Truy vấn — lượt nhấp, hiển thị, CTR, vị trí]
```

### Thêm thẻ chỉ số (Scorecard)

1. **Thêm biểu đồ → Thẻ điểm.**
2. Chọn chỉ số (ví dụ Sessions).
3. Bật **So sánh với kỳ trước** trong phần thiết lập phạm vi ngày để hiện phần trăm thay đổi.

### Biểu đồ đường theo thời gian

1. **Thêm biểu đồ → Chuỗi thời gian.**
2. Thứ nguyên: Date. Chỉ số: Sessions, Key events.
3. Nếu hai chỉ số khác quy mô, đặt một chỉ số sang trục phải.

### Bảng theo kênh

1. **Thêm biểu đồ → Bảng.**
2. Thứ nguyên: Session default channel group. Chỉ số: Sessions, Key events, Session key event rate.
3. Sắp xếp theo Key events giảm dần.

### Bộ chọn ngày và bộ lọc

- **Thêm điều khiển → Phạm vi ngày:** áp dụng cho cả trang.
- **Thêm điều khiển → Danh sách thả xuống:** chọn thứ nguyên kênh để lọc.

Trước khi dựng dashboard, GA4 cần đo đúng sự kiện chuyển đổi. Xem [thiết lập GA4 cho doanh nghiệp](/bai-viet/thiet-lap-ga4-cho-doanh-nghiep/).

## Bước 3: Dựng dashboard bán hàng từ Google Sheets

Chuẩn bị Sheets dạng bảng dữ liệu:

| Ngày | Mã đơn | Khách hàng | Nhân viên | Kênh | Sản phẩm | Doanh thu |
|---|---|---|---|---|---|---|
| 2027-01-05 | DH001 | Công ty A | Lan | Website | Gói X | 12000000 |

Và một trang tính mục tiêu:

| Tháng | Nhân viên | Mục tiêu |
|---|---|---|

Dashboard gợi ý:

- Thẻ: doanh thu tháng, số đơn, giá trị đơn trung bình.
- Biểu đồ cột: doanh thu theo nhân viên so với mục tiêu (dùng **kết hợp dữ liệu**).
- Biểu đồ tròn hoặc cột: doanh thu theo kênh.
- Bảng: top 10 khách hàng.

### Kết hợp dữ liệu (Blend)

Để so doanh thu với mục tiêu:

1. Chọn biểu đồ, **Kết hợp dữ liệu**.
2. Bảng trái: dữ liệu bán hàng; bảng phải: mục tiêu.
3. Điều kiện kết hợp: Nhân viên và Tháng (cần tạo trường tháng ở dữ liệu bán hàng).
4. Chỉ số: SUM(Doanh thu), SUM(Mục tiêu).

Kết hợp dữ liệu đòi hỏi khóa khớp nhau chính xác: tên nhân viên viết khác nhau một ký tự là không khớp.

## Bước 4: Trường tính toán

Trường tính toán tạo chỉ số mới từ trường có sẵn. Ví dụ:

| Mục đích | Công thức |
|---|---|
| Giá trị đơn trung bình | `SUM(Doanh thu) / COUNT_DISTINCT(Mã đơn)` |
| Tháng từ ngày | `FORMAT_DATETIME("%Y-%m", Ngày)` |
| Phân loại đơn lớn | `CASE WHEN Doanh thu >= 50000000 THEN "Đơn lớn" ELSE "Đơn thường" END` |
| Tỉ lệ hoàn thành mục tiêu | `SUM(Doanh thu) / SUM(Mục tiêu)` |
| Nhóm truy vấn thương hiệu | `CASE WHEN REGEXP_MATCH(Query, ".*(tan phat\|tấn phát).*") THEN "Thương hiệu" ELSE "Không thương hiệu" END` |

Tạo trường tính toán trong nguồn dữ liệu (dùng lại được) thay vì trong từng biểu đồ.

## Bước 5: Chia sẻ và phân quyền

| Cách chia sẻ | Khi nào dùng |
|---|---|
| Mời theo email (xem hoặc sửa) | Nội bộ, khách hàng cụ thể |
| Link cho bất kỳ ai | Báo cáo không nhạy cảm |
| Gửi email định kỳ (PDF) | Ban giám đốc muốn nhận báo cáo tuần |
| Nhúng vào website, cổng nội bộ | Báo cáo công khai hoặc trong hệ thống có đăng nhập |

Lưu ý **thông tin xác thực nguồn dữ liệu**:

- **Thông tin xác thực của chủ sở hữu:** người xem thấy dữ liệu dù không có quyền GA4. Tiện nhưng cần cẩn thận với dữ liệu nhạy cảm.
- **Thông tin xác thực của người xem:** mỗi người chỉ thấy dữ liệu họ có quyền ở nguồn.

## Mẹo tăng tốc và giữ dashboard gọn

1. **Tối đa khoảng 10–15 biểu đồ mỗi trang;** tách nhiều trang theo chủ đề.
2. **Dùng trích xuất dữ liệu** (Extract data) cho nguồn lớn, lịch làm mới hằng ngày.
3. **Tổng hợp trước trong Sheets hoặc BigQuery** thay vì kết hợp dữ liệu phức tạp trong Looker Studio.
4. **Đặt chủ đề, màu thống nhất;** dùng một màu nhấn cho số cần chú ý.
5. **Ghi chú định nghĩa chỉ số** ngay trên dashboard.
6. **Ghi thời điểm cập nhật dữ liệu.**

Xem [nguyên tắc thiết kế dashboard dễ đọc](/bai-viet/nguyen-tac-thiet-ke-dashboard-de-doc/).

## Lỗi thường gặp

| Lỗi | Nguyên nhân | Cách xử lý |
|---|---|---|
| Số GA4 trên Looker Studio khác giao diện GA4 | Lấy mẫu, ngưỡng dữ liệu, phạm vi thứ nguyên khác nhau | Kiểm tra cùng phạm vi ngày, cùng thứ nguyên; chấp nhận chênh lệch nhỏ |
| Biểu đồ báo lỗi cấu hình | Kết hợp thứ nguyên và chỉ số không tương thích (phạm vi người dùng và sự kiện) | Chọn thứ nguyên cùng phạm vi |
| Kết hợp dữ liệu trả về trống | Khóa không khớp, định dạng khác | Chuẩn hóa khóa trong nguồn |
| Báo cáo chậm | Quá nhiều biểu đồ, dữ liệu chi tiết lớn | Trích xuất, tổng hợp trước |
| Mất dữ liệu khi nhân viên nghỉ | Nguồn dữ liệu đứng tên tài khoản cá nhân | Chuyển quyền sở hữu sang tài khoản công ty |
| Lỗi hạn mức API | Quá nhiều truy vấn đến GA4 | Giảm biểu đồ, dùng trích xuất, xuất GA4 sang BigQuery |

## Dashboard SEO từ Search Console

Trang riêng cho SEO giúp theo dõi hiệu quả nội dung:

- Thẻ: lượt nhấp, lượt hiển thị, CTR trung bình, vị trí trung bình (so kỳ trước).
- Chuỗi thời gian: lượt nhấp và lượt hiển thị theo ngày.
- Bảng truy vấn: lọc bỏ truy vấn thương hiệu bằng trường tính toán để thấy tăng trưởng thật từ nội dung.
- Bảng trang đích: trang nào mang nhiều lượt nhấp, trang nào hiển thị nhiều nhưng CTR thấp (ứng viên sửa title, meta).

Lưu ý: trình kết nối Search Console có hai loại bảng (theo trang web và theo URL). Chọn đúng loại theo câu hỏi. Xem [tối ưu title và meta để tăng CTR](/bai-viet/toi-uu-title-meta-tang-ctr/).

## Gửi báo cáo định kỳ cho ban giám đốc

1. Mở báo cáo, chọn **Chia sẻ → Lên lịch gửi email**.
2. Chọn người nhận, tần suất (hằng tuần thứ Hai, 8 giờ sáng chẳng hạn), trang cần gửi.
3. Đặt phạm vi ngày mặc định của báo cáo là "7 ngày qua" hoặc "Tháng này" để nội dung email luôn đúng kỳ.

Báo cáo gửi định kỳ giúp dashboard được xem thật, thay vì nằm im trong thư mục.

## Mẫu báo cáo có sẵn: dùng thế nào

Kho mẫu của Looker Studio và cộng đồng có nhiều mẫu dashboard GA4, Search Console, Ads. Cách dùng hợp lý:

- Dùng mẫu để học cách bố trí và cấu hình biểu đồ.
- Thay nguồn dữ liệu bằng nguồn của bạn.
- Xóa biểu đồ không trả lời câu hỏi của bạn.
- Kiểm tra định nghĩa chỉ số trong mẫu có khớp cách bạn đo không.

Không nên giữ nguyên mẫu 30 biểu đồ chỉ vì trông chuyên nghiệp.

## Khi nào nên chuyển sang giải pháp khác

| Dấu hiệu | Hướng đi |
|---|---|
| Cần kết hợp nhiều nguồn phức tạp, dữ liệu lớn | Kho dữ liệu (BigQuery…) + Looker Studio hoặc công cụ BI |
| Cần phân quyền theo vùng, chi nhánh, nhân viên | Công cụ BI có phân quyền dòng hoặc dashboard may đo |
| Đại lý, khách hàng cần đăng nhập xem dữ liệu riêng | Dashboard may đo hoặc cổng khách hàng |
| Cần thao tác (giao việc, phê duyệt) trên dashboard | Dashboard trong CRM, phần mềm nội bộ |
| Dữ liệu chính nằm trong hệ thống nội bộ không có trình kết nối | Xây lớp dữ liệu và dashboard may đo |

Xem [kiến trúc dữ liệu cho dashboard](/bai-viet/kien-truc-du-lieu-cho-dashboard/) và [dashboard marketing hợp nhất](/bai-viet/dashboard-marketing-hop-nhat/).

## Tóm tắt những điểm chính

1. Looker Studio miễn phí, mạnh với dữ liệu Google và Sheets, phù hợp bắt đầu dashboard.
2. Chuẩn bị câu hỏi, chỉ số và dữ liệu Sheets sạch trước khi kéo thả.
3. Dùng thẻ chỉ số, chuỗi thời gian, bảng, bộ lọc ngày cho dashboard marketing và bán hàng.
4. Trường tính toán và kết hợp dữ liệu mở rộng khả năng, nhưng cần khóa dữ liệu khớp.
5. Chuyển sang kho dữ liệu, BI hoặc may đo khi cần nhiều nguồn, phân quyền chi tiết, người xem bên ngoài.

## Làm cùng Tấn Phát Digital

Tấn Phát Digital dựng dashboard trên Looker Studio khi phù hợp và [thiết kế dashboard may đo](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) khi doanh nghiệp cần nhiều nguồn, phân quyền chi tiết hoặc tích hợp CRM. Xem [dịch vụ thiết kế Dashboard doanh nghiệp](/bai-viet/dich-vu-thiet-ke-dashboard-doanh-nghiep/) và [chi phí thiết kế dashboard](/bai-viet/chi-phi-thiet-ke-dashboard/).

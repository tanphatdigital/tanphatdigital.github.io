---
title: "Cách đọc báo cáo Hiệu suất trong Google Search Console cho doanh nghiệp"
description: "Hướng dẫn đọc báo cáo Hiệu suất Search Console: lượt nhấp, hiển thị, CTR, vị trí; bộ lọc, so sánh kỳ, regex; 8 phân tích hữu ích cho doanh nghiệp, cách đọc sai thường gặp và kế hoạch hành động."
pubDate: 2027-01-12
category: seo
tags: ["Search Console", "Báo cáo SEO", "Phân tích dữ liệu"]
mainKeyword: "báo cáo hiệu suất Search Console"
secondaryKeywords: ["Google Search Console", "cách dùng Search Console", "CTR là gì", "vị trí trung bình", "lọc truy vấn regex Search Console", "phân tích từ khóa Search Console"]
service: seo
cover: { id: 669609, slug: "person-holding-silver-macbook-on-black-surface-669609", alt: "Người dùng xem số liệu trên laptop" }
faq:
  - q: "Vì sao số lượt nhấp trong Search Console khác số phiên tìm kiếm tự nhiên trong GA4?"
    a: "Hai công cụ đo khác nhau: Search Console đếm lượt nhấp trên kết quả Google; GA4 đếm phiên trên website, phụ thuộc đồng ý cookie, trình chặn quảng cáo, thời gian tải mã đo. Chênh lệch là bình thường; nên dùng mỗi công cụ cho câu hỏi phù hợp."
  - q: "Vị trí trung bình 8 có nghĩa là trang đang ở vị trí 8?"
    a: "Không chính xác. Đó là trung bình của vị trí cao nhất mà trang xuất hiện trong mỗi lần hiển thị, qua nhiều truy vấn, thiết bị, địa điểm. Nên xem vị trí theo từng truy vấn cụ thể."
  - q: "Search Console lưu dữ liệu bao lâu?"
    a: "Báo cáo Hiệu suất hiển thị khoảng 16 tháng. Muốn lưu lâu hơn, xuất dữ liệu định kỳ hoặc dùng tính năng xuất hàng loạt sang BigQuery."
  - q: "Vì sao nhiều truy vấn không hiển thị trong báo cáo?"
    a: "Google ẩn một số truy vấn hiếm để bảo vệ quyền riêng tư người dùng. Vì vậy tổng lượt nhấp theo truy vấn thường nhỏ hơn tổng lượt nhấp theo trang."
---

Google Search Console là công cụ miễn phí cho biết website xuất hiện trên Google như thế nào: với truy vấn nào, bao nhiêu lần, được nhấp bao nhiêu, ở vị trí nào. Báo cáo **Hiệu suất** là nơi doanh nghiệp nên mở mỗi tháng, nhưng nhiều người chỉ nhìn biểu đồ tổng rồi đóng lại.

Bài này hướng dẫn **đọc báo cáo Hiệu suất Search Console** cho người không chuyên: bốn chỉ số, bộ lọc, so sánh, regex, tám phân tích hữu ích cho doanh nghiệp, những cách đọc sai thường gặp và cách biến số liệu thành việc cần làm.

## Bốn chỉ số chính

| Chỉ số | Ý nghĩa | Lưu ý |
|---|---|---|
| Lượt nhấp | Số lần người dùng nhấp từ kết quả Google vào website | Chỉ số gần nhất với giá trị kinh doanh |
| Lượt hiển thị | Số lần một liên kết đến website xuất hiện trên kết quả người dùng thấy | Tăng hiển thị là tín hiệu sớm |
| CTR | Lượt nhấp ÷ lượt hiển thị | Phụ thuộc vị trí, loại truy vấn, tính năng trên kết quả |
| Vị trí trung bình | Trung bình vị trí cao nhất của website trong các lần hiển thị | Dễ hiểu sai khi xem tổng |

## Các chiều dữ liệu (tab)

| Tab | Dùng để |
|---|---|
| Truy vấn | Biết người dùng tìm gì để thấy website |
| Trang | Biết trang nào nhận hiển thị, nhấp |
| Quốc gia | Thị trường |
| Thiết bị | Di động, máy tính, máy tính bảng |
| Giao diện tìm kiếm | Kết quả nhiều định dạng, đoạn trích, video… |
| Ngày | Xu hướng theo thời gian |

## Các thao tác cơ bản

### Chọn loại tìm kiếm

Mặc định là **Web**. Có thể chọn **Hình ảnh**, **Video**, **Tin tức** để xem riêng.

### Chọn khoảng thời gian và so sánh

- Chọn 3 tháng, 6 tháng, 12 tháng để thấy xu hướng.
- Dùng **So sánh**: 3 tháng gần nhất với 3 tháng trước, hoặc cùng kỳ năm trước (để loại trừ mùa vụ).

### Bộ lọc

- **Truy vấn chứa / không chứa:** tách truy vấn thương hiệu và không thương hiệu.
- **Trang chứa:** xem riêng nhóm trang (ví dụ `/dich-vu/`, `/blog/`).
- **Regex (biểu thức chính quy):** lọc nhiều mẫu cùng lúc.

### Ví dụ regex hữu ích

| Mục đích | Regex |
|---|---|
| Truy vấn thương hiệu | `tan ?phat\|tấn ?phát` |
| Truy vấn dạng câu hỏi | `^(cách\|làm sao\|tại sao\|có nên\|bao nhiêu\|là gì)\|là gì$\|bao nhiêu` |
| Truy vấn chi phí | `giá\|chi phí\|bao nhiêu tiền\|báo giá` |
| Truy vấn địa phương | `tphcm\|hcm\|hồ chí minh\|sài gòn\|quận` |
| Truy vấn dài (từ 6 từ trở lên) | `^(\S+\s){5,}\S+$` |

## 8 phân tích hữu ích cho doanh nghiệp

### 1. Tăng trưởng thật: tách truy vấn thương hiệu

Lọc **truy vấn không khớp regex thương hiệu**. Lượt nhấp không thương hiệu tăng nghĩa là SEO mang khách mới; truy vấn thương hiệu phản ánh độ nhận biết.

### 2. Trang gần trang đầu (cơ hội nhanh)

Tab Trang hoặc Truy vấn, bật cả 4 chỉ số, lọc **vị trí lớn hơn 7 và nhỏ hơn 21**, sắp xếp theo lượt hiển thị. Đây là các trang, truy vấn có nhiều người tìm và đã gần trang đầu; cải thiện nội dung, liên kết nội bộ có thể đưa lên.

### 3. Hiển thị cao, CTR thấp

Sắp xếp theo lượt hiển thị, xem trang có CTR thấp so với vị trí. Thường cần sửa title, meta description cho rõ lợi ích, khớp ý định. Xem [tối ưu title và meta để tăng CTR](/bai-viet/toi-uu-title-meta-tang-ctr/).

### 4. Trang giảm lượt nhấp

So sánh hai kỳ, tab Trang, sắp xếp theo chênh lệch lượt nhấp. Trang giảm nhiều là ứng viên cập nhật. Xem [cập nhật nội dung cũ](/bai-viet/cap-nhat-noi-dung-cu-content-refresh/).

### 5. Ý tưởng nội dung từ truy vấn thật

Lọc truy vấn dạng câu hỏi (regex ở trên). Những câu hỏi website đang hiển thị nhưng chưa có bài trả lời trực tiếp là đề tài nên viết hoặc bổ sung vào bài hiện có.

### 6. Một trang, nhiều truy vấn

Bấm vào một trang (bộ lọc trang = URL đó), chuyển sang tab Truy vấn: thấy trang đang được tìm thấy với những từ nào. Có thể phát hiện truy vấn chưa được trả lời trong bài.

### 7. Một truy vấn, nhiều trang

Bấm vào một truy vấn, chuyển sang tab Trang: nếu nhiều trang thay nhau nhận hiển thị, có thể đang ăn thịt từ khóa. Xem [keyword cannibalization](/bai-viet/keyword-cannibalization-an-thit-tu-khoa/).

### 8. Di động và máy tính

Tab Thiết bị: nếu CTR hoặc vị trí trên di động thấp hơn nhiều so với máy tính, kiểm tra trải nghiệm di động, tốc độ. Xem [Core Web Vitals](/bai-viet/core-web-vitals-do-va-toi-uu/).

## Những cách đọc sai thường gặp

| Đọc sai | Thực tế |
|---|---|
| Vị trí trung bình toàn website giảm là xấu | Có thể do website bắt đầu xuất hiện cho nhiều truy vấn mới ở vị trí thấp; xem theo truy vấn |
| CTR toàn site giảm là xấu | Có thể do lượt hiển thị tăng mạnh ở vị trí thấp; xem theo trang |
| Lượt nhấp giảm tháng này so với tháng trước | Có thể do mùa vụ, số ngày trong tháng, ngày lễ; so cùng kỳ năm trước |
| Tổng lượt nhấp theo truy vấn nhỏ hơn theo trang là lỗi | Do truy vấn ẩn danh bị lược bớt |
| Số liệu ngày hôm qua thấp | Dữ liệu có độ trễ, vài ngày gần nhất chưa đầy đủ |
| Vị trí 1 thì CTR phải cao | Kết quả có quảng cáo, AI Overviews, đoạn trích có thể giảm CTR |

## Biến số liệu thành việc cần làm

Mỗi tháng, từ báo cáo Hiệu suất, lập danh sách việc:

| Phát hiện | Việc cần làm | Người làm |
|---|---|---|
| 5 trang vị trí 8–20, hiển thị cao | Bổ sung nội dung, liên kết nội bộ | Nội dung |
| 3 trang CTR thấp | Viết lại title, meta | Nội dung |
| 2 trang giảm mạnh | Chẩn đoán, cập nhật | SEO |
| 10 câu hỏi chưa có bài | Đưa vào kế hoạch nội dung | Nội dung |
| Truy vấn bị nhiều trang chia | Gộp, phân hóa | SEO |

Xem [báo cáo SEO hằng tháng gồm gì](/bai-viet/bao-cao-seo-hang-thang-gom-gi/).

## Ví dụ đọc báo cáo của một website dịch vụ

Một công ty vệ sinh công nghiệp xem báo cáo Hiệu suất 3 tháng gần nhất so cùng kỳ năm trước:

| Quan sát | Diễn giải | Việc làm |
|---|---|---|
| Tổng lượt nhấp tăng 30%, nhưng lọc bỏ thương hiệu chỉ tăng 5% | Phần lớn tăng do thương hiệu được biết nhiều hơn (quảng cáo, giới thiệu) | SEO cần đẩy mạnh nội dung không thương hiệu |
| Trang "vệ sinh nhà xưởng" vị trí 11, hiển thị cao | Cơ hội gần trang đầu | Bổ sung quy trình, bảng giá tham khảo, dự án; thêm liên kết nội bộ |
| Trang "vệ sinh văn phòng" vị trí 4, CTR thấp hơn các trang cùng vị trí | Title chưa hấp dẫn | Viết lại title nêu rõ khu vực, thời gian, báo giá |
| Truy vấn "vệ sinh kính tòa nhà bao nhiêu tiền" có hiển thị nhưng chưa có bài | Ý tưởng nội dung | Viết bài chi phí vệ sinh kính tòa nhà |
| CTR di động thấp hơn máy tính nhiều | Trải nghiệm di động hoặc kết quả di động có nhiều tính năng khác | Kiểm tra tốc độ, giao diện di động |

Từ năm quan sát, công ty có năm việc cụ thể cho tháng tới, thay vì chỉ ghi nhận "lượt nhấp tăng 30%". Tháng sau, họ quay lại đúng các trang, truy vấn này để xem việc đã làm có tác động hay không.

## Theo dõi truy vấn từ tính năng AI

Google có các báo cáo, bộ lọc liên quan đến hiệu suất trong các tính năng AI của Search; cách hiển thị có thể thay đổi theo thời gian. Khi đọc báo cáo, lưu ý:

- Lượt hiển thị có thể tăng khi trang được dùng làm nguồn trong câu trả lời AI, trong khi lượt nhấp không tăng tương ứng.
- So sánh CTR trước và sau khi AI Overviews xuất hiện cho nhóm truy vấn thông tin.
- Theo dõi thêm truy vấn thương hiệu như tín hiệu gián tiếp của hiện diện trên AI.

Xem [AI Overviews, AI Mode ảnh hưởng doanh nghiệp Việt](/bai-viet/ai-overviews-ai-mode-anh-huong-doanh-nghiep-viet/) và [đo lường hiệu quả GEO](/bai-viet/do-luong-hieu-qua-geo/).

## Kết hợp với các báo cáo khác trong Search Console

| Báo cáo | Câu hỏi |
|---|---|
| Trang (Lập chỉ mục) | Trang quan trọng đã được lập chỉ mục chưa? Xem [đã thu thập nhưng chưa lập chỉ mục](/bai-viet/da-thu-thap-du-lieu-chua-lap-chi-muc/) |
| Kiểm tra URL | Một trang cụ thể có vấn đề gì? |
| Sitemap | Sitemap đã được đọc chưa? |
| Core Web Vitals | Trang nào chậm theo dữ liệu thật? |
| Cải tiến (schema) | Dữ liệu có cấu trúc có lỗi không? |
| Liên kết | Trang nào được liên kết nhiều? |
| Hành động thủ công, Vấn đề bảo mật | Có bị phạt, bị tấn công không? |

## Kết nối Search Console với GA4 và Looker Studio

- **Liên kết Search Console với GA4** để xem truy vấn, trang đích cùng hành vi trên website.
- **Looker Studio** để tạo dashboard SEO tự động, lọc thương hiệu, gửi định kỳ. Xem [hướng dẫn Looker Studio](/bai-viet/huong-dan-looker-studio-cho-doanh-nghiep/).
- **Xuất hàng loạt sang BigQuery** nếu website lớn, cần lưu dữ liệu lâu hơn 16 tháng và phân tích sâu.

## Quyền truy cập: ai được xem

- Chủ sở hữu thuộc doanh nghiệp (email công ty).
- Đơn vị SEO, nhân viên: quyền đầy đủ hoặc hạn chế tùy việc.
- Rà soát danh sách người dùng định kỳ, gỡ người đã nghỉ, đơn vị đã ngừng hợp tác.
- Dùng thuộc tính miền (Domain property) để bao gồm mọi phiên bản http, https, www và tên miền phụ.

## Lịch xem báo cáo gợi ý

| Tần suất | Việc |
|---|---|
| Hằng tuần (10 phút) | Xem biểu đồ tổng, phát hiện bất thường đột ngột |
| Hằng tháng (1 giờ) | Tám phân tích ở trên, lập danh sách việc |
| Hằng quý | So cùng kỳ năm trước, đánh giá chiến lược |
| Khi có thay đổi lớn (ra mắt website, cập nhật thuật toán) | Theo dõi hằng ngày 2–4 tuần |

## Tóm tắt những điểm chính

1. Báo cáo Hiệu suất có bốn chỉ số: lượt nhấp, hiển thị, CTR, vị trí; đọc theo truy vấn và trang, không chỉ tổng.
2. Dùng bộ lọc, so sánh kỳ, regex để tách thương hiệu, tìm câu hỏi, nhóm trang.
3. Tám phân tích hữu ích: tăng trưởng không thương hiệu, trang gần trang đầu, CTR thấp, trang giảm, ý tưởng nội dung, truy vấn theo trang, trang theo truy vấn, thiết bị.
4. Tránh đọc sai vị trí trung bình, CTR tổng, so sánh không tính mùa vụ.
5. Mỗi tháng biến số liệu thành danh sách việc cụ thể.

## Làm cùng Tấn Phát Digital

Trong [dịch vụ SEO website](https://tanphatdigital.com/vi/services/seo-website), Tấn Phát Digital phân tích Search Console mỗi tháng, chuyển thành danh sách việc và báo cáo kết quả bằng lượt nhấp không thương hiệu, trang mục tiêu, chuyển đổi. Xem [audit SEO website](/bai-viet/audit-seo-website/) và [thiết lập GA4](/bai-viet/thiet-lap-ga4-cho-doanh-nghiep/).

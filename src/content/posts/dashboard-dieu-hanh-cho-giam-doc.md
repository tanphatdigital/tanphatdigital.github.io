---
title: "Dashboard điều hành cho giám đốc: 12 chỉ số nên có và cách đọc trong 5 phút"
description: "Thiết kế dashboard điều hành cho chủ doanh nghiệp SME: chỉ số dẫn dắt và kết quả, 12 KPI gợi ý theo nhóm, chỉ số theo ngành, bố cục một màn hình, cảnh báo và thói quen đọc dashboard hằng tuần."
pubDate: 2026-12-03
category: crm-dashboard
tags: ["Dashboard điều hành", "KPI", "Thiết kế Dashboard"]
mainKeyword: "dashboard điều hành"
secondaryKeywords: ["dashboard cho giám đốc", "KPI điều hành doanh nghiệp", "báo cáo quản trị cho CEO", "chỉ số kinh doanh quan trọng", "dashboard quản lý doanh nghiệp", "executive dashboard"]
service: crm
cover: { id: 37685036, slug: "businessman-analyzing-data-on-digital-tablet-37685036", alt: "Giám đốc xem dữ liệu kinh doanh trên máy tính bảng" }
faq:
  - q: "Dashboard điều hành nên có bao nhiêu chỉ số?"
    a: "Khoảng 8–12 chỉ số trên màn hình chính là hợp lý. Nhiều hơn khiến người xem không biết nhìn vào đâu. Các chỉ số chi tiết nên nằm ở dashboard cấp phòng ban."
  - q: "Nên xem dashboard điều hành bao lâu một lần?"
    a: "Phần lớn chỉ số điều hành phù hợp xem theo tuần. Một vài chỉ số như tiền mặt, đơn hàng lớn bất thường nên có cảnh báo tức thì thay vì phải mở dashboard."
  - q: "Ai nên chịu trách nhiệm dữ liệu trên dashboard điều hành?"
    a: "Mỗi chỉ số cần một người phụ trách cụ thể, thường là trưởng phòng sở hữu dữ liệu nguồn: kế toán trưởng cho tài chính, trưởng kinh doanh cho doanh số và pipeline, trưởng marketing cho chi phí và lead."
  - q: "Doanh nghiệp nhỏ có cần dashboard điều hành không?"
    a: "Doanh nghiệp từ vài chục nhân sự hoặc có nhiều kênh bán hàng thường được lợi rõ. Doanh nghiệp rất nhỏ có thể bắt đầu bằng một bảng Google Sheets chuẩn hóa kết hợp Looker Studio."
---

Dashboard cho giám đốc khác dashboard cho trưởng phòng. Trưởng phòng cần chi tiết để hành động trong phạm vi của mình. Giám đốc cần **biết công ty có đang đi đúng hướng không, và nếu không thì vấn đề nằm ở đâu, ai cần được hỏi**, trong khoảng 5 phút mỗi sáng thứ Hai.

Bài này hướng dẫn thiết kế **dashboard điều hành** cho chủ doanh nghiệp và ban giám đốc SME: chọn chỉ số thế nào, 12 chỉ số gợi ý, chỉ số theo ngành, bố cục, định nghĩa, cảnh báo, và thói quen dùng dashboard để nó thực sự thay đổi cách công ty vận hành.

## Dashboard điều hành khác các dashboard khác thế nào

| | Dashboard điều hành | Dashboard phòng ban |
|---|---|---|
| Người dùng | Giám đốc, ban lãnh đạo | Trưởng phòng, nhân viên |
| Câu hỏi | Công ty có đúng hướng không? | Bộ phận tôi đang làm thế nào? |
| Số chỉ số | 8–12 | Có thể nhiều hơn |
| Tần suất | Hằng tuần, có cảnh báo tức thì | Hằng ngày |
| Độ chi tiết | Tổng hợp, bấm để đào sâu | Chi tiết đến từng giao dịch |

Dashboard điều hành tốt không thay thế dashboard phòng ban. Nó là **lớp trên cùng**, mỗi con số có thể bấm vào để đi xuống dashboard chi tiết như [dashboard bán hàng](/bai-viet/dashboard-ban-hang-thoi-gian-thuc/), [dashboard marketing](/bai-viet/dashboard-marketing-hop-nhat/) hay [dashboard vận hành](/bai-viet/dashboard-van-hanh-kho-va-don-hang/).

## Chỉ số kết quả và chỉ số dẫn dắt

- **Chỉ số kết quả (lagging)** cho biết chuyện gì đã xảy ra: doanh thu, lợi nhuận, số khách mới. Khi thấy chúng xấu thì thường đã muộn để thay đổi kết quả của kỳ đó.
- **Chỉ số dẫn dắt (leading)** báo trước chuyện sắp xảy ra: số lead mới, giá trị pipeline, đơn hàng chờ giao, công nợ sắp đến hạn, số khiếu nại chưa xử lý.

Ví dụ: doanh thu tháng 3 thấp (kết quả) thường đã được báo trước bởi số lead tháng 1–2 giảm và pipeline mỏng đi (dẫn dắt). Dashboard điều hành tốt đặt chỉ số dẫn dắt ở vị trí dễ thấy để còn thời gian hành động.

## 12 chỉ số gợi ý cho doanh nghiệp SME

| Nhóm | Chỉ số | Loại | Câu hỏi trả lời |
|---|---|---|---|
| Doanh thu | Doanh thu tháng so với mục tiêu và cùng kỳ | Kết quả | Có đạt kế hoạch không? |
| | Biên lợi nhuận gộp | Kết quả | Bán nhiều có lãi không? |
| Bán hàng | Giá trị pipeline 30–90 ngày tới | Dẫn dắt | Quý tới có đủ "hàng" không? |
| | Số lead mới và tỉ lệ chuyển đổi | Dẫn dắt | Đầu vào có khỏe không? |
| | Giá trị đơn trung bình | Kết quả | Khách mua nhiều hay ít? |
| Marketing | Chi phí trên mỗi khách hàng mới (CAC) | Kết quả | Có khách mới đắt hay rẻ? |
| Khách hàng | Tỉ lệ khách mua lại / gia hạn | Kết quả | Khách có quay lại không? |
| | Số khiếu nại chưa xử lý | Dẫn dắt | Có rủi ro mất khách không? |
| Vận hành | Đơn hàng / dự án trễ hạn | Dẫn dắt | Có cam kết nào sắp vỡ? |
| Tài chính | Tiền mặt khả dụng | Kết quả | Có đủ tiền vận hành không? |
| | Công nợ phải thu quá hạn | Dẫn dắt | Tiền có bị kẹt ở khách không? |
| Nhân sự | Doanh thu trên mỗi nhân sự | Kết quả | Năng suất có tăng không? |

Đây là điểm xuất phát. Mỗi doanh nghiệp sẽ thay vài chỉ số cho phù hợp mô hình kinh doanh.

## Chỉ số đặc thù theo ngành

| Ngành | Chỉ số nên thêm |
|---|---|
| Bất động sản | Tỉ lệ hấp thụ giỏ hàng, số giữ chỗ, tiến độ thu tiền theo đợt |
| Giáo dục, đào tạo | Tỉ lệ lấp đầy lớp, tỉ lệ tái đăng ký, lead → học thử → ghi danh |
| Bán lẻ, thương mại điện tử | Doanh thu theo kênh, tỉ lệ hoàn, số ngày tồn kho |
| Sản xuất | Hiệu suất thiết bị, tỉ lệ lỗi, đơn hàng đúng hạn |
| Dịch vụ B2B, agency | Giá trị hợp đồng ký mới, tỉ lệ sử dụng nhân sự, dự án vượt ngân sách |
| Nhà hàng, F&B | Doanh thu theo cơ sở, chi phí nguyên liệu trên doanh thu, đánh giá trung bình |

## Bố cục một màn hình

```text
┌──────────────────────────────────────────────────────────────┐
│ Doanh thu tháng │ % mục tiêu │ Tiền mặt │ Nợ quá hạn │ Pipeline │ ← thẻ số
├───────────────────────────────┬──────────────────────────────┤
│ Doanh thu theo tuần           │ Pipeline theo giai đoạn      │ ← xu hướng
│ (so với cùng kỳ, mục tiêu)    │                              │
├───────────────────────────────┼──────────────────────────────┤
│ Lead & chuyển đổi theo kênh   │ Cần chú ý:                   │ ← ngoại lệ
│                               │ đơn trễ · khiếu nại · công nợ │
└───────────────────────────────┴──────────────────────────────┘
```

Nguyên tắc:

- **Hàng trên cùng:** 4–6 con số quan trọng nhất, kèm so sánh (mục tiêu, cùng kỳ) và màu trạng thái.
- **Giữa:** xu hướng theo thời gian. Một con số đứng riêng không nói được nhiều.
- **Dưới:** danh sách ngoại lệ cần xử lý, mỗi dòng có người phụ trách.
- Mọi con số đều **bấm vào được** để xem chi tiết.
- Có **bộ lọc** thời gian, chi nhánh, sản phẩm cố định ở đầu màn hình.

### Phiên bản di động

Nhiều giám đốc xem dashboard trên điện thoại buổi sáng. Phiên bản di động nên xếp dọc các thẻ số, mỗi thẻ có sparkline nhỏ, danh sách ngoại lệ ở cuối. Không cố nhét biểu đồ phức tạp vào màn hình nhỏ.

Chi tiết về chọn biểu đồ, màu sắc trong bài [10 nguyên tắc thiết kế dashboard dễ đọc](/bai-viet/nguyen-tac-thiet-ke-dashboard-de-doc/).

## Định nghĩa chỉ số: phần quan trọng nhất

"Doanh thu" là doanh thu theo hóa đơn, theo hợp đồng ký, hay theo tiền đã thu? "Khách hàng mới" là khách mua lần đầu hay khách ký hợp đồng mới? Mỗi phòng ban hiểu một kiểu thì cuộc họp sẽ tốn thời gian cãi số liệu thay vì ra quyết định.

Trước khi thiết kế, cần một **từ điển chỉ số**:

| Trường | Ví dụ |
|---|---|
| Tên chỉ số | Công nợ phải thu quá hạn |
| Định nghĩa | Tổng số tiền khách hàng chưa thanh toán sau hạn thanh toán trên hóa đơn |
| Công thức | Tổng (giá trị hóa đơn − đã thu) với ngày hạn < hôm nay |
| Nguồn | Phần mềm kế toán |
| Tần suất cập nhật | Hằng ngày |
| Người phụ trách | Kế toán trưởng |
| Ngưỡng cảnh báo | Một khách quá hạn trên N ngày hoặc tổng vượt X |

## Cảnh báo thay vì chờ xem

Một số tình huống không nên đợi đến khi giám đốc mở dashboard:

- Tiền mặt dưới ngưỡng an toàn.
- Một khách hàng lớn có công nợ quá hạn.
- Số lead mới trong ngày giảm bất thường (form website hoặc quảng cáo có thể đang lỗi).
- Đơn hàng giá trị lớn bị hủy.
- Dữ liệu từ một nguồn ngừng cập nhật.

Cảnh báo gửi qua Zalo hoặc email, kèm link đến đúng màn hình chi tiết. Nhưng đừng cảnh báo quá nhiều: mỗi cảnh báo phải đáng để giám đốc dừng việc đang làm.

## Thói quen đọc dashboard 5 phút

1. **Nhìn hàng thẻ số:** có chỉ số nào màu đỏ không?
2. **Nhìn xu hướng:** tuần này so với các tuần trước tốt lên hay xấu đi?
3. **Nhìn danh sách ngoại lệ:** việc gì cần hỏi ai?
4. **Ghi lại 1–3 câu hỏi** cho cuộc họp giao ban.

Khi giám đốc dùng dashboard trong họp giao ban và hỏi trực tiếp người phụ trách về chỉ số màu đỏ, các phòng ban sẽ tự cập nhật dữ liệu đầy đủ, đúng hạn. Đây cũng là cách hiệu quả nhất để [CRM được dùng thật](/bai-viet/do-luong-hieu-qua-crm/).

## Ví dụ: đọc dashboard khi doanh thu tuần giảm

Giả sử sáng thứ Hai, thẻ "Doanh thu tuần" chuyển đỏ: thấp hơn mục tiêu đáng kể. Đọc dashboard đúng cách là đi từ kết quả ngược về nguyên nhân:

1. **Bấm vào doanh thu tuần:** chia theo kênh, theo chi nhánh. Phát hiện kênh online giảm mạnh, các kênh khác bình thường.
2. **Xem chỉ số dẫn dắt của kênh online:** số lead mới từ website giảm hơn một nửa từ thứ Tư.
3. **Xem dashboard marketing:** chi phí quảng cáo vẫn chi đều, lượt nhấp bình thường, nhưng số form gửi giảm.
4. **Kết luận sơ bộ:** có thể form trên landing page bị lỗi từ thứ Tư. Giao người phụ trách kiểm tra ngay.

Không có dashboard, tình huống này thường chỉ được phát hiện khi báo cáo cuối tháng, sau vài tuần mất lead. Với dashboard và cảnh báo "lead mới giảm bất thường", nó có thể được phát hiện ngay trong ngày thứ Tư.

Ví dụ cũng cho thấy vì sao dashboard điều hành cần **liên kết xuống dashboard phòng ban**: giám đốc không cần tự phân tích mọi thứ, nhưng cần đi được từ con số tổng đến đúng người, đúng vấn đề trong vài lần bấm.

## Họp giao ban với dashboard

Một cấu trúc họp 30 phút gợi ý:

| Thời gian | Nội dung |
|---|---|
| 5 phút | Cả nhóm nhìn hàng thẻ số và xu hướng |
| 15 phút | Từng chỉ số đỏ: người phụ trách giải thích nguyên nhân, đề xuất hành động |
| 5 phút | Danh sách ngoại lệ: phân công xử lý |
| 5 phút | Chốt việc, người làm, hạn |

Họp ngắn hơn, tập trung hơn vì không còn ai mất thời gian trình bày lại số liệu.

## Nguồn dữ liệu và kiến trúc

Dashboard điều hành thường cần dữ liệu từ CRM, phần mềm kế toán, nền tảng quảng cáo, hệ thống kho. Không nên để dashboard gọi trực tiếp từng hệ thống mỗi lần mở. Cách bền vững là tập trung dữ liệu về một lớp chuẩn hóa, định nghĩa chỉ số một lần ở đó. Xem [kiến trúc dữ liệu cho dashboard](/bai-viet/kien-truc-du-lieu-cho-dashboard/).

Nếu báo cáo hiện tại hoàn toàn bằng Excel, xem lộ trình trong bài [từ báo cáo Excel đến dashboard tự động](/bai-viet/tu-bao-cao-excel-den-dashboard-tu-dong/).

## Những lỗi thường gặp

1. **Quá nhiều chỉ số** vì ai cũng muốn chỉ số của mình lên màn hình chính.
2. **Chỉ có chỉ số kết quả**, không có chỉ số dẫn dắt.
3. **Không có so sánh**: con số đứng một mình không biết tốt hay xấu.
4. **Số liệu không khớp kế toán**, mất niềm tin ngay tuần đầu.
5. **Không có người phụ trách** cho từng chỉ số.
6. **Dashboard đẹp nhưng không ai mở**, vì không gắn với cuộc họp hay quyết định nào.

## Lộ trình triển khai

| Tuần | Việc |
|---|---|
| 1 | Buổi làm việc với ban giám đốc: câu hỏi kinh doanh, chọn chỉ số, từ điển chỉ số |
| 2–3 | Kết nối nguồn dữ liệu, chuẩn hóa, đối soát với báo cáo hiện tại |
| 4 | Thiết kế giao diện với dữ liệu thật |
| 5–6 | Lập trình hoặc dựng trên công cụ BI, cảnh báo, phân quyền |
| 7 | Dùng thử trong 2 cuộc họp giao ban, điều chỉnh |

## Tấn Phát Digital xây dashboard điều hành

Tấn Phát Digital xây [dashboard điều hành may đo](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) bắt đầu từ buổi làm từ điển chỉ số với ban giám đốc, kết nối CRM, kế toán, quảng cáo, có cảnh báo qua Zalo và phiên bản di động. Xem tổng quan trong bài [dịch vụ thiết kế dashboard doanh nghiệp](/bai-viet/dich-vu-thiet-ke-dashboard-doanh-nghiep/), hoặc liên hệ Hotline/Zalo 0374 225 294 để trao đổi.

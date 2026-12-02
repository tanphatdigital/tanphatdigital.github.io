---
title: "Dashboard điều hành cho giám đốc: 12 chỉ số nên có và cách đọc trong 5 phút"
description: "Thiết kế dashboard điều hành cho chủ doanh nghiệp SME: chọn chỉ số dẫn dắt và chỉ số kết quả, bố cục một màn hình, cảnh báo và thói quen đọc dashboard hằng tuần."
pubDate: 2026-12-06
category: crm-dashboard
tags: ["Dashboard điều hành", "KPI", "Thiết kế Dashboard"]
service: crm
cover: { id: 37685036, slug: "businessman-analyzing-data-on-digital-tablet-37685036", alt: "Giám đốc xem dữ liệu kinh doanh trên máy tính bảng" }
faq:
  - q: "Dashboard điều hành nên có bao nhiêu chỉ số?"
    a: "Khoảng 8–12 chỉ số trên màn hình chính là hợp lý. Nhiều hơn khiến người xem không biết nhìn vào đâu. Các chỉ số chi tiết nên nằm ở dashboard cấp phòng ban."
  - q: "Nên xem dashboard điều hành bao lâu một lần?"
    a: "Phần lớn chỉ số điều hành phù hợp xem theo tuần. Một vài chỉ số như tiền mặt, đơn hàng lớn bất thường nên có cảnh báo tức thì thay vì phải mở dashboard."
---

Dashboard cho giám đốc khác dashboard cho trưởng phòng. Trưởng phòng cần chi tiết để hành động. Giám đốc cần **biết công ty có đang đi đúng hướng không, và nếu không thì vấn đề nằm ở đâu**, trong khoảng 5 phút mỗi sáng thứ Hai.

## Chỉ số kết quả và chỉ số dẫn dắt

- **Chỉ số kết quả** cho biết chuyện gì đã xảy ra: doanh thu, lợi nhuận. Khi thấy chúng xấu thì thường đã muộn.
- **Chỉ số dẫn dắt** báo trước chuyện sắp xảy ra: số lead mới, giá trị pipeline, đơn hàng chờ giao.

Dashboard điều hành tốt có cả hai, và chỉ số dẫn dắt nên được đặt ở vị trí dễ thấy.

## 12 chỉ số gợi ý cho doanh nghiệp SME

| Nhóm | Chỉ số | Loại |
|---|---|---|
| Doanh thu | Doanh thu tháng so với mục tiêu và cùng kỳ | Kết quả |
| | Biên lợi nhuận gộp | Kết quả |
| Bán hàng | Giá trị pipeline 30–90 ngày tới | Dẫn dắt |
| | Số lead mới và tỉ lệ chuyển đổi | Dẫn dắt |
| | Giá trị đơn trung bình | Kết quả |
| Marketing | Chi phí trên mỗi khách hàng mới | Kết quả |
| Khách hàng | Tỉ lệ khách mua lại / gia hạn | Kết quả |
| | Số khiếu nại chưa xử lý | Dẫn dắt |
| Vận hành | Đơn hàng trễ hạn | Dẫn dắt |
| Tài chính | Tiền mặt khả dụng | Kết quả |
| | Công nợ phải thu quá hạn | Dẫn dắt |
| Nhân sự | Năng suất theo đầu người (doanh thu/nhân sự) | Kết quả |

Đây là điểm xuất phát. Mỗi ngành sẽ thay vài chỉ số: bất động sản có tỉ lệ hấp thụ giỏ hàng, giáo dục có tỉ lệ lấp đầy lớp, sản xuất có hiệu suất thiết bị.

## Bố cục một màn hình

```text
┌──────────────────────────────────────────────────────┐
│ Doanh thu tháng │ % mục tiêu │ Tiền mặt │ Nợ quá hạn │  ← thẻ số lớn
├──────────────────────────┬───────────────────────────┤
│ Doanh thu theo tuần      │ Pipeline theo giai đoạn   │  ← xu hướng
│ (so với cùng kỳ)         │                           │
├──────────────────────────┼───────────────────────────┤
│ Lead & chuyển đổi        │ Cảnh báo: đơn trễ,        │  ← vận hành
│ theo kênh                │ khiếu nại, công nợ        │
└──────────────────────────┴───────────────────────────┘
```

Nguyên tắc:

- **Hàng trên cùng:** 4–5 con số quan trọng nhất, kèm so sánh (mục tiêu, cùng kỳ) và màu trạng thái.
- **Giữa:** xu hướng theo thời gian, vì một con số đứng riêng không nói được nhiều.
- **Dưới:** danh sách ngoại lệ cần xử lý.
- Mọi con số đều **bấm vào được** để xem chi tiết.

Chi tiết về chọn biểu đồ và màu sắc trong bài [nguyên tắc thiết kế dashboard dễ đọc](/bai-viet/nguyen-tac-thiet-ke-dashboard-de-doc/).

## Định nghĩa chỉ số: phần quan trọng nhất

"Doanh thu" là doanh thu theo hóa đơn, theo hợp đồng ký, hay theo tiền đã thu? Mỗi phòng ban hiểu một kiểu thì cuộc họp sẽ tốn thời gian cãi số liệu thay vì ra quyết định. Trước khi thiết kế, cần một **từ điển chỉ số**: tên, định nghĩa, công thức, nguồn, tần suất cập nhật, người chịu trách nhiệm.

## Cảnh báo thay vì chờ xem

Một số tình huống không nên đợi đến khi giám đốc mở dashboard:

- Tiền mặt dưới ngưỡng an toàn.
- Một khách hàng lớn có công nợ quá hạn.
- Số lead mới trong ngày giảm bất thường (có thể form website hoặc quảng cáo đang lỗi).

Cảnh báo gửi qua Zalo hoặc email, kèm link đến đúng màn hình chi tiết.

## Thói quen đọc dashboard 5 phút

1. Nhìn hàng thẻ số: có chỉ số nào màu đỏ không?
2. Nhìn xu hướng: tuần này so với các tuần trước tốt hay xấu đi?
3. Nhìn danh sách ngoại lệ: việc gì cần hỏi ai?
4. Ghi lại 1–3 câu hỏi cho cuộc họp.

Khi giám đốc dùng dashboard trong họp giao ban, các phòng ban sẽ tự cập nhật dữ liệu đầy đủ. Đây cũng là cách để [CRM được dùng thật](/bai-viet/do-luong-hieu-qua-crm/).

## Nguồn dữ liệu

Dashboard điều hành thường cần dữ liệu từ CRM, phần mềm kế toán, nền tảng quảng cáo, hệ thống kho. Cách hợp nhất được mô tả trong bài [kiến trúc dữ liệu cho dashboard](/bai-viet/kien-truc-du-lieu-cho-dashboard/).

Tấn Phát Digital xây [dashboard điều hành may đo](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) bắt đầu từ buổi làm từ điển chỉ số với ban giám đốc. Xem tổng quan trong bài [dịch vụ thiết kế dashboard doanh nghiệp](/bai-viet/dich-vu-thiet-ke-dashboard-doanh-nghiep/).

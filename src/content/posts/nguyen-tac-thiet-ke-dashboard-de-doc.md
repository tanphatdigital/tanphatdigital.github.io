---
title: "10 nguyên tắc thiết kế dashboard dễ đọc: chọn biểu đồ, màu sắc và bố cục"
description: "Nguyên tắc thiết kế giao diện dashboard giúp người xem hiểu trong vài giây: thứ bậc thông tin, chọn biểu đồ đúng, dùng màu có ý nghĩa, so sánh, nhãn và hiển thị trên di động."
pubDate: 2026-12-16
category: crm-dashboard
tags: ["UI dashboard", "Trực quan hóa dữ liệu", "Thiết kế Dashboard"]
service: uiux
cover: { id: 5833793, slug: "person-using-a-black-tablet-5833793", alt: "Xem dashboard trên máy tính bảng" }
faq:
  - q: "Có nên dùng biểu đồ tròn trong dashboard?"
    a: "Hạn chế. Biểu đồ tròn chỉ dễ đọc khi có 2–3 phần với chênh lệch rõ. Với nhiều nhóm, biểu đồ cột ngang sắp xếp theo giá trị dễ so sánh hơn nhiều."
  - q: "Dashboard nên có chế độ tối không?"
    a: "Có thể thêm nếu người dùng xem lâu hoặc trên màn hình lớn trong phòng điều hành. Quan trọng là màu trạng thái vẫn phân biệt rõ ở cả hai chế độ."
---

Dashboard có dữ liệu đúng nhưng trình bày kém vẫn là dashboard thất bại: người xem phải mất vài phút mới hiểu, hoặc hiểu sai. Dưới đây là 10 nguyên tắc chúng tôi dùng khi thiết kế giao diện dashboard cho khách hàng.

## 1. Bắt đầu từ câu hỏi, không từ dữ liệu

Mỗi khối trên dashboard phải trả lời một câu hỏi cụ thể. Nếu không nói được khối đó trả lời câu hỏi gì, hãy bỏ nó đi.

## 2. Thứ bậc thông tin rõ ràng

Mắt người đọc màn hình từ trên xuống, từ trái sang phải. Đặt chỉ số quan trọng nhất ở góc trên bên trái, dạng **thẻ số lớn**. Chi tiết và bảng dữ liệu đặt phía dưới.

## 3. Con số luôn đi kèm ngữ cảnh

"Doanh thu: 2,4 tỷ" không nói được tốt hay xấu. Hãy thêm:

- So với mục tiêu: "đạt 86% mục tiêu".
- So với kỳ trước: "+12% so với tháng trước".
- Xu hướng: một biểu đồ đường nhỏ (sparkline) bên cạnh.

## 4. Chọn biểu đồ đúng mục đích

| Mục đích | Biểu đồ phù hợp | Tránh |
|---|---|---|
| Xu hướng theo thời gian | Đường | Cột 3D |
| So sánh các nhóm | Cột ngang, sắp xếp theo giá trị | Tròn nhiều phần |
| Cơ cấu (2–3 phần) | Cột chồng 100% hoặc tròn | Tròn 8 phần |
| Phễu chuyển đổi | Phễu hoặc cột ngang giảm dần | |
| Tiến độ so với mục tiêu | Thanh tiến độ, bullet chart | Đồng hồ tốc độ (tốn chỗ) |
| Chi tiết từng dòng | Bảng có định dạng có điều kiện | Biểu đồ quá dày |

## 5. Màu sắc phải có ý nghĩa

- Dùng một màu trung tính cho dữ liệu thông thường.
- Dành **màu nhấn** cho thứ cần chú ý: đỏ cho xấu, xanh cho tốt, và dùng nhất quán toàn hệ thống.
- Không dùng 10 màu khác nhau cho 10 nhóm khi không cần phân biệt từng nhóm.
- Đừng chỉ dựa vào màu: thêm biểu tượng hoặc chữ để người mù màu và người in trắng đen vẫn hiểu.

## 6. Bỏ mọi thứ không mang thông tin

Hiệu ứng 3D, bóng đổ, lưới dày, viền đậm, logo lặp lại... đều làm người đọc mất tập trung. Mỗi điểm mực trên màn hình nên mang dữ liệu.

## 7. Nhãn trực tiếp, đơn vị rõ ràng

- Ghi nhãn ngay cạnh đường biểu đồ thay vì bắt người xem dò chú thích.
- Đơn vị rõ: "tỷ đồng", "triệu", "%".
- Làm tròn hợp lý: "2,4 tỷ" dễ đọc hơn "2.413.587.000".
- Định dạng số theo kiểu Việt Nam nhất quán.

## 8. Cho phép đào sâu, nhưng không bắt buộc

Màn hình chính trả lời câu hỏi tổng thể. Bấm vào một con số mở ra chi tiết: theo chi nhánh, theo nhân viên, danh sách đơn hàng. Bộ lọc thời gian và phạm vi đặt cố định ở đầu màn hình.

## 9. Thiết kế cho nơi người dùng thực sự xem

- Giám đốc xem trên điện thoại buổi sáng → màn hình di động với các thẻ số xếp dọc.
- Phòng điều hành có TV lớn → chữ to, ít chi tiết, tự làm mới.
- Nhân viên phân tích trên máy tính → bảng chi tiết, bộ lọc nhiều.

## 10. Luôn hiển thị thời điểm cập nhật

Dòng nhỏ "Cập nhật lúc 08:15" giúp người xem biết dữ liệu có tin được không. Khi đồng bộ dữ liệu bị lỗi, dashboard phải báo rõ thay vì hiển thị số cũ như thể là số mới.

## Kiểm tra dashboard của bạn

Cho một người chưa từng xem dashboard nhìn trong 10 giây, rồi hỏi: "Tháng này công ty đang tốt hay xấu? Vì sao?". Nếu họ trả lời được, dashboard đang làm đúng việc.

## Thiết kế trước, lập trình sau

Chúng tôi luôn làm bản thiết kế dashboard trên Figma với **dữ liệu mẫu thật** trước khi lập trình. Dữ liệu giả gọn gàng thường che mất vấn đề: tên chi nhánh quá dài, một nhóm có giá trị gấp 50 lần các nhóm khác, tháng không có dữ liệu.

Tấn Phát Digital kết hợp [dịch vụ UI/UX Design](https://tanphatdigital.com/vi/services/ui-ux-design) với [thiết kế Dashboard & CRM](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) để dashboard vừa đúng số vừa dễ đọc. Xem ví dụ bố cục trong bài [dashboard điều hành cho giám đốc](/bai-viet/dashboard-dieu-hanh-cho-giam-doc/).

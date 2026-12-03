---
title: "Dashboard nhân sự và KPI: theo dõi tuyển dụng, chấm công, hiệu suất và nghỉ việc"
description: "Thiết kế dashboard nhân sự cho doanh nghiệp vừa và nhỏ: chỉ số tuyển dụng, nghỉ việc, chấm công, chi phí nhân sự, KPI theo phòng ban, đánh giá hiệu suất, phân quyền dữ liệu nhạy cảm và lỗi cần tránh."
pubDate: 2026-12-29
category: crm-dashboard
tags: ["Dashboard nhân sự", "KPI", "HR analytics"]
mainKeyword: "dashboard nhân sự"
secondaryKeywords: ["dashboard KPI", "báo cáo nhân sự", "chỉ số nhân sự", "tỉ lệ nghỉ việc", "quản lý KPI nhân viên", "HR dashboard"]
service: crm
cover: { id: 7108454, slug: "employees-having-a-meeting-inside-the-conference-room-7108454", alt: "Nhân viên họp trong phòng hội nghị" }
faq:
  - q: "Dashboard KPI có nên công khai cho toàn công ty không?"
    a: "Chỉ số tổng hợp theo phòng ban, mục tiêu chung có thể công khai để cả công ty cùng hướng tới. Kết quả của từng cá nhân chỉ nên hiển thị cho chính người đó và quản lý trực tiếp, trừ khi đội ngũ đã thống nhất khác."
  - q: "Doanh nghiệp nhỏ có cần dashboard nhân sự không?"
    a: "Với vài chục nhân sự, một bảng chỉ số đơn giản (số người, nghỉ việc, chi phí nhân sự trên doanh thu, vị trí đang tuyển) đã giúp chủ doanh nghiệp ra quyết định tốt hơn. Không cần hệ thống phức tạp ngay từ đầu."
  - q: "Đo hiệu suất nhân viên bằng số liệu có công bằng không?"
    a: "Số liệu chỉ phản ánh một phần công việc. Nên kết hợp chỉ số định lượng với đánh giá định tính của quản lý, và chọn chỉ số mà nhân viên kiểm soát được, tránh để chỉ số dẫn đến hành vi lệch mục tiêu."
  - q: "Dữ liệu nhân sự có thuộc dữ liệu nhạy cảm không?"
    a: "Một số loại như sức khỏe, tài chính cá nhân là dữ liệu cá nhân nhạy cảm; lương, đánh giá cũng là thông tin cần bảo mật cao trong nội bộ. Phân quyền chặt và ghi nhật ký là bắt buộc."
---

Chi phí nhân sự thường là khoản chi lớn nhất của doanh nghiệp dịch vụ, nhưng thông tin về con người lại nằm rải rác: hồ sơ trong file Excel của phòng nhân sự, chấm công trên máy chấm công, lương trong phần mềm kế toán, KPI trong file riêng của từng trưởng phòng, tuyển dụng trong email. Chủ doanh nghiệp khó trả lời những câu đơn giản: tỉ lệ nghỉ việc năm nay bao nhiêu, phòng nào đang thiếu người, chi phí nhân sự trên doanh thu đang tăng hay giảm.

Bài này hướng dẫn thiết kế **dashboard nhân sự** và KPI cho doanh nghiệp vừa và nhỏ: chỉ số nên có, nguồn dữ liệu, cách hiển thị cho từng vai trò, phân quyền và những sai lầm khi đo hiệu suất bằng số.

## Câu hỏi dashboard nhân sự cần trả lời

- Doanh nghiệp có bao nhiêu người, phân bổ thế nào theo phòng ban, chi nhánh?
- Ai đang nghỉ việc, ở đâu, vì sao, tỉ lệ có đáng lo không?
- Các vị trí đang tuyển tiến triển ra sao, mất bao lâu để tuyển được người?
- Chi phí nhân sự so với doanh thu, so với kế hoạch?
- Phòng ban nào đạt, chưa đạt mục tiêu?
- Ai có dấu hiệu quá tải, đi trễ, nghỉ nhiều bất thường?

## Bộ chỉ số

### Quy mô và cơ cấu

| Chỉ số | Ghi chú |
|---|---|
| Tổng nhân sự, theo phòng ban, chi nhánh, loại hợp đồng | Đầu kỳ, cuối kỳ |
| Biến động: vào mới, nghỉ việc trong kỳ | |
| Thâm niên trung bình | |
| Tỉ lệ quản lý trên nhân viên | Cấu trúc tổ chức |

### Nghỉ việc và giữ chân

| Chỉ số | Công thức gợi ý |
|---|---|
| Tỉ lệ nghỉ việc | Số người nghỉ trong kỳ / số nhân sự bình quân |
| Tỉ lệ nghỉ việc tự nguyện | Chỉ tính người chủ động nghỉ |
| Tỉ lệ nghỉ trong 90 ngày đầu | Chất lượng tuyển dụng và hội nhập |
| Lý do nghỉ việc | Từ phỏng vấn nghỉ việc, phân nhóm |
| Nghỉ việc theo quản lý trực tiếp | Phát hiện vấn đề quản lý (xem cẩn trọng) |

### Tuyển dụng

| Chỉ số | Ý nghĩa |
|---|---|
| Vị trí đang tuyển, theo phòng ban | Nhu cầu |
| Thời gian tuyển (từ mở vị trí đến nhận việc) | Tốc độ |
| Phễu ứng viên theo nguồn | Nguồn nào hiệu quả |
| Chi phí tuyển trên mỗi người | Hiệu quả chi phí |
| Tỉ lệ nhận lời mời | Sức hấp dẫn của đề nghị |

### Chấm công và thời gian

| Chỉ số | Ý nghĩa |
|---|---|
| Tỉ lệ đi làm, đi trễ, về sớm | Kỷ luật, cần xem cùng bối cảnh |
| Ngày nghỉ phép đã dùng, còn lại | Kế hoạch nhân sự |
| Giờ làm thêm theo phòng ban, cá nhân | Dấu hiệu quá tải |

### Chi phí nhân sự

| Chỉ số | Ý nghĩa |
|---|---|
| Tổng quỹ lương và chi phí liên quan | Theo tháng, so kế hoạch |
| Chi phí nhân sự trên doanh thu | Năng suất tổng thể |
| Doanh thu trên mỗi nhân sự | Năng suất |
| Chi phí làm thêm giờ | Kiểm soát |

### Đào tạo và phát triển

| Chỉ số | Ý nghĩa |
|---|---|
| Giờ đào tạo bình quân | Đầu tư vào con người |
| Tỉ lệ hoàn thành đào tạo bắt buộc | Tuân thủ |
| Tỉ lệ thăng tiến nội bộ | Cơ hội phát triển |

## KPI theo phòng ban

Dashboard KPI hiển thị mục tiêu và kết quả của từng phòng ban, liên kết với dữ liệu nguồn thay vì nhập tay:

| Phòng ban | KPI ví dụ | Nguồn |
|---|---|---|
| Kinh doanh | Doanh số, hợp đồng mới, tỉ lệ chốt | CRM |
| Marketing | Lead đạt chuẩn, chi phí trên mỗi khách hàng | CRM, quảng cáo |
| Chăm sóc khách hàng | Thời gian phản hồi, tỉ lệ gia hạn | CRM, hệ thống hỗ trợ |
| Vận hành | Tỉ lệ giao đúng hạn | Hệ thống đơn hàng |
| Kế toán | Đóng sổ đúng hạn, công nợ quá hạn | Kế toán |
| Kỹ thuật | Dự án đúng hạn, lỗi sau bàn giao | Quản lý dự án |

Khi KPI lấy trực tiếp từ hệ thống nghiệp vụ, không ai phải tổng hợp tay cuối tháng và số liệu khó bị "làm đẹp". Xem [dashboard bán hàng](/bai-viet/dashboard-ban-hang-thoi-gian-thuc/) và [dashboard marketing hợp nhất](/bai-viet/dashboard-marketing-hop-nhat/).

## Nguồn dữ liệu

| Nguồn | Dữ liệu |
|---|---|
| Hồ sơ nhân sự (phần mềm HR hoặc bảng tính chuẩn hóa) | Thông tin nhân viên, phòng ban, hợp đồng, ngày vào, ngày nghỉ |
| Máy chấm công, ứng dụng chấm công | Giờ vào ra, nghỉ phép |
| Phần mềm tính lương, kế toán | Lương, thưởng, bảo hiểm |
| Hệ thống tuyển dụng hoặc bảng theo dõi | Vị trí, ứng viên, giai đoạn |
| CRM, hệ thống nghiệp vụ | KPI kết quả công việc |
| Khảo sát nội bộ | Mức độ gắn kết, lý do nghỉ việc |

Nhiều doanh nghiệp vừa và nhỏ chưa có phần mềm nhân sự riêng. Bước đầu có thể chuẩn hóa hồ sơ nhân sự vào một bảng tính theo mẫu cố định, mỗi nhân viên một mã duy nhất dùng chung với chấm công và lương. Xem [từ báo cáo Excel đến dashboard tự động](/bai-viet/tu-bao-cao-excel-den-dashboard-tu-dong/).

## Thiết kế theo vai trò

### Ban giám đốc

- Tổng nhân sự, biến động, tỉ lệ nghỉ việc 12 tháng.
- Chi phí nhân sự trên doanh thu, so kế hoạch.
- Vị trí tuyển quan trọng đang mở.
- KPI tổng hợp theo phòng ban.
- Không cần xem chi tiết từng người.

### Trưởng phòng

- Nhân sự phòng mình: ai đang nghỉ phép, đi trễ nhiều, làm thêm nhiều.
- KPI phòng và từng thành viên trong phòng.
- Vị trí đang tuyển cho phòng.

### Phòng nhân sự

- Toàn bộ chỉ số, danh sách hợp đồng sắp hết hạn, thử việc sắp kết thúc, sinh nhật, kỷ niệm thâm niên.
- Phễu tuyển dụng chi tiết.

### Nhân viên

- KPI của chính mình so mục tiêu, ngày phép còn lại, lịch đào tạo.
- Không thấy dữ liệu của người khác.

Áp dụng các nguyên tắc [thiết kế dashboard dễ đọc](/bai-viet/nguyen-tac-thiet-ke-dashboard-de-doc/).

## Phân quyền và bảo mật

Dữ liệu nhân sự là loại dữ liệu nhạy cảm nhất trong doanh nghiệp:

- **Lương, thưởng, đánh giá cá nhân:** chỉ phòng nhân sự, ban giám đốc, quản lý trực tiếp (theo chính sách công ty).
- **Thông tin sức khỏe, hoàn cảnh cá nhân:** thuộc dữ liệu cá nhân nhạy cảm theo pháp luật bảo vệ dữ liệu cá nhân; chỉ lưu khi cần, phân quyền rất hẹp.
- **Dashboard tổng hợp** cho ban giám đốc không hiển thị dữ liệu cá nhân khi không cần.
- **Nhóm quá nhỏ:** tránh hiển thị số liệu tổng hợp cho nhóm vài người (ví dụ lương trung bình của phòng 2 người) vì dễ suy ra thông tin cá nhân.
- **Nhật ký truy cập,** hạn chế xuất dữ liệu.
- **Thông báo cho nhân viên** về việc thu thập, sử dụng dữ liệu (chấm công, đánh giá) theo quy định.

## Đo hiệu suất: cẩn trọng với số liệu

Đo lường con người khác đo doanh số sản phẩm. Một vài nguyên tắc:

- **Chọn chỉ số nhân viên kiểm soát được.** Doanh số của sale phụ thuộc cả chất lượng lead; nên xem cùng tỉ lệ chuyển đổi.
- **Cân bằng chỉ số:** chỉ đo số cuộc gọi dẫn đến gọi nhiều nhưng chất lượng thấp; chỉ đo tốc độ xử lý khiếu nại dẫn đến đóng yêu cầu khi chưa giải quyết xong.
- **Chỉ số dẫn dắt và kết quả:** kết hợp hoạt động (lịch hẹn, báo giá) với kết quả (hợp đồng).
- **Bối cảnh:** nhân viên mới, khu vực khó, sản phẩm mới cần mục tiêu khác.
- **Số liệu là điểm bắt đầu cuộc trò chuyện,** không phải phán quyết. Đánh giá kết hợp với nhận xét của quản lý.
- **Chấm công:** đi trễ có thể do lịch làm việc linh hoạt đã được duyệt; dữ liệu cần ngữ cảnh.

## Cảnh báo chủ động

- Hợp đồng lao động, thử việc sắp hết hạn.
- Nhân viên làm thêm giờ vượt ngưỡng nhiều tuần liên tiếp.
- Phòng ban có nhiều người nghỉ trong thời gian ngắn.
- Vị trí tuyển quá thời gian dự kiến.
- Chi phí nhân sự vượt kế hoạch.

## Lộ trình triển khai

1. **Chuẩn hóa dữ liệu nền:** danh sách nhân viên với mã duy nhất, phòng ban, ngày vào, loại hợp đồng.
2. **Dashboard đầu tiên:** quy mô, biến động, nghỉ việc, chi phí nhân sự trên doanh thu.
3. **Kết nối chấm công, lương.**
4. **Tuyển dụng:** phễu, thời gian tuyển.
5. **KPI phòng ban** từ hệ thống nghiệp vụ.
6. **Phân quyền, cảnh báo, tài liệu hướng dẫn.**

Có thể tích hợp vào [phần mềm quản lý nội bộ](/bai-viet/phan-mem-quan-ly-noi-bo-web-app/) đang dùng hoặc làm module riêng.

## Ví dụ: chuỗi bán lẻ 80 nhân viên

Một chuỗi 6 cửa hàng có tỉ lệ nhân viên bán hàng nghỉ việc cao nhưng không rõ nguyên nhân. Dashboard nhân sự cho thấy:

- Phần lớn người nghỉ là nhân viên dưới 90 ngày.
- Hai cửa hàng chiếm phần lớn số người nghỉ.
- Hai cửa hàng này có giờ làm thêm bình quân cao nhất do thiếu người ca tối.

Doanh nghiệp điều chỉnh: tuyển thêm nhân viên bán thời gian cho ca tối, xây chương trình hội nhập tuần đầu, quản lý cửa hàng gặp nhân viên mới sau 30 ngày. Tỉ lệ nghỉ việc trong 90 ngày đầu được theo dõi hằng tháng để đánh giá tác động.

## Lỗi thường gặp

1. Hiển thị lương, đánh giá cá nhân cho người không có quyền.
2. KPI nhập tay cuối tháng, số liệu không kiểm chứng được.
3. Dùng một chỉ số duy nhất để đánh giá nhân viên.
4. Mã nhân viên không thống nhất giữa chấm công, lương, hồ sơ.
5. Dashboard chỉ để giám sát, không giúp nhân viên thấy tiến độ của chính mình.
6. Không ghi lý do nghỉ việc, không biết cần cải thiện gì.

## Khảo sát gắn kết

Khảo sát ngắn định kỳ (ẩn danh) về mức độ hài lòng, khối lượng công việc, quản lý trực tiếp giúp phát hiện sớm nguy cơ nghỉ việc mà dữ liệu chấm công không cho thấy. Chỉ hiển thị kết quả tổng hợp cho nhóm đủ lớn để giữ ẩn danh.

## Tóm tắt những điểm chính

1. Bắt đầu với vài chỉ số: quy mô, nghỉ việc, chi phí nhân sự trên doanh thu, vị trí đang tuyển.
2. KPI nên lấy trực tiếp từ hệ thống nghiệp vụ, không nhập tay.
3. Phân quyền chặt với lương, đánh giá, dữ liệu nhạy cảm; cẩn trọng nhóm nhỏ.
4. Đo hiệu suất bằng nhiều chỉ số cân bằng, kèm bối cảnh và nhận xét của quản lý.
5. Mã nhân viên thống nhất giữa mọi hệ thống là điều kiện tiên quyết.

## Làm cùng Tấn Phát Digital

[Tấn Phát Digital thiết kế dashboard](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) nhân sự và KPI kết nối chấm công, lương, CRM, với phân quyền theo vai trò cho dữ liệu nhạy cảm. Chúng tôi đã xây cổng hiệu suất và thưởng theo thời gian thực cho đội ngũ kinh doanh. Xem tổng quan [dịch vụ thiết kế Dashboard doanh nghiệp](/bai-viet/dich-vu-thiet-ke-dashboard-doanh-nghiep/) và [kiến trúc dữ liệu cho dashboard](/bai-viet/kien-truc-du-lieu-cho-dashboard/).

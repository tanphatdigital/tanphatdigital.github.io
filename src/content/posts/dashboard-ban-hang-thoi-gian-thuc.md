---
title: "Thiết kế dashboard bán hàng theo thời gian thực: chỉ số, màn hình và động lực đội sale"
description: "Dashboard bán hàng cho trưởng phòng và đội sale: doanh số so mục tiêu, pipeline, phễu chuyển đổi, bảng xếp hạng, hoa hồng thời gian thực và cảnh báo cơ hội treo."
pubDate: 2026-12-13
category: crm-dashboard
tags: ["Dashboard bán hàng", "Thiết kế Dashboard", "Quản lý sale"]
service: crm
cover: { id: 38933571, slug: "vibrant-financial-data-visualization-chart-38933571", alt: "Biểu đồ doanh số theo thời gian" }
faq:
  - q: "Bảng xếp hạng sale có gây áp lực tiêu cực không?"
    a: "Có thể nếu chỉ xếp hạng theo doanh số. Nên kết hợp nhiều chỉ số như hoạt động, tỉ lệ chuyển đổi, mức tăng trưởng so với chính mình, và chỉ công khai những chỉ số đội ngũ đồng thuận."
  - q: "Dashboard bán hàng lấy dữ liệu từ đâu?"
    a: "Chủ yếu từ CRM hoặc phần mềm bán hàng, kết hợp phần mềm kế toán cho doanh thu đã thu tiền, và nền tảng quảng cáo cho dữ liệu nguồn lead."
---

Dashboard bán hàng có hai nhóm người xem với nhu cầu khác nhau: **trưởng phòng** cần biết đội đang ở đâu so với mục tiêu và ai cần hỗ trợ, còn **nhân viên sale** cần biết mình còn bao xa so với mục tiêu và hôm nay nên gọi ai. Thiết kế tốt phục vụ cả hai, không chỉ để quản lý giám sát.

## Dashboard cho trưởng phòng kinh doanh

### Chỉ số chính

| Chỉ số | Câu hỏi trả lời |
|---|---|
| Doanh số đã chốt so với mục tiêu (tháng, quý) | Có đạt không? |
| Dự báo cuối kỳ = đã chốt + pipeline có trọng số | Nếu giữ nhịp hiện tại thì kết thúc ở đâu? |
| Giá trị pipeline theo giai đoạn | Còn đủ "hàng" để chốt không? |
| Phễu chuyển đổi giữa các giai đoạn | Khách rơi rụng ở bước nào? |
| Chu kỳ bán hàng trung bình | Mất bao lâu từ lead đến chốt? |
| Hiệu quả theo nhân viên | Ai cần kèm cặp, ai có cách làm tốt cần chia sẻ? |
| Lý do thua | Thua vì giá, vì đối thủ hay vì chậm phản hồi? |

### Danh sách ngoại lệ

- Cơ hội giá trị lớn không cập nhật quá 14 ngày.
- Lead mới chưa được liên hệ sau 24 giờ.
- Cơ hội quá ngày dự kiến chốt nhưng chưa đóng.

Danh sách này giúp trưởng phòng hành động ngay thay vì chỉ nhìn biểu đồ.

## Dashboard cho nhân viên sale

Nhân viên mở dashboard mỗi sáng, cần thấy:

- **Tiến độ cá nhân:** doanh số so với mục tiêu, còn bao nhiêu ngày.
- **Hoa hồng/thưởng tạm tính theo thời gian thực.** Đây là động lực mạnh nhất để nhân viên cập nhật CRM đầy đủ và đúng giờ.
- **Việc hôm nay:** khách cần gọi lại, lịch hẹn, báo giá cần gửi.
- **Cơ hội sắp chốt** của mình.

Một dashboard chỉ để quản lý theo dõi sẽ khiến nhân viên coi CRM là công cụ giám sát. Dashboard giúp họ thấy tiền thưởng tăng sau mỗi hợp đồng thì họ chủ động dùng.

## Thế nào là "thời gian thực"

| Mức độ | Độ trễ | Phù hợp |
|---|---|---|
| Thời gian thực | Vài giây | Màn hình thi đua trong đợt mở bán, ngày cao điểm |
| Gần thời gian thực | Vài phút | Dashboard hằng ngày của đội sale |
| Theo lịch | Mỗi giờ / mỗi ngày | Báo cáo tổng hợp, dữ liệu từ kế toán |

Không phải chỉ số nào cũng cần thời gian thực. Chọn đúng mức giúp hệ thống đơn giản và rẻ hơn.

## Công thức cần thống nhất trước

- **Doanh số tính theo thời điểm nào:** ký hợp đồng, xuất hóa đơn hay thu tiền?
- **Pipeline có trọng số:** xác suất từng giai đoạn lấy từ dữ liệu lịch sử hay ước tính?
- **Đơn chia cho nhiều sale:** chia doanh số và hoa hồng thế nào?
- **Hoàn tiền, hủy đơn:** trừ vào kỳ nào?

Thiếu định nghĩa thống nhất, dashboard sẽ bị nghi ngờ và đội sale quay lại tự tính bằng Excel.

## Màn hình thi đua

Trong đợt mở bán, ra mắt sản phẩm hoặc cuối quý, một màn hình lớn hiển thị bảng xếp hạng và tổng doanh số cập nhật liên tục tạo không khí rất tốt. Lưu ý chỉ hiển thị chỉ số đội ngũ đã đồng thuận công khai.

## Kết nối với marketing

Khi dashboard bán hàng có nguồn của từng lead, có thể tính **chi phí trên mỗi hợp đồng theo kênh**, không chỉ chi phí trên mỗi lead. Đây là con số giúp phân bổ ngân sách quảng cáo đúng. Xem [dashboard marketing hợp nhất](/bai-viet/dashboard-marketing-hop-nhat/).

## Triển khai

Dashboard bán hàng gần như luôn đi cùng CRM. Nếu doanh nghiệp đã có CRM may đo, dashboard là một module trong đó. Nếu dùng CRM có sẵn, có thể lấy dữ liệu qua API để dựng dashboard riêng, xem [dashboard may đo hay công cụ BI](/bai-viet/dashboard-may-do-hay-power-bi-looker-studio/).

Tấn Phát Digital đã xây cổng hiệu suất và thưởng theo thời gian thực cho đội ngũ kinh doanh, trong phạm vi [dịch vụ thiết kế Dashboard & CRM](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep). Xem thêm [các module cần có trong CRM](/bai-viet/cac-module-can-co-trong-crm/).

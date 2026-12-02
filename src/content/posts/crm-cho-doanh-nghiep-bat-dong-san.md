---
title: "CRM cho doanh nghiệp bất động sản: giỏ hàng, giữ chỗ và quản lý đội sale"
description: "Những tính năng CRM đặc thù ngành bất động sản: quản lý giỏ hàng, giữ chỗ, chống tranh khách, tiến độ thanh toán, đại lý F1 F2 và báo cáo theo dự án."
pubDate: 2026-12-15
category: crm-dashboard
tags: ["CRM bất động sản", "Thiết kế CRM", "Quản lý sale"]
service: crm
cover: { id: 18999479, slug: "women-and-man-sitting-by-table-with-laptop-18999479", alt: "Tư vấn khách hàng bên laptop" }
faq:
  - q: "Làm sao chống tranh khách giữa các sale?"
    a: "CRM ghi nhận người đầu tiên tạo khách theo số điện thoại chuẩn hóa, khóa quyền sở hữu khách trong một khoảng thời gian, và có quy tắc thu hồi khi sale không chăm sóc quá số ngày quy định."
  - q: "CRM có kết nối với website dự án không?"
    a: "Có. Form đăng ký nhận thông tin, bảng giá, đặt lịch tham quan trên website và landing page đổ thẳng vào CRM kèm nguồn chiến dịch."
---

Ngành bất động sản có đặc thù mà CRM phổ thông khó đáp ứng: hàng nghìn căn trong một dự án, trạng thái căn thay đổi từng giờ trong đợt mở bán, nhiều đại lý cùng bán, khách hàng có giá trị lớn và quy trình thanh toán kéo dài nhiều tháng. Bài này tổng hợp những tính năng nên có khi thiết kế CRM cho doanh nghiệp bất động sản.

## 1. Quản lý giỏ hàng (bảng hàng)

- Danh sách sản phẩm theo dự án, phân khu, tòa, tầng, căn.
- Thuộc tính: diện tích, hướng, view, giá niêm yết, chính sách áp dụng.
- **Trạng thái theo thời gian thực:** đang mở bán, đang giữ chỗ, đã đặt cọc, đã ký hợp đồng, khóa.
- Hiển thị dạng lưới theo mặt bằng tầng, màu theo trạng thái.
- Phân quyền xem giỏ hàng theo đại lý hoặc nhóm sale.

## 2. Giữ chỗ và đặt cọc

- Sale gửi yêu cầu giữ chỗ cho căn, có thời hạn tự hết.
- Quản lý duyệt, hệ thống khóa căn để người khác không giữ trùng.
- Ghi nhận thứ tự ưu tiên khi nhiều yêu cầu cho cùng một căn.
- Nhật ký đầy đủ: ai giữ, lúc nào, ai duyệt.

Trong ngày mở bán, phần này phải chịu được nhiều người thao tác đồng thời mà không xảy ra "một căn bán cho hai khách".

## 3. Quản lý khách hàng và chống tranh khách

- Nhận diện khách theo số điện thoại chuẩn hóa, cảnh báo khi trùng.
- Quy tắc sở hữu khách: người tạo đầu tiên giữ khách trong N ngày, tự thu hồi nếu không có tương tác.
- Phân loại khách theo nhu cầu: ở hay đầu tư, ngân sách, khu vực quan tâm.
- Lịch sử tham quan nhà mẫu, tham dự sự kiện.

## 4. Đại lý và sàn phân phối

- Tài khoản riêng cho đại lý F1, F2 với giỏ hàng và quyền hạn tương ứng.
- Theo dõi hiệu quả từng đại lý: số khách, số giữ chỗ, số giao dịch.
- Tính phí môi giới, hoa hồng theo chính sách từng đợt.

## 5. Tiến độ thanh toán sau bán

- Lịch thanh toán theo hợp đồng: các đợt, số tiền, hạn.
- Nhắc khách trước hạn qua Zalo ZNS, email, SMS.
- Ghi nhận thanh toán, công nợ, phạt chậm trả theo quy định hợp đồng.
- Kết nối kế toán để đối soát.

## 6. Báo cáo theo dự án

- Tỉ lệ hấp thụ: số căn đã bán trên tổng giỏ hàng, theo tuần.
- Phễu: lead → tham quan → giữ chỗ → cọc → hợp đồng.
- Hiệu quả kênh marketing theo chi phí mỗi giao dịch, không chỉ chi phí mỗi lead.
- Bảng xếp hạng sale, đại lý.

Các chỉ số này nên nằm trên một dashboard điều hành, xem [dashboard cho giám đốc](/bai-viet/dashboard-dieu-hanh-cho-giam-doc/).

## 7. Kết nối marketing

- Website dự án, landing page từng phân khu đổ lead về CRM kèm nguồn.
- Phân loại lead theo dự án quan tâm.
- Gửi chuyển đổi offline (khách đã cọc) về nền tảng quảng cáo để tối ưu.

Xem thêm [tích hợp CRM với website và Zalo OA](/bai-viet/tich-hop-crm-zalo-oa-website-tong-dai/).

## Yêu cầu kỹ thuật đặc biệt

| Yêu cầu | Lý do |
|---|---|
| Xử lý đồng thời an toàn khi giữ chỗ | Tránh bán trùng căn trong giờ cao điểm |
| Nhật ký thao tác không sửa được | Giải quyết tranh chấp giữa sale, đại lý |
| Phân quyền theo dự án và đại lý | Đại lý chỉ thấy giỏ hàng được phân phối |
| Bảo mật dữ liệu khách | Khách bất động sản có giá trị cao, dễ bị lộ danh sách |

Phần bảo mật xem kỹ trong bài [bảo mật dữ liệu khách hàng trong CRM](/bai-viet/bao-mat-du-lieu-khach-hang-trong-crm/).

## Bắt đầu từ đâu

Với chủ đầu tư hoặc sàn mới bắt đầu số hóa, phiên bản đầu nên gồm: giỏ hàng, giữ chỗ, khách hàng có chống trùng, và báo cáo phễu. Tiến độ thanh toán và cổng đại lý làm ở giai đoạn sau.

Tấn Phát Digital đã làm website và giải pháp số cho các dự án bất động sản, và [thiết kế CRM may đo](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) theo đúng quy trình bán hàng của từng chủ đầu tư, đại lý. Đọc thêm về [các module cần có trong CRM](/bai-viet/cac-module-can-co-trong-crm/).

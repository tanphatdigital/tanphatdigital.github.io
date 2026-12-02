---
title: "Dashboard vận hành cho kho và đơn hàng: theo dõi tồn kho, giao hàng và ngoại lệ"
description: "Thiết kế dashboard vận hành cho doanh nghiệp bán hàng đa kênh: tồn kho, đơn chờ xử lý, đơn trễ, tỉ lệ hoàn, hiệu suất đóng gói và cảnh báo hết hàng theo thời gian thực."
pubDate: 2026-12-22
category: crm-dashboard
tags: ["Dashboard vận hành", "Quản lý kho", "Thương mại điện tử"]
service: crm
cover: { id: 185576, slug: "analytics-text-185576", alt: "Màn hình phân tích vận hành" }
faq:
  - q: "Dashboard vận hành có thay được phần mềm quản lý kho không?"
    a: "Không. Phần mềm kho là nơi ghi nhận nhập xuất. Dashboard đọc dữ liệu từ đó và từ các kênh bán để giúp người quản lý nhìn tổng thể và phát hiện vấn đề nhanh."
  - q: "Bán trên nhiều sàn thì gom dữ liệu thế nào?"
    a: "Lấy dữ liệu đơn hàng qua API chính thức của từng sàn hoặc qua phần mềm quản lý bán hàng đa kênh đang dùng, chuẩn hóa mã sản phẩm và trạng thái đơn về một chuẩn chung."
---

Dashboard điều hành trả lời câu hỏi "công ty đang thế nào". Dashboard vận hành trả lời câu hỏi gấp hơn: **"hôm nay có gì đang trục trặc?"**. Với doanh nghiệp bán hàng đa kênh (website, Shopee, Lazada, TikTok Shop, cửa hàng), vấn đề thường nằm ở kho và đơn hàng: hết hàng không ai biết, đơn tồn đọng, đơn giao trễ bị khách đánh giá xấu.

## Người dùng và nhu cầu

| Người dùng | Cần biết |
|---|---|
| Quản lý kho | Hàng sắp hết, hàng tồn lâu, năng suất đóng gói |
| Quản lý vận hành | Đơn chờ xử lý, đơn trễ, tỉ lệ hoàn theo kênh |
| Chăm sóc khách hàng | Đơn có vấn đề cần liên hệ khách |
| Giám đốc | Tổng quan, xu hướng, chi phí vận hành |

## Nhóm chỉ số tồn kho

- **Tồn kho hiện tại** theo sản phẩm, kho, kênh.
- **Số ngày tồn kho còn lại** = tồn hiện tại / lượng bán trung bình mỗi ngày.
- **Cảnh báo sắp hết hàng:** số ngày còn lại nhỏ hơn thời gian nhập hàng.
- **Hàng tồn lâu:** không bán được quá N ngày, chiếm bao nhiêu vốn.
- **Chênh lệch tồn** giữa hệ thống và kiểm kê thực tế.

## Nhóm chỉ số đơn hàng

- Đơn mới hôm nay theo kênh.
- **Đơn chờ xử lý** theo độ tuổi: dưới 4 giờ, 4–24 giờ, trên 24 giờ.
- **Đơn sắp trễ hạn giao cho đơn vị vận chuyển.** Nhiều sàn thương mại điện tử có quy định thời gian chuẩn bị hàng và áp dụng chế tài khi vi phạm.
- Tỉ lệ giao thành công, tỉ lệ hoàn theo kênh, theo khu vực, theo đơn vị vận chuyển.
- Thời gian trung bình từ lúc đặt đến lúc giao.

## Màn hình ngoại lệ

Phần hữu ích nhất của dashboard vận hành không phải biểu đồ mà là **danh sách việc cần xử lý ngay**:

```text
⚠ 12 đơn chờ xử lý quá 24 giờ          → xem danh sách
⚠ 3 sản phẩm còn dưới 3 ngày bán       → tạo đề xuất nhập hàng
⚠ Tỉ lệ hoàn khu vực X tăng gấp đôi    → xem chi tiết
⚠ Đồng bộ đơn từ kênh Y lỗi 40 phút    → kiểm tra kết nối
```

Mỗi dòng có người phụ trách và link đến thao tác xử lý.

## Cảnh báo theo thời gian thực

- Hết hàng ở sản phẩm bán chạy.
- Đơn giá trị lớn chưa xử lý sau một khoảng thời gian.
- Đồng bộ dữ liệu từ một kênh bị gián đoạn. Đây là lỗi dễ bị bỏ qua nhất, và trong lúc đó kênh vẫn nhận đơn mà kho không biết.

Cảnh báo gửi qua Zalo hoặc email cho đúng người.

## Nguồn dữ liệu và thách thức

- **Mã sản phẩm không thống nhất** giữa website, các sàn và kho. Cần bảng ánh xạ mã chung, đây thường là công việc tốn nhiều thời gian nhất.
- **Trạng thái đơn khác nhau** giữa các kênh. Cần quy về một bộ trạng thái chuẩn.
- **Độ trễ đồng bộ** của từng kênh khác nhau.

Cách tổ chức các lớp dữ liệu này được giải thích trong bài [kiến trúc dữ liệu cho dashboard](/bai-viet/kien-truc-du-lieu-cho-dashboard/).

## Màn hình cho khu vực kho

Một TV lớn đặt ở kho hiển thị: số đơn cần đóng hôm nay, đã đóng, còn lại, và đơn ưu tiên. Chữ to, ít chi tiết, tự làm mới. Đội kho thấy mục tiêu trong ngày rõ ràng mà không cần mở máy tính.

## Bắt đầu từ đâu

1. Gom dữ liệu đơn hàng từ tất cả kênh về một chỗ, chuẩn hóa trạng thái.
2. Làm danh sách ngoại lệ và cảnh báo trước, biểu đồ sau.
3. Thêm tồn kho và dự báo hết hàng khi mã sản phẩm đã được chuẩn hóa.

Với doanh nghiệp có website bán hàng riêng, dashboard vận hành nên được tính ngay từ khi [thiết kế website thương mại điện tử](/bai-viet/thiet-ke-website-thuong-mai-dien-tu-chuan-seo/). Tấn Phát Digital xây dashboard vận hành và web app quản lý nội bộ (dự án, kho, chấm công) trong [dịch vụ Dashboard & CRM doanh nghiệp](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep).

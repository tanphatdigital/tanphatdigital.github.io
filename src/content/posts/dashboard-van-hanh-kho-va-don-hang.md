---
title: "Dashboard vận hành kho và đơn hàng: theo dõi xử lý đơn, tồn kho và giao hàng theo thời gian thực"
description: "Thiết kế dashboard vận hành cho kho và bộ phận xử lý đơn: chỉ số đơn hàng, SLA, đơn trễ, tồn kho, hàng sắp hết, hiệu suất đóng gói, giao vận, hoàn hàng và màn hình cho từng vai trò."
pubDate: 2026-12-17
category: crm-dashboard
tags: ["Dashboard vận hành", "Quản lý kho", "Đơn hàng"]
mainKeyword: "dashboard vận hành kho"
secondaryKeywords: ["dashboard đơn hàng", "theo dõi đơn hàng thời gian thực", "quản lý tồn kho", "SLA xử lý đơn", "dashboard logistics", "tỉ lệ hoàn hàng", "báo cáo kho"]
service: crm
cover: { id: 185576, slug: "analytics-text-185576", alt: "Màn hình phân tích vận hành" }
faq:
  - q: "Dashboard vận hành khác dashboard điều hành thế nào?"
    a: "Dashboard điều hành nhìn kết quả tổng hợp theo tuần, tháng để ra quyết định chiến lược. Dashboard vận hành theo dõi công việc đang diễn ra trong ngày, theo giờ, để xử lý ngay các đơn trễ, hàng thiếu, sự cố."
  - q: "Doanh nghiệp bán đa kênh có gom đơn về một dashboard được không?"
    a: "Được, bằng cách đồng bộ đơn từ website, sàn thương mại điện tử, mạng xã hội và cửa hàng về một hệ thống quản lý đơn, sau đó dashboard đọc từ hệ thống đó."
  - q: "Cần dữ liệu gì để tính đơn trễ?"
    a: "Thời điểm tạo đơn, cam kết xử lý (SLA) theo kênh hoặc loại đơn, và thời điểm của từng bước: xác nhận, đóng gói, bàn giao vận chuyển, giao thành công."
  - q: "Màn hình treo tường ở kho nên hiển thị gì?"
    a: "Ít thông tin, chữ lớn: số đơn chờ xử lý, số đơn sắp trễ hoặc đã trễ, tiến độ so với mục tiêu ngày, và thời điểm lấy hàng của đơn vị vận chuyển."
---

Với doanh nghiệp bán hàng online, kho và bộ phận xử lý đơn là nơi lời hứa với khách hàng được thực hiện hoặc bị phá vỡ. Đơn trễ, giao nhầm, hết hàng sau khi khách đã đặt đều dẫn đến đánh giá xấu, hoàn hàng và mất khách. Vấn đề là những sự cố này thường chỉ được phát hiện khi khách gọi phàn nàn.

**Dashboard vận hành kho** giúp phát hiện vấn đề trong lúc còn kịp xử lý. Bài này hướng dẫn chọn chỉ số, thiết kế màn hình cho từng vai trò, dữ liệu cần có và cách triển khai.

## Câu hỏi dashboard vận hành cần trả lời

- Hôm nay có bao nhiêu đơn chờ xử lý, ở bước nào?
- Đơn nào sắp trễ hoặc đã trễ cam kết, vì sao?
- Có kịp giao cho đơn vị vận chuyển trước giờ lấy hàng không?
- Sản phẩm nào sắp hết, sản phẩm nào đang bán nhưng không còn hàng?
- Tỉ lệ giao thành công, hoàn hàng theo đơn vị vận chuyển, khu vực thế nào?

## Luồng đơn hàng và các mốc thời gian

```text
Tạo đơn → Xác nhận → Lấy hàng → Đóng gói → Bàn giao vận chuyển → Đang giao → Giao thành công
                                                                        └→ Giao thất bại → Hoàn hàng
```

Mỗi mốc cần được ghi thời điểm. Đây là dữ liệu nền cho mọi chỉ số tốc độ và trễ hạn.

## Bộ chỉ số

### Đơn hàng và tốc độ xử lý

| Chỉ số | Định nghĩa |
|---|---|
| Đơn mới hôm nay | Theo kênh, theo giờ |
| Đơn chờ xử lý | Theo bước hiện tại |
| Thời gian xác nhận trung bình | Tạo đơn → xác nhận |
| Thời gian xử lý trung bình | Xác nhận → bàn giao vận chuyển |
| Tỉ lệ đúng SLA | Đơn bàn giao trong thời hạn cam kết / tổng đơn |
| Đơn sắp trễ | Còn dưới X giờ đến hạn mà chưa xong bước |
| Đơn đã trễ | Quá hạn cam kết |

**SLA (cam kết xử lý)** có thể khác nhau theo kênh. Sàn thương mại điện tử thường có quy định thời gian chuẩn bị hàng riêng, vi phạm có thể bị phạt điểm. Dashboard cần áp đúng SLA cho từng kênh.

### Tồn kho

| Chỉ số | Ý nghĩa |
|---|---|
| Tồn khả dụng theo sản phẩm | Tồn thực tế trừ hàng đã giữ cho đơn chưa xuất |
| Số ngày đủ hàng | Tồn khả dụng / lượng bán trung bình mỗi ngày |
| Sản phẩm dưới điểm đặt hàng lại | Cần đặt thêm |
| Sản phẩm hết hàng nhưng còn đang bán | Rủi ro hủy đơn |
| Hàng tồn lâu | Không bán được trong N ngày, chiếm vốn |
| Chênh lệch kiểm kê | Tồn hệ thống so với kiểm đếm thực tế |

### Giao vận

| Chỉ số | Ý nghĩa |
|---|---|
| Tỉ lệ giao thành công | Theo đơn vị vận chuyển, khu vực |
| Thời gian giao trung bình | Bàn giao → giao thành công |
| Tỉ lệ hoàn hàng | Theo lý do, sản phẩm, kênh, khu vực |
| Chi phí vận chuyển trên mỗi đơn | Theo đơn vị vận chuyển |
| Tiền thu hộ chờ đối soát | Đơn COD đã giao chưa nhận tiền |

### Năng suất

| Chỉ số | Ý nghĩa |
|---|---|
| Số đơn đóng gói mỗi giờ | Theo ca, theo nhân viên |
| Tỉ lệ đóng sai | Sai sản phẩm, thiếu hàng, phát hiện khi kiểm tra hoặc khách phản hồi |
| Khối lượng công việc theo giờ | Để bố trí nhân sự ca cao điểm |

## Màn hình theo vai trò

### Màn hình treo tường tại kho

Chữ lớn, ít thông tin, tự làm mới:

```text
┌──────────────────────────────────────────────────────┐
│  CHỜ XỬ LÝ  128     SẮP TRỄ  9     ĐÃ TRỄ  2           │
├──────────────────────────────────────────────────────┤
│  Đã đóng gói hôm nay  ████████████░░░░  412 / 540      │
├──────────────────────────────────────────────────────┤
│  Giờ lấy hàng:  GHN 15:00 · GHTK 16:30 · Sàn 17:00     │
└──────────────────────────────────────────────────────┘
```

### Trưởng kho

- Đơn chờ xử lý theo bước, theo kênh.
- Danh sách đơn sắp trễ, đã trễ, kèm lý do (thiếu hàng, chờ xác nhận, lỗi địa chỉ).
- Năng suất theo ca, nhân viên.
- Sản phẩm sắp hết, hết hàng nhưng còn đơn.
- Chênh lệch kiểm kê.

### Bộ phận chăm sóc khách hàng

- Đơn giao thất bại cần liên hệ khách.
- Đơn trễ để chủ động thông báo khách trước khi khách hỏi.
- Đơn hoàn hàng, lý do.

### Ban giám đốc

Tổng hợp theo ngày, tuần: tỉ lệ đúng SLA, tỉ lệ hoàn hàng, chi phí vận chuyển trên đơn, giá trị tồn kho, hàng tồn lâu. Thường đặt trong [dashboard điều hành](/bai-viet/dashboard-dieu-hanh-cho-giam-doc/).

### Bộ phận mua hàng

- Đề xuất đặt hàng lại theo số ngày đủ hàng và thời gian nhà cung cấp giao.
- Hàng tồn lâu cần xả.

## Cảnh báo chủ động

Dashboard vận hành nên chủ động báo thay vì chờ người mở xem:

- Đơn còn 2 giờ đến hạn SLA chưa đóng gói: báo trưởng ca.
- Sản phẩm đang chạy quảng cáo sắp hết hàng: báo marketing và mua hàng.
- Tỉ lệ giao thất bại một khu vực tăng bất thường: báo trưởng kho.
- Đồng bộ đơn từ sàn bị lỗi: báo kỹ thuật.

Kênh cảnh báo: thông báo trong hệ thống, Zalo, email, tùy mức độ khẩn.

## Dữ liệu cần có

| Nguồn | Dữ liệu |
|---|---|
| Hệ thống quản lý đơn (OMS) hoặc phần mềm bán hàng | Đơn, trạng thái, mốc thời gian |
| Sàn thương mại điện tử | Đơn, hạn chuẩn bị hàng (qua API đồng bộ) |
| Phần mềm kho (WMS) | Tồn kho, vị trí, nhập xuất, kiểm kê |
| Đơn vị vận chuyển | Trạng thái giao hàng, lý do thất bại, phí, đối soát COD |
| Website | Đơn từ website |

Nếu trạng thái đơn đang được cập nhật thủ công trên file, bước đầu tiên là đưa quy trình vào hệ thống có ghi nhận mốc thời gian, ví dụ quét mã khi đóng gói và bàn giao.

## Kiến trúc

- Đồng bộ đơn từ các kênh về một nơi gần thời gian thực (vài phút).
- Trạng thái vận chuyển cập nhật qua webhook hoặc truy vấn định kỳ từ đơn vị vận chuyển.
- Tồn khả dụng tính tập trung để đồng bộ ngược lên các kênh bán, tránh bán vượt.
- Chỉ số tính sẵn trong lớp báo cáo, dashboard chỉ đọc.

Xem [kiến trúc dữ liệu cho dashboard](/bai-viet/kien-truc-du-lieu-cho-dashboard/).

## Ví dụ: ngày cao điểm khuyến mãi

Một cửa hàng mỹ phẩm bán trên website và hai sàn, ngày khuyến mãi lớn nhận gấp 5 lần đơn bình thường:

- **9:00** Dashboard cho thấy đơn tăng nhanh, dự báo theo tốc độ hiện tại sẽ có khoảng 1.800 đơn trong ngày. Trưởng kho gọi thêm nhân sự ca chiều.
- **11:00** Cảnh báo 3 sản phẩm chạy quảng cáo còn dưới 1 ngày đủ hàng. Marketing giảm ngân sách cho các sản phẩm này, chuyển sang sản phẩm thay thế còn nhiều hàng.
- **14:00** 40 đơn sàn còn dưới 3 giờ đến hạn chuẩn bị hàng. Trưởng ca ưu tiên đóng gói nhóm này.
- **16:00** Màn hình kho hiển thị tiến độ đóng gói so với giờ lấy hàng của từng đơn vị vận chuyển.
- **Hôm sau** Báo cáo tổng kết: tỉ lệ đúng SLA, số đơn trễ theo lý do, sản phẩm hết hàng gây hủy đơn. Dữ liệu dùng để lên kế hoạch cho đợt khuyến mãi tiếp theo.

## Phân tích hoàn hàng

Hoàn hàng là chi phí âm thầm lớn với bán hàng online, nhất là đơn COD: mất phí vận chuyển hai chiều, hàng có thể hỏng, vốn bị kẹt. Dashboard nên giúp trả lời:

- **Hoàn vì lý do gì?** Khách không nhận, không liên lạc được, sai địa chỉ, hàng lỗi, giao sai, khách đổi ý.
- **Tập trung ở đâu?** Theo khu vực, đơn vị vận chuyển, kênh bán, sản phẩm, nhân viên tư vấn chốt đơn.
- **Xu hướng thế nào** sau khi áp dụng biện pháp?

Từ dữ liệu này, các biện pháp thường gặp:

| Nguyên nhân | Biện pháp |
|---|---|
| Khách không nhận đơn COD | Gọi hoặc nhắn xác nhận đơn giá trị cao, yêu cầu đặt cọc với khu vực có tỉ lệ hoàn cao |
| Sai địa chỉ | Kiểm tra địa chỉ khi tạo đơn, chuẩn hóa theo danh mục hành chính |
| Hàng lỗi, giao sai | Quét mã khi đóng gói, ảnh hoặc video đóng gói |
| Một đơn vị vận chuyển tỉ lệ thất bại cao ở khu vực | Chuyển sang đơn vị khác cho khu vực đó |
| Sản phẩm bị hoàn nhiều | Xem lại mô tả, ảnh, kích thước có gây hiểu nhầm không |

Theo dõi chi phí hoàn hàng trên doanh thu giúp ban giám đốc thấy rõ tác động tài chính.

## Kết nối với CRM

Khi đơn hàng gắn với khách hàng trong CRM:

- Nhân viên chăm sóc thấy lịch sử giao hàng, hoàn hàng của khách khi tiếp nhận cuộc gọi.
- Khách có nhiều lần không nhận hàng được gắn nhãn, yêu cầu xác nhận hoặc đặt cọc với đơn sau.
- Đơn giao thành công kích hoạt tin nhắn cảm ơn, mời đánh giá.

Xem [tích hợp CRM với website, Zalo OA, tổng đài](/bai-viet/tich-hop-crm-zalo-oa-website-tong-dai/).

## Triển khai

1. **Vẽ luồng đơn hàng thực tế** và xác định mốc thời gian nào đã được ghi nhận, mốc nào chưa.
2. **Chuẩn hóa trạng thái** giữa các kênh về một bộ trạng thái chung.
3. **Thống nhất SLA** theo kênh, loại đơn.
4. **Kết nối nguồn**, bắt đầu với kênh có nhiều đơn nhất.
5. **Dựng màn hình treo tường và danh sách đơn trễ trước**, vì có giá trị ngay.
6. **Thêm tồn kho, giao vận, năng suất.**
7. **Thiết lập cảnh báo**, điều chỉnh ngưỡng sau vài tuần để tránh báo quá nhiều.

## Lỗi thường gặp

1. Không có mốc thời gian từng bước, chỉ có trạng thái cuối, nên không đo được tốc độ.
2. Dùng một SLA cho mọi kênh.
3. Tồn kho trên dashboard là tồn thực tế, không trừ hàng đã giữ cho đơn.
4. Màn hình kho quá nhiều chữ, không ai đọc từ xa được.
5. Cảnh báo quá nhiều, mọi người bỏ qua.
6. Không đối soát tiền thu hộ, phát hiện chênh lệch quá muộn.

## Tóm tắt những điểm chính

1. Ghi nhận mốc thời gian từng bước xử lý đơn là điều kiện để đo tốc độ và trễ hạn.
2. Áp SLA riêng cho từng kênh bán, đặc biệt với sàn thương mại điện tử.
3. Tồn kho trên dashboard phải là tồn khả dụng, đã trừ hàng giữ cho đơn chưa xuất.
4. Màn hình treo tường ở kho cần ít thông tin, chữ lớn, tự làm mới.
5. Phân tích hoàn hàng theo lý do, khu vực, đơn vị vận chuyển để giảm chi phí ẩn.

## Làm cùng Tấn Phát Digital

[Tấn Phát Digital thiết kế dashboard vận hành](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) gắn với hệ thống quản lý đơn và kho của doanh nghiệp, kèm màn hình treo tường và cảnh báo qua Zalo. Với doanh nghiệp chưa có hệ thống quản lý đơn tập trung, chúng tôi có thể xây [phần mềm quản lý nội bộ dạng web app](/bai-viet/phan-mem-quan-ly-noi-bo-web-app/) trước. Xem tổng quan [dịch vụ thiết kế Dashboard doanh nghiệp](/bai-viet/dich-vu-thiet-ke-dashboard-doanh-nghiep/) và [nguyên tắc thiết kế dashboard dễ đọc](/bai-viet/nguyen-tac-thiet-ke-dashboard-de-doc/).

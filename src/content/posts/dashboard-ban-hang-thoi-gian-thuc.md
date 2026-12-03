---
title: "Thiết kế dashboard bán hàng theo thời gian thực: chỉ số, màn hình và động lực đội sale"
description: "Dashboard bán hàng cho trưởng phòng và nhân viên: doanh số so mục tiêu, dự báo, pipeline, phễu, bảng xếp hạng, hoa hồng thời gian thực, cảnh báo cơ hội treo và cách triển khai."
pubDate: 2026-12-08
category: crm-dashboard
tags: ["Dashboard bán hàng", "Thiết kế Dashboard", "Quản lý sale"]
mainKeyword: "dashboard bán hàng"
secondaryKeywords: ["dashboard doanh số", "báo cáo bán hàng thời gian thực", "KPI bán hàng", "dashboard đội sale", "pipeline bán hàng", "hoa hồng thời gian thực", "sales dashboard"]
service: crm
cover: { id: 38933571, slug: "vibrant-financial-data-visualization-chart-38933571", alt: "Biểu đồ doanh số theo thời gian" }
faq:
  - q: "Bảng xếp hạng sale có gây áp lực tiêu cực không?"
    a: "Có thể nếu chỉ xếp hạng theo doanh số. Nên kết hợp nhiều chỉ số như hoạt động, tỉ lệ chuyển đổi, mức tăng trưởng so với chính mình, và chỉ công khai những chỉ số đội ngũ đồng thuận."
  - q: "Dashboard bán hàng lấy dữ liệu từ đâu?"
    a: "Chủ yếu từ CRM hoặc phần mềm bán hàng, kết hợp phần mềm kế toán cho doanh thu đã thu tiền, và nền tảng quảng cáo cho dữ liệu nguồn lead."
  - q: "Doanh nghiệp chưa có CRM có làm dashboard bán hàng được không?"
    a: "Được ở mức cơ bản nếu dữ liệu bán hàng nằm trong phần mềm bán hàng hoặc bảng tính chuẩn hóa. Tuy vậy, các chỉ số pipeline và phễu cần dữ liệu cơ hội bán hàng, thường chỉ có khi dùng CRM."
  - q: "Dự báo doanh số trên dashboard có chính xác không?"
    a: "Độ chính xác phụ thuộc chất lượng dữ liệu pipeline. Khi nhân viên cập nhật giai đoạn và ngày dự kiến chốt đều đặn, và xác suất mỗi giai đoạn được tính từ dữ liệu lịch sử, dự báo sẽ ngày càng sát."
---

Dashboard bán hàng có hai nhóm người xem với nhu cầu khác nhau. **Trưởng phòng kinh doanh** cần biết đội đang ở đâu so với mục tiêu, cuối kỳ dự kiến về đâu, ai cần hỗ trợ. **Nhân viên sale** cần biết mình còn bao xa so với mục tiêu, thưởng tạm tính bao nhiêu, hôm nay nên gọi ai. Thiết kế tốt phục vụ cả hai, không chỉ để quản lý giám sát.

Bài này hướng dẫn thiết kế **dashboard bán hàng** theo thời gian thực: chỉ số cho từng vai trò, công thức cần thống nhất, mức độ "thời gian thực" phù hợp, màn hình thi đua, kết nối với marketing và cách triển khai.

## Vì sao cần dashboard bán hàng

Không có dashboard, trưởng phòng thường:

- Hỏi từng nhân viên qua Zalo "tháng này được bao nhiêu rồi?".
- Tổng hợp file Excel cuối tuần, số liệu đã cũ khi đến tay giám đốc.
- Phát hiện cơ hội lớn bị bỏ quên khi đã quá muộn.
- Không biết khách rơi rụng ở giai đoạn nào để cải tiến.

Nhân viên thì không biết chính xác mình đang ở đâu so với mục tiêu và thưởng bao nhiêu cho tới cuối tháng.

## Dashboard cho trưởng phòng kinh doanh

### Chỉ số chính

| Chỉ số | Câu hỏi trả lời |
|---|---|
| Doanh số đã chốt so với mục tiêu (tháng, quý) | Có đạt không? |
| Dự báo cuối kỳ = đã chốt + pipeline có trọng số | Nếu giữ nhịp hiện tại thì kết thúc ở đâu? |
| Giá trị pipeline theo giai đoạn | Còn đủ "hàng" để chốt không? |
| Độ phủ pipeline = pipeline / phần còn thiếu của mục tiêu | Pipeline có đủ lớn để bù phần còn thiếu? |
| Phễu chuyển đổi giữa các giai đoạn | Khách rơi rụng ở bước nào? |
| Chu kỳ bán hàng trung bình | Mất bao lâu từ lead đến chốt? |
| Giá trị đơn trung bình | Đơn lớn lên hay nhỏ đi? |
| Hiệu quả theo nhân viên | Ai cần kèm cặp, ai có cách làm tốt cần chia sẻ? |
| Lý do thua | Thua vì giá, vì đối thủ hay vì chậm phản hồi? |

### Danh sách ngoại lệ

Phần hữu ích nhất cho trưởng phòng không phải biểu đồ mà là danh sách việc cần xử lý:

- Cơ hội giá trị lớn không cập nhật quá 14 ngày.
- Lead mới chưa được liên hệ sau 24 giờ.
- Cơ hội quá ngày dự kiến chốt nhưng chưa đóng.
- Báo giá gửi đi chưa có phản hồi quá 7 ngày.
- Khách hàng lớn sắp đến hạn gia hạn hợp đồng.

Mỗi dòng có người phụ trách và nút đi thẳng đến hồ sơ trong CRM.

### Bố cục gợi ý

```text
┌────────────────────────────────────────────────────────────┐
│ Đã chốt │ % mục tiêu │ Dự báo cuối kỳ │ Pipeline │ Độ phủ   │
├─────────────────────────────┬──────────────────────────────┤
│ Doanh số theo tuần           │ Phễu theo giai đoạn          │
│ (so với mục tiêu, cùng kỳ)   │                              │
├─────────────────────────────┼──────────────────────────────┤
│ Hiệu quả theo nhân viên      │ Cần xử lý: cơ hội treo,      │
│                             │ lead chưa liên hệ, báo giá   │
└─────────────────────────────┴──────────────────────────────┘
```

## Dashboard cho nhân viên sale

Nhân viên mở dashboard mỗi sáng, cần thấy:

- **Tiến độ cá nhân:** doanh số so với mục tiêu, còn bao nhiêu ngày, cần trung bình bao nhiêu mỗi ngày còn lại.
- **Hoa hồng, thưởng tạm tính theo thời gian thực.**
- **Việc hôm nay:** khách cần gọi lại, lịch hẹn, báo giá cần gửi.
- **Cơ hội sắp chốt** của mình, sắp xếp theo ngày dự kiến.
- **Lead mới được giao.**

### Vì sao hoa hồng thời gian thực quan trọng

Đây là động lực mạnh nhất để nhân viên cập nhật CRM đầy đủ và đúng giờ. Khi nhân viên thấy con số thưởng tăng ngay sau khi chuyển cơ hội sang "Đã chốt", họ chủ động nhập dữ liệu thay vì phải nhắc. Một dashboard chỉ để quản lý theo dõi sẽ khiến nhân viên coi CRM là công cụ giám sát. Dashboard giúp họ thấy tiền thưởng của chính mình thì họ chủ động dùng.

Lưu ý: hiển thị rõ đây là **số tạm tính**, số chính thức sau đối soát. Tránh tranh chấp khi đơn bị hủy hoặc khách chưa thanh toán.

## Thế nào là "thời gian thực"

| Mức độ | Độ trễ | Phù hợp |
|---|---|---|
| Thời gian thực | Vài giây | Màn hình thi đua trong đợt mở bán, ngày cao điểm |
| Gần thời gian thực | Vài phút | Dashboard hằng ngày của đội sale |
| Theo lịch | Mỗi giờ hoặc mỗi ngày | Báo cáo tổng hợp, dữ liệu từ kế toán |

Không phải chỉ số nào cũng cần thời gian thực. Doanh số đã chốt từ CRM có thể cập nhật tức thì, nhưng doanh thu thực thu từ kế toán thường chỉ cần cập nhật mỗi ngày. Chọn đúng mức giúp hệ thống đơn giản và rẻ hơn.

## Công thức cần thống nhất trước

Thiếu định nghĩa thống nhất, dashboard sẽ bị nghi ngờ và đội sale quay lại tự tính bằng Excel:

- **Doanh số tính theo thời điểm nào:** ký hợp đồng, xuất hóa đơn hay thu tiền? Có thể hiển thị cả ba, nhưng mục tiêu và hoa hồng phải gắn với một định nghĩa rõ ràng.
- **Pipeline có trọng số:** xác suất từng giai đoạn lấy từ dữ liệu lịch sử hay ước tính? Ban đầu có thể ước tính, sau vài tháng nên tính lại từ dữ liệu thật.
- **Đơn chia cho nhiều sale:** chia doanh số và hoa hồng theo tỉ lệ nào?
- **Hoàn tiền, hủy đơn:** trừ vào kỳ nào?
- **Khách chuyển giao giữa nhân viên:** doanh số tính cho ai?

Ghi tất cả vào **từ điển chỉ số** và công bố cho đội ngũ trước khi dashboard đi vào sử dụng.

## Ví dụ tính dự báo cuối kỳ

Giả sử giữa tháng, đội đã chốt 60% mục tiêu. Pipeline đang mở:

| Giai đoạn | Giá trị | Xác suất (từ dữ liệu lịch sử) | Giá trị có trọng số |
|---|---|---|---|
| Đã báo giá | A | 30% | 0,3 × A |
| Thương lượng | B | 60% | 0,6 × B |
| Chờ ký | C | 90% | 0,9 × C |

Dự báo cuối kỳ = đã chốt + (0,3A + 0,6B + 0,9C), chỉ tính các cơ hội có ngày dự kiến chốt trong kỳ. Nếu dự báo thấp hơn mục tiêu, trưởng phòng biết cần đẩy cơ hội nào hoặc tăng lead đầu vào ngay từ giữa tháng, không đợi đến cuối tháng mới biết.

## Bảng xếp hạng và màn hình thi đua

Trong đợt mở bán, ra mắt sản phẩm hoặc cuối quý, một màn hình lớn hiển thị bảng xếp hạng và tổng doanh số cập nhật liên tục tạo không khí rất tốt.

Để bảng xếp hạng tạo động lực thay vì áp lực tiêu cực:

- Xếp hạng theo nhiều tiêu chí: doanh số, số hợp đồng mới, tăng trưởng so với chính mình, tỉ lệ chuyển đổi.
- Chỉ công khai những chỉ số đội ngũ đã đồng thuận.
- Ghi nhận cả nhóm, không chỉ cá nhân dẫn đầu.
- Kết hợp với kèm cặp người đang gặp khó, không chỉ khen người giỏi.

## Kết nối với marketing

Khi dashboard bán hàng có nguồn của từng lead (lưu từ UTM khi khách gửi form), có thể tính **chi phí trên mỗi hợp đồng theo kênh**, không chỉ chi phí trên mỗi lead. Đây là con số giúp phân bổ ngân sách quảng cáo đúng: một kênh có lead rẻ nhưng không chốt được thường đắt hơn kênh có lead đắt nhưng tỉ lệ chốt cao. Xem [dashboard marketing hợp nhất](/bai-viet/dashboard-marketing-hop-nhat/) và [tích hợp CRM với website](/bai-viet/tich-hop-crm-zalo-oa-website-tong-dai/).

## Dashboard trên di động

Đội sale làm việc ngoài văn phòng nhiều. Phiên bản di động nên:

- Hiển thị tiến độ cá nhân và thưởng ở đầu màn hình.
- Danh sách việc hôm nay có nút gọi, nhắn Zalo trực tiếp.
- Cập nhật giai đoạn cơ hội bằng vài lần chạm.
- Tải nhanh trên mạng di động.

## Triển khai

Dashboard bán hàng gần như luôn đi cùng CRM:

- **Đã có CRM may đo:** dashboard là một module trong CRM, dùng chung dữ liệu và phân quyền.
- **Đang dùng CRM có sẵn:** lấy dữ liệu qua API để dựng dashboard riêng nếu báo cáo có sẵn chưa đủ. Xem [dashboard may đo hay công cụ BI](/bai-viet/dashboard-may-do-hay-power-bi-looker-studio/).
- **Chưa có CRM:** bắt đầu với dữ liệu từ phần mềm bán hàng, cân nhắc làm CRM để có dữ liệu pipeline. Xem [dịch vụ thiết kế CRM doanh nghiệp](/bai-viet/dich-vu-thiet-ke-crm-doanh-nghiep/).

### Các bước

1. Thống nhất từ điển chỉ số với trưởng phòng và ban giám đốc.
2. Kiểm tra dữ liệu CRM có đủ trường cần thiết, bổ sung nếu thiếu.
3. Thiết kế màn hình cho từng vai trò với dữ liệu mẫu thật.
4. Lập trình, kết nối, cấu hình cảnh báo.
5. Dùng thử 2–4 tuần, điều chỉnh, rồi gắn vào cuộc họp kinh doanh hằng tuần.

## Dùng dashboard trong cuộc họp kinh doanh hằng tuần

Dashboard chỉ tạo giá trị khi gắn với nhịp làm việc của đội. Một cấu trúc họp kinh doanh 30–45 phút gợi ý:

1. **Nhìn tổng thể (5 phút):** đã chốt, dự báo cuối kỳ, độ phủ pipeline. Đội đang đi đúng hướng hay không?
2. **Phễu (10 phút):** giai đoạn nào đang tắc? Tỉ lệ chuyển từ báo giá sang thương lượng giảm có thể do giá, do chất lượng báo giá hoặc do lead đầu vào kém hơn.
3. **Cơ hội lớn (10–15 phút):** mỗi người phụ trách cơ hội lớn nói ngắn gọn bước tiếp theo và cần hỗ trợ gì.
4. **Danh sách ngoại lệ (5–10 phút):** cơ hội treo, lead chưa liên hệ, báo giá chưa phản hồi. Phân công xử lý ngay.
5. **Ghi nhận (5 phút):** chúc mừng hợp đồng tốt, chia sẻ cách làm hiệu quả.

Khi cuộc họp dựa trên dashboard, không ai phải chuẩn bị báo cáo riêng, và mọi người có lý do để cập nhật CRM đầy đủ trước buổi họp.

## Đánh giá dashboard sau 1–2 tháng

- Trưởng phòng có còn hỏi số liệu qua Zalo không?
- Nhân viên có mở dashboard mỗi ngày không (xem nhật ký truy cập)?
- Dự báo giữa tháng sai lệch bao nhiêu so với kết quả cuối tháng?
- Số cơ hội treo và lead chưa liên hệ có giảm không?

Nếu câu trả lời chưa tốt, hãy hỏi người dùng thiếu gì, thừa gì và điều chỉnh. Dashboard là công cụ sống, cần chỉnh theo cách đội ngũ thật sự làm việc.

## Lỗi thường gặp

- Dashboard chỉ phục vụ quản lý, nhân viên không có lý do để mở.
- Doanh số trên dashboard khác số kế toán, không giải thích rõ định nghĩa.
- Quá nhiều biểu đồ, không có danh sách hành động.
- Dữ liệu pipeline không được cập nhật nên dự báo vô nghĩa.

## Tóm tắt những điểm chính

1. Thiết kế riêng cho trưởng phòng và nhân viên, dùng chung dữ liệu.
2. Hoa hồng tạm tính theo thời gian thực là động lực mạnh nhất để sale cập nhật CRM.
3. Danh sách ngoại lệ (cơ hội treo, lead chưa liên hệ) có giá trị hơn mọi biểu đồ.
4. Thống nhất từ điển chỉ số trước khi dựng dashboard.
5. Gắn dashboard vào cuộc họp kinh doanh hằng tuần để nó thực sự được dùng.

## Làm cùng Tấn Phát Digital

Tấn Phát Digital đã xây cổng hiệu suất và thưởng theo thời gian thực cho đội ngũ kinh doanh, trong phạm vi [dịch vụ thiết kế Dashboard & CRM](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep). Chúng tôi bắt đầu bằng buổi thống nhất từ điển chỉ số, rồi thiết kế màn hình riêng cho trưởng phòng và nhân viên. Xem thêm [các module cần có trong CRM](/bai-viet/cac-module-can-co-trong-crm/) và [dashboard điều hành cho giám đốc](/bai-viet/dashboard-dieu-hanh-cho-giam-doc/).

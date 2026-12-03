---
title: "Dashboard tài chính và dòng tiền cho doanh nghiệp vừa và nhỏ: chỉ số, nguồn dữ liệu và cách triển khai"
description: "Thiết kế dashboard tài chính cho chủ doanh nghiệp: dòng tiền, doanh thu thực thu, công nợ phải thu, phải trả, biên lợi nhuận, chi phí so kế hoạch, dự báo tiền mặt 13 tuần và cảnh báo."
pubDate: 2026-12-25
category: crm-dashboard
tags: ["Dashboard tài chính", "Dòng tiền", "Báo cáo quản trị"]
mainKeyword: "dashboard tài chính"
secondaryKeywords: ["dashboard dòng tiền", "báo cáo quản trị tài chính", "dự báo dòng tiền", "theo dõi công nợ", "KPI tài chính doanh nghiệp", "báo cáo tài chính tự động"]
service: crm
cover: { id: 7947757, slug: "photo-of-paper-with-graphs-7947757", alt: "Báo cáo tài chính có biểu đồ" }
faq:
  - q: "Dashboard tài chính có thay báo cáo tài chính của kế toán không?"
    a: "Không. Báo cáo tài chính theo chuẩn mực kế toán phục vụ thuế, kiểm toán, ngân hàng. Dashboard tài chính là báo cáo quản trị, phục vụ ra quyết định hằng ngày, hằng tuần, nên có thể dùng cách phân loại và tần suất khác."
  - q: "Phần mềm kế toán đã có báo cáo, cần gì dashboard?"
    a: "Báo cáo trong phần mềm kế toán thường tĩnh, theo mẫu kế toán, khó xem nhanh trên điện thoại và không kết hợp với dữ liệu bán hàng, CRM, kế hoạch. Dashboard gom các nguồn, so với kế hoạch và cảnh báo chủ động."
  - q: "Dự báo dòng tiền 13 tuần là gì?"
    a: "Là bảng dự kiến tiền vào, tiền ra theo từng tuần trong khoảng một quý tới, dựa trên công nợ đến hạn, đơn hàng đã chốt, chi phí cố định và kế hoạch chi. Giúp phát hiện sớm tuần nào có thể thiếu tiền."
  - q: "Dữ liệu tài chính nhạy cảm, phân quyền thế nào?"
    a: "Chỉ chủ doanh nghiệp, giám đốc tài chính, kế toán trưởng xem toàn bộ. Trưởng bộ phận xem chi phí và ngân sách của bộ phận mình. Mọi truy cập nên được ghi nhật ký."
---

Nhiều doanh nghiệp có lãi trên sổ sách nhưng vẫn căng thẳng vì thiếu tiền trả lương, trả nhà cung cấp. Lý do quen thuộc: khách hàng nợ lâu, tồn kho tăng, chi phí phát sinh không được theo dõi kịp. Chủ doanh nghiệp thường chỉ biết tình hình tài chính khi kế toán gửi báo cáo cuối tháng, lúc đã quá muộn để điều chỉnh.

**Dashboard tài chính** giúp chủ doanh nghiệp nhìn thấy dòng tiền, công nợ, lợi nhuận và chi phí theo tuần, thậm chí theo ngày. Bài này trình bày các chỉ số nên có, nguồn dữ liệu, cách thiết kế, phân quyền và lộ trình triển khai cho doanh nghiệp vừa và nhỏ.

## Câu hỏi dashboard tài chính cần trả lời

- Hôm nay doanh nghiệp có bao nhiêu tiền, đủ chi trong bao lâu?
- Vài tuần tới tiền vào, tiền ra dự kiến thế nào, tuần nào có thể thiếu?
- Khách nào đang nợ, nợ bao lâu, ai phụ trách thu?
- Tháng này lãi hay lỗ, biên lợi nhuận theo sản phẩm, dịch vụ ra sao?
- Chi phí bộ phận nào đang vượt kế hoạch?

## Bộ chỉ số

### Dòng tiền

| Chỉ số | Ý nghĩa |
|---|---|
| Số dư tiền (ngân hàng + quỹ) | Tiền hiện có |
| Tiền vào, tiền ra theo tuần, tháng | Dòng tiền thực tế |
| Dòng tiền thuần từ hoạt động kinh doanh | Kinh doanh có tự tạo ra tiền không |
| Số ngày đủ tiền chi | Số dư / chi phí trung bình mỗi ngày |
| Dự báo dòng tiền 13 tuần | Phát hiện sớm tuần thiếu hụt |

### Công nợ

| Chỉ số | Ý nghĩa |
|---|---|
| Phải thu theo tuổi nợ (chưa đến hạn, quá hạn 1–30, 31–60, trên 60 ngày) | Rủi ro thu hồi |
| Số ngày thu tiền bình quân (DSO) | Khách trả tiền nhanh hay chậm |
| Top khách hàng nợ nhiều nhất | Ưu tiên thu |
| Phải trả theo hạn | Kế hoạch thanh toán nhà cung cấp |
| Số ngày trả tiền bình quân (DPO) | Doanh nghiệp đang trả nhanh hay chậm |

### Kết quả kinh doanh

| Chỉ số | Ý nghĩa |
|---|---|
| Doanh thu thuần theo tháng, so kế hoạch, cùng kỳ | Tăng trưởng |
| Lợi nhuận gộp, biên lợi nhuận gộp | Hiệu quả giá bán và giá vốn |
| Biên lợi nhuận theo sản phẩm, dịch vụ, khách hàng | Bán gì, cho ai thật sự có lãi |
| Chi phí hoạt động theo nhóm | Chi phí cố định, biến đổi |
| Lợi nhuận hoạt động | Kết quả sau chi phí |
| Điểm hòa vốn tháng | Doanh thu tối thiểu để không lỗ |

### Chi phí và ngân sách

| Chỉ số | Ý nghĩa |
|---|---|
| Chi phí thực tế so ngân sách theo bộ phận | Kiểm soát chi |
| Chi phí marketing trên doanh thu | Hiệu quả marketing |
| Chi phí nhân sự trên doanh thu | Năng suất |
| Khoản chi bất thường | Phát hiện sai sót, gian lận |

### Vốn lưu động

| Chỉ số | Ý nghĩa |
|---|---|
| Giá trị tồn kho, số ngày tồn kho | Vốn kẹt trong hàng |
| Chu kỳ tiền mặt = ngày tồn kho + ngày thu tiền − ngày trả tiền | Bao lâu tiền quay vòng |

Doanh nghiệp không cần tất cả. Chủ doanh nghiệp nhỏ thường bắt đầu với: số dư tiền, dự báo 13 tuần, công nợ phải thu theo tuổi nợ, doanh thu và lợi nhuận gộp so kế hoạch.

## Dự báo dòng tiền 13 tuần

Đây là công cụ quản trị tiền mặt có giá trị nhất cho doanh nghiệp vừa và nhỏ.

```text
Tuần            |  1   |  2   |  3   | ... | 13
Số dư đầu kỳ    |      |      |      |     |
+ Thu từ công nợ đến hạn
+ Thu từ đơn hàng đã chốt (theo lịch thanh toán)
+ Thu khác
− Lương, bảo hiểm
− Thanh toán nhà cung cấp đến hạn
− Thuê mặt bằng, chi phí cố định
− Thuế, lãi vay, trả gốc
− Chi đầu tư, chi khác theo kế hoạch
= Số dư cuối kỳ
Ngưỡng an toàn  |      |      |      |     |
```

- **Dữ liệu thu** lấy từ công nợ phải thu (kế toán) và đơn hàng, hợp đồng đã chốt có lịch thanh toán (CRM).
- **Dữ liệu chi** lấy từ công nợ phải trả, chi phí cố định, lịch lương, kế hoạch chi.
- **Điều chỉnh theo thực tế:** khách hay trả chậm bao nhiêu ngày so với hạn, lấy từ dữ liệu lịch sử.
- **Cảnh báo** khi số dư dự kiến của tuần nào thấp hơn ngưỡng an toàn.

Khi biết trước sáu tuần nữa có thể thiếu tiền, doanh nghiệp có thời gian đẩy thu nợ, đàm phán lịch trả nhà cung cấp, hoãn khoản chi chưa cần, hoặc chuẩn bị hạn mức vay.

## Nguồn dữ liệu

| Nguồn | Dữ liệu |
|---|---|
| Phần mềm kế toán | Doanh thu, giá vốn, chi phí, công nợ, số dư tài khoản |
| Ngân hàng | Số dư, giao dịch (qua sao kê hoặc kết nối nếu ngân hàng hỗ trợ) |
| CRM, phần mềm bán hàng | Đơn hàng, hợp đồng, lịch thanh toán dự kiến |
| Phần mềm kho | Tồn kho, giá trị tồn |
| Bảng kế hoạch (Google Sheets) | Ngân sách, kế hoạch doanh thu, kế hoạch chi |
| Nhân sự, tính lương | Chi phí lương theo bộ phận |

Nếu phần mềm kế toán không có API, dữ liệu có thể lấy qua file xuất theo mẫu cố định, chạy theo lịch. Xem [kiến trúc dữ liệu cho dashboard](/bai-viet/kien-truc-du-lieu-cho-dashboard/).

## Kế toán tài chính và kế toán quản trị

Dashboard tài chính là công cụ quản trị, nên cần thống nhất với kế toán:

- **Doanh thu ghi nhận theo thời điểm nào** cho mục đích quản trị (xuất hóa đơn, giao hàng, thu tiền).
- **Phân bổ chi phí chung** cho bộ phận, sản phẩm theo cách nào.
- **Nhóm chi phí** theo cách quản lý nhìn (marketing, nhân sự, vận hành) có thể khác hệ thống tài khoản kế toán.
- **Đối chiếu hằng tháng** số liệu dashboard với sổ sách, giải thích chênh lệch.

Ghi tất cả vào từ điển chỉ số. Dashboard tài chính mất uy tín rất nhanh nếu số khác báo cáo kế toán mà không ai giải thích được.

## Thiết kế màn hình

### Màn hình chủ doanh nghiệp

```text
┌───────────────────────────────────────────────────────────┐
│ Số dư tiền │ Số ngày đủ chi │ Phải thu quá hạn │ LN gộp tháng │
├──────────────────────────────┬────────────────────────────┤
│ Dự báo dòng tiền 13 tuần     │ Doanh thu, LN gộp so kế hoạch│
│ (vùng đỏ dưới ngưỡng an toàn)│ theo tháng                   │
├──────────────────────────────┼────────────────────────────┤
│ Công nợ theo tuổi nợ         │ Chi phí so ngân sách theo   │
│ + top 10 khách nợ quá hạn    │ bộ phận                     │
└──────────────────────────────┴────────────────────────────┘
```

Áp dụng các nguyên tắc ở [thiết kế dashboard dễ đọc](/bai-viet/nguyen-tac-thiet-ke-dashboard-de-doc/): con số luôn có so sánh, màu đỏ chỉ cho điều cần chú ý.

### Màn hình kế toán, thu nợ

- Danh sách công nợ đến hạn trong tuần, quá hạn, người phụ trách thu.
- Lịch thanh toán nhà cung cấp.
- Giao dịch chưa đối soát.

### Màn hình trưởng bộ phận

- Chi phí bộ phận so ngân sách, các khoản chi lớn.
- Không thấy số liệu tài chính của bộ phận khác.

## Cảnh báo chủ động

- Số dư dự kiến của tuần nào dưới ngưỡng an toàn.
- Khách hàng vượt hạn mức công nợ hoặc quá hạn trên N ngày.
- Chi phí bộ phận vượt ngân sách quá X%.
- Khoản chi bất thường (lớn hơn nhiều so với lịch sử).
- Biên lợi nhuận gộp tháng giảm dưới ngưỡng.

Gửi qua Zalo hoặc email cho người phụ trách, kèm liên kết đến chi tiết.

## Phân quyền và bảo mật

Dữ liệu tài chính nhạy cảm:

- Chủ doanh nghiệp, giám đốc tài chính, kế toán trưởng: toàn bộ.
- Trưởng bộ phận: chi phí, ngân sách bộ phận mình.
- Kinh doanh: công nợ khách hàng mình phụ trách (để thu nợ), không thấy lợi nhuận toàn công ty.
- Ghi nhật ký truy cập, hạn chế xuất dữ liệu.
- Tài khoản kết nối phần mềm kế toán, ngân hàng chỉ có quyền đọc.

## Kết nối với dashboard bán hàng và CRM

Dòng tiền bắt đầu từ bán hàng. Khi CRM có lịch thanh toán của từng hợp đồng, dự báo dòng tiền chính xác hơn nhiều. Khi nhân viên kinh doanh thấy công nợ của khách mình phụ trách ngay trong CRM, việc thu nợ nhanh hơn. Xem [dashboard bán hàng](/bai-viet/dashboard-ban-hang-thoi-gian-thuc/) và [tích hợp CRM với kế toán](/bai-viet/tich-hop-crm-zalo-oa-website-tong-dai/).

## Ví dụ: công ty phân phối tránh được một đợt thiếu tiền

Một công ty phân phối vật tư có lợi nhuận ổn định nhưng thường xuyên căng tiền vào cuối quý. Sau khi dựng dự báo dòng tiền 13 tuần:

- Dashboard cho thấy tuần 7 số dư dự kiến xuống dưới ngưỡng an toàn, do ba khách lớn có lịch trả trùng nhau nhưng lịch sử cho thấy họ thường trả chậm khoảng hai tuần, trong khi cùng lúc phải thanh toán lô hàng nhập lớn.
- Bảng tuổi nợ chỉ ra một khách chiếm phần lớn khoản quá hạn trên 60 ngày.
- Biên lợi nhuận theo khách hàng cho thấy khách này được chiết khấu cao nhất nhưng trả chậm nhất.

Hành động trong 6 tuần còn lại: đàm phán với nhà cung cấp chia lô hàng thành hai đợt thanh toán, giao nhân viên kinh doanh phụ trách thu nợ với lịch cụ thể, tạm dừng giao thêm hàng cho khách vượt hạn mức. Tuần 7 trôi qua mà không phải vay nóng. Chính sách chiết khấu và hạn mức công nợ được điều chỉnh từ quý sau.

Không dashboard nào tạo ra tiền, nhưng biết trước sáu tuần cho doanh nghiệp đủ thời gian để xoay xở.

## Lộ trình triển khai

1. **Tuần 1–2:** chọn chỉ số, thống nhất định nghĩa với kế toán; kiểm tra phần mềm kế toán có API hoặc xuất file được gì.
2. **Tuần 3–4:** kết nối kế toán, ngân hàng; dựng màn hình số dư, công nợ, doanh thu và lợi nhuận gộp.
3. **Tuần 5–6:** dự báo dòng tiền 13 tuần, kết nối lịch thanh toán từ CRM, kế hoạch chi.
4. **Tuần 7–8:** chi phí so ngân sách, cảnh báo, phân quyền.
5. **Hằng tháng:** đối chiếu với sổ sách, điều chỉnh giả định dự báo.

Nếu dữ liệu hiện nằm trong nhiều file Excel, xem [từ báo cáo Excel đến dashboard tự động](/bai-viet/tu-bao-cao-excel-den-dashboard-tu-dong/).

## Lỗi thường gặp

1. Chỉ nhìn lợi nhuận, không nhìn dòng tiền.
2. Dự báo dòng tiền dùng hạn thanh toán trên hợp đồng mà không tính thói quen trả chậm của khách.
3. Số liệu dashboard khác báo cáo kế toán, không có từ điển chỉ số.
4. Dashboard chỉ cập nhật cuối tháng, mất tác dụng cảnh báo.
5. Phân quyền lỏng, nhiều người thấy lương, lợi nhuận.
6. Quá nhiều chỉ số tài chính phức tạp mà chủ doanh nghiệp không dùng.

## Làm cùng Tấn Phát Digital

[Tấn Phát Digital thiết kế dashboard tài chính](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) kết nối phần mềm kế toán, CRM và bảng kế hoạch, với dự báo dòng tiền 13 tuần, cảnh báo công nợ và phân quyền theo vai trò. Chúng tôi làm việc với kế toán trưởng để thống nhất định nghĩa trước khi dựng. Xem tổng quan [dịch vụ thiết kế Dashboard doanh nghiệp](/bai-viet/dich-vu-thiet-ke-dashboard-doanh-nghiep/) và [dashboard điều hành cho giám đốc](/bai-viet/dashboard-dieu-hanh-cho-giam-doc/).

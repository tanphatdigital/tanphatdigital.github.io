---
title: "Quy trình xây dựng CRM doanh nghiệp 6 giai đoạn: từ khảo sát đến vận hành"
description: "6 giai đoạn triển khai CRM may đo: khảo sát quy trình, thiết kế dữ liệu và phân quyền, prototype, phát triển theo vòng lặp, chuyển dữ liệu và kiểm thử, đào tạo và vận hành, kèm đầu ra và rủi ro từng giai đoạn."
pubDate: 2026-12-08
category: crm-dashboard
tags: ["Thiết kế CRM", "Quy trình triển khai", "Quản lý dự án phần mềm"]
mainKeyword: "quy trình xây dựng CRM"
secondaryKeywords: ["triển khai CRM", "các bước xây dựng CRM", "dự án CRM", "xây dựng phần mềm CRM", "triển khai CRM thành công", "khảo sát yêu cầu CRM"]
service: crm
cover: { id: 3860809, slug: "cheerful-diverse-colleagues-working-on-laptops-in-workspace-3860809", alt: "Đội ngũ làm việc cùng nhau trên laptop" }
faq:
  - q: "Doanh nghiệp cần bỏ ra bao nhiêu thời gian cho dự án CRM?"
    a: "Người đầu mối cần khoảng 2–4 giờ mỗi tuần để trả lời câu hỏi và duyệt kết quả. Giai đoạn khảo sát và kiểm thử cần thêm thời gian của người dùng thực tế ở các phòng ban."
  - q: "Có thể thay đổi yêu cầu giữa chừng không?"
    a: "Có, đó là lý do nên phát triển theo vòng lặp ngắn. Thay đổi được đánh giá về thời gian và chi phí, rồi đưa vào vòng tiếp theo thay vì làm lại từ đầu."
  - q: "Nên triển khai CRM cho toàn công ty cùng lúc hay từng nhóm?"
    a: "Nên chọn một nhóm dùng thử trước 1–2 tuần, sửa các vướng mắc, rồi mới mở rộng. Triển khai đồng loạt khi còn lỗi dễ khiến người dùng mất niềm tin."
  - q: "Ai nên là người đầu mối dự án CRM phía doanh nghiệp?"
    a: "Người hiểu rõ quy trình bán hàng và có quyền quyết định, thường là trưởng phòng kinh doanh hoặc giám đốc vận hành. Không nên giao cho người chỉ làm IT nhưng không nắm nghiệp vụ."
---

Một dự án CRM không phải là "mua phần mềm" mà là **số hóa cách doanh nghiệp bán hàng và chăm sóc khách hàng**. Vì vậy phần quan trọng nhất không nằm ở lập trình mà ở việc hiểu đúng quy trình, thiết kế dữ liệu đúng ngay từ đầu, và đưa được người dùng vào sử dụng thật.

Bài này mô tả **quy trình xây dựng CRM** 6 giai đoạn mà Tấn Phát Digital áp dụng cho các dự án CRM may đo, kèm mục tiêu, công việc, đầu ra và những rủi ro cần tránh ở từng giai đoạn. Nếu bạn đang chuẩn bị dự án CRM, có thể dùng bài này để lên kế hoạch hoặc đối chiếu với đơn vị đang làm việc cùng.

## Tổng quan 6 giai đoạn

| Giai đoạn | Thời gian tham khảo | Đầu ra chính |
|---|---|---|
| 1. Khảo sát quy trình | 1–2 tuần | Tài liệu quy trình, yêu cầu xếp ưu tiên |
| 2. Thiết kế dữ liệu, phân quyền | 1 tuần | Sơ đồ dữ liệu, ma trận quyền, danh sách báo cáo |
| 3. Prototype giao diện | 1–2 tuần | Prototype đã được người dùng thật thử |
| 4. Phát triển theo vòng lặp | 4–8 tuần | Phần mềm dùng được sau mỗi vòng |
| 5. Chuyển dữ liệu, kiểm thử | 1–2 tuần | Dữ liệu đã đối soát, biên bản kiểm thử |
| 6. Đào tạo, vận hành, bàn giao | 2–4 tuần | Người dùng thành thạo, mã nguồn, tài liệu |

Tổng thời gian cho phiên bản đầu thường 10–16 tuần, tùy độ phức tạp. Các giai đoạn có thể chồng lên nhau một phần.

## Giai đoạn 1: Khảo sát quy trình

**Mục tiêu:** hiểu cách doanh nghiệp thực sự bán hàng và chăm sóc khách, không phải cách quy trình được viết trên giấy.

**Công việc:**

- **Phỏng vấn từng nhóm người dùng:** nhân viên kinh doanh, trưởng nhóm, chăm sóc khách hàng, kế toán, ban giám đốc. Mỗi nhóm có nhu cầu và nỗi khổ khác nhau.
- **Quan sát công việc thực tế:** ngồi cạnh nhân viên kinh doanh nửa ngày thường phát hiện nhiều điều hơn một buổi họp.
- **Thu thập mẫu biểu đang dùng:** file Excel, mẫu báo giá, hợp đồng, báo cáo tuần, tin nhắn mẫu.
- **Vẽ quy trình hiện tại (as-is)** và **quy trình mong muốn (to-be)**.
- **Xác định điểm đau lớn nhất** của từng nhóm.
- **Ghi lại số liệu nền:** tỉ lệ chuyển đổi, thời gian phản hồi lead, thời gian làm báo cáo.

**Đầu ra:** tài liệu quy trình, danh sách yêu cầu được xếp ưu tiên theo ba mức: bắt buộc, nên có, sau này.

**Rủi ro:** chỉ hỏi ban giám đốc, bỏ qua người dùng trực tiếp. Kết quả là CRM phục vụ báo cáo nhưng làm khó nhân viên.

## Giai đoạn 2: Thiết kế dữ liệu và phân quyền

**Mục tiêu:** quyết định hệ thống lưu thông tin gì, quan hệ ra sao, ai được làm gì.

**Công việc:**

- **Xác định đối tượng dữ liệu:** công ty, người liên hệ, lead, cơ hội, báo giá, hợp đồng, sản phẩm, công việc, tương tác, phiếu hỗ trợ...
- **Quan hệ giữa các đối tượng:** một công ty có nhiều người liên hệ, một cơ hội có nhiều báo giá, một hợp đồng thuộc một cơ hội...
- **Trạng thái và điều kiện chuyển trạng thái.** Ví dụ: cơ hội chỉ chuyển sang "Đã chốt" khi có hợp đồng đính kèm; báo giá trên một giá trị nhất định cần trưởng phòng duyệt.
- **Ma trận phân quyền:** vai trò × hành động × phạm vi dữ liệu.
- **Danh sách báo cáo** và dữ liệu nguồn của từng báo cáo. Báo cáo quyết định trường nào bắt buộc nhập.

Ví dụ một phần ma trận phân quyền:

| Vai trò | Khách hàng | Cơ hội | Báo giá | Xuất dữ liệu |
|---|---|---|---|---|
| Nhân viên kinh doanh | Xem, sửa của mình | Xem, sửa của mình | Tạo, gửi | Không |
| Trưởng nhóm | Xem, sửa của nhóm | Xem, sửa của nhóm | Duyệt dưới ngưỡng | Của nhóm |
| Giám đốc kinh doanh | Toàn bộ | Toàn bộ | Duyệt mọi mức | Có, ghi nhật ký |
| Kế toán | Xem | Xem đã chốt | Xem | Có, ghi nhật ký |

**Đầu ra:** sơ đồ dữ liệu, ma trận phân quyền, danh sách báo cáo.

**Rủi ro:** thiết kế dữ liệu quá đơn giản, sau vài tháng không làm được báo cáo cần thiết; hoặc quá phức tạp, nhân viên phải nhập quá nhiều.

## Giai đoạn 3: Prototype giao diện

**Mục tiêu:** để người dùng thật thử trước khi viết dòng mã nào.

**Công việc:**

- Thiết kế các màn hình chính trên Figma dưới dạng prototype bấm được.
- Cho **người dùng thật** thực hiện các tác vụ hằng ngày: thêm khách hàng mới, cập nhật cơ hội, tạo báo giá, xem việc hôm nay.
- Ghi lại chỗ họ lúng túng, chỗ phải bấm quá nhiều, trường nào thừa.
- Chỉnh sửa và thử lại.

Đây là giai đoạn rẻ nhất để phát hiện sai sót. Sửa một màn hình trên Figma mất vài giờ, sửa sau khi đã lập trình mất vài ngày.

**Đầu ra:** prototype đã duyệt, design system (màu, chữ, thành phần).

**Rủi ro:** bỏ qua giai đoạn này để "tiết kiệm thời gian", rồi phải làm lại giao diện sau khi người dùng phản đối.

Nguyên tắc thiết kế giao diện CRM và dashboard dễ dùng xem trong bài [nguyên tắc thiết kế dashboard dễ đọc](/bai-viet/nguyen-tac-thiet-ke-dashboard-de-doc/).

## Giai đoạn 4: Phát triển theo vòng lặp

**Mục tiêu:** xây phần mềm từng phần, doanh nghiệp thấy và góp ý liên tục.

Chia thành các vòng 1–2 tuần. Mỗi vòng bàn giao một phần **dùng được** trên môi trường thử:

| Vòng | Nội dung ví dụ |
|---|---|
| 1 | Đăng nhập, phân quyền, quản lý khách hàng và người liên hệ, chống trùng |
| 2 | Cơ hội bán hàng, pipeline dạng kéo thả, lý do thắng/thua |
| 3 | Báo giá, hợp đồng, công việc và nhắc việc |
| 4 | Báo cáo, dashboard |
| 5 | Tích hợp: website, Zalo OA, tổng đài, kế toán |

Cuối mỗi vòng có buổi demo 30–60 phút để doanh nghiệp xem và góp ý. Góp ý được phân loại: sửa ngay, đưa vào vòng sau, hoặc để giai đoạn sau.

Các tích hợp phổ biến và lưu ý kỹ thuật được mô tả trong bài [tích hợp CRM với Zalo OA, website, tổng đài](/bai-viet/tich-hop-crm-zalo-oa-website-tong-dai/).

**Đầu ra:** phần mềm hoàn chỉnh trên môi trường thử, ghi chú phát hành từng vòng.

**Rủi ro:** yêu cầu phình to qua mỗi buổi demo. Cần người đầu mối có quyền nói "để giai đoạn sau".

## Giai đoạn 5: Chuyển dữ liệu và kiểm thử

**Mục tiêu:** hệ thống có dữ liệu thật, sạch, và hoạt động đúng nghiệp vụ.

**Chuyển dữ liệu:**

- Kiểm kê nguồn dữ liệu, quyết định chuyển gì.
- Làm sạch, chuẩn hóa (đặc biệt số điện thoại), gộp trùng.
- Ánh xạ cột cũ sang trường mới, chạy thử nhiều lần.
- Nhập chính thức và đối soát.

Chi tiết ở bài [chuyển dữ liệu khách hàng từ Excel sang CRM](/bai-viet/chuyen-du-lieu-khach-hang-tu-excel-sang-crm/).

**Kiểm thử:**

| Loại | Nội dung |
|---|---|
| Nghiệp vụ | Người dùng thật chạy kịch bản hằng ngày từ đầu đến cuối |
| Phân quyền | Đăng nhập từng vai trò, thử truy cập dữ liệu không được phép |
| Tích hợp | Gửi form thử, gọi thử, đồng bộ kế toán thử |
| Hiệu năng | Thao tác với khối lượng dữ liệu thật |
| Bảo mật | Xác thực, nhật ký, sao lưu và khôi phục |

Phần bảo mật xem kỹ trong bài [bảo mật dữ liệu khách hàng trong CRM](/bai-viet/bao-mat-du-lieu-khach-hang-trong-crm/).

**Đầu ra:** biên bản kiểm thử, dữ liệu đã chuyển và đối soát.

**Rủi ro:** chuyển dữ liệu "bẩn", người dùng thấy khách hàng trùng, sai ngay ngày đầu và mất niềm tin.

## Giai đoạn 6: Đào tạo, vận hành và bàn giao

**Mục tiêu:** mọi người dùng CRM thật trong công việc hằng ngày.

**Công việc:**

- **Đào tạo theo vai trò**, không đào tạo chung một buổi cho tất cả. Nhân viên kinh doanh học thao tác hằng ngày, quản lý học báo cáo và duyệt.
- **Tài liệu và video ngắn** cho từng tác vụ.
- **Nhóm dùng thử trước** 1–2 tuần, sửa vướng mắc, rồi triển khai toàn công ty.
- **Chốt thời điểm chuyển hẳn:** sau ngày này, dữ liệu mới chỉ nhập vào CRM. Không để nhập song song vào Excel quá lâu.
- **Ban giám đốc dùng báo cáo từ CRM trong họp** ngay từ tuần đầu. Đây là cách nhanh nhất để mọi người nhập dữ liệu đầy đủ.
- **Kênh hỗ trợ** trong 2–4 tuần đầu: nhóm chat, người phụ trách giải đáp.

**Bàn giao:** mã nguồn, tài liệu kỹ thuật, tài khoản quản trị, lịch bảo trì và sao lưu.

**Rủi ro:** đào tạo một buổi rồi để người dùng tự xoay xở; lãnh đạo vẫn hỏi số liệu qua Zalo thay vì xem CRM.

## Sau khi vận hành

| Mốc | Việc cần làm |
|---|---|
| 30 ngày | Đo mức độ sử dụng, thu phản hồi, sửa trở ngại |
| 90 ngày | Đánh giá chất lượng dữ liệu, chỉ số bán hàng ban đầu |
| 6 tháng | So sánh với số liệu nền, ước tính hiệu quả, lên kế hoạch giai đoạn 2 |

Các chỉ số cụ thể trong bài [đo lường hiệu quả CRM](/bai-viet/do-luong-hieu-qua-crm/). Các yêu cầu mới được gom lại và phát triển theo đợt.

## Rủi ro thường gặp và cách tránh

| Rủi ro | Cách tránh |
|---|---|
| Yêu cầu phình to | Chỉ làm nhóm "bắt buộc" cho phiên bản đầu |
| Người dùng không dùng | Đưa họ vào từ giai đoạn khảo sát và prototype |
| Dữ liệu cũ quá lộn xộn | Bắt đầu làm sạch ngay từ giai đoạn 1 |
| Phụ thuộc một người phía doanh nghiệp | Có người đầu mối dự phòng |
| Tích hợp gặp trục trặc với bên thứ ba | Kiểm tra API, quyền truy cập từ sớm |
| Trễ tiến độ do chờ duyệt | Lịch demo cố định, thời hạn phản hồi rõ ràng |

## Vai trò các bên

| Vai trò | Phía | Trách nhiệm |
|---|---|---|
| Nhà tài trợ dự án | Doanh nghiệp | Giám đốc, quyết định phạm vi và ngân sách |
| Người đầu mối | Doanh nghiệp | Gom yêu cầu, duyệt, điều phối người dùng |
| Người dùng chủ chốt | Doanh nghiệp | Tham gia khảo sát, thử prototype, kiểm thử |
| Quản lý dự án | Đơn vị phát triển | Tiến độ, phạm vi, rủi ro |
| Phân tích nghiệp vụ, UX | Đơn vị phát triển | Khảo sát, thiết kế dữ liệu, prototype |
| Lập trình, kiểm thử | Đơn vị phát triển | Phát triển, tích hợp, chất lượng |

## Làm cùng Tấn Phát Digital

Đây là quy trình [Tấn Phát Digital](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) áp dụng cho các dự án CRM và dashboard may đo trên nền Next.js, NestJS, PostgreSQL. Doanh nghiệp được bàn giao mã nguồn, tài liệu và đào tạo sử dụng. Nếu bạn còn phân vân có nên làm CRM riêng, hãy đọc [CRM may đo hay CRM có sẵn](/bai-viet/crm-may-do-hay-crm-co-san/), hoặc xem tổng quan tại [dịch vụ thiết kế CRM doanh nghiệp](/bai-viet/dich-vu-thiet-ke-crm-doanh-nghiep/).

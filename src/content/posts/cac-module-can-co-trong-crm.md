---
title: "Các module cần có trong CRM doanh nghiệp: cốt lõi, mở rộng và nâng cao"
description: "Danh sách module CRM chia theo mức ưu tiên: khách hàng, pipeline, công việc, báo cáo, báo giá, chăm sóc sau bán, tự động hóa, cổng khách hàng, AI, cùng module bắt buộc như phân quyền, nhật ký và cách chọn cho phiên bản đầu."
pubDate: 2026-12-10
category: crm-dashboard
tags: ["Thiết kế CRM", "Tính năng CRM", "Quản lý bán hàng"]
mainKeyword: "các module CRM"
secondaryKeywords: ["tính năng CRM", "chức năng phần mềm CRM", "CRM gồm những gì", "pipeline bán hàng", "quản lý khách hàng", "tự động hóa CRM", "module CRM cho doanh nghiệp"]
service: crm
cover: { id: 1181370, slug: "group-of-people-using-laptop-computer-1181370", alt: "Nhóm người dùng phần mềm trên laptop" }
faq:
  - q: "Phiên bản đầu tiên của CRM nên có bao nhiêu module?"
    a: "Chỉ các module nhân viên dùng hằng ngày: khách hàng và liên hệ, cơ hội bán hàng, công việc và nhắc việc, cùng một vài báo cáo cơ bản. Các module khác thêm sau khi đã có người dùng thật."
  - q: "CRM có cần ứng dụng di động không?"
    a: "Cần nếu đội bán hàng làm việc ngoài hiện trường nhiều. Nếu chủ yếu làm tại văn phòng, giao diện web tối ưu cho di động thường là đủ cho phiên bản đầu."
  - q: "Lead và khách hàng có nên tách riêng không?"
    a: "Tùy quy trình. Nhiều doanh nghiệp B2B tách lead (chưa xác minh) và khách hàng (đã có nhu cầu rõ) để giữ dữ liệu sạch. Doanh nghiệp B2C nhỏ có thể dùng chung một danh sách với trạng thái phân biệt."
  - q: "AI trong CRM có cần thiết ngay không?"
    a: "Chưa cần ở phiên bản đầu. AI hữu ích khi đã có đủ dữ liệu sạch về khách hàng và lịch sử tương tác. Thêm AI khi dữ liệu còn lộn xộn thường cho kết quả kém."
---

Khi lên yêu cầu cho CRM, nhiều doanh nghiệp liệt kê mọi tính năng từng thấy ở các phần mềm lớn. Kết quả là dự án kéo dài, chi phí tăng, và nhân viên bị ngợp bởi hàng chục màn hình họ không dùng. Cách làm tốt hơn là chia module thành ba tầng và triển khai dần, bắt đầu từ những gì đội bán hàng cần mỗi ngày.

Bài này liệt kê **các module CRM** theo ba tầng ưu tiên, các module "ẩn" nhưng bắt buộc, module đặc thù theo ngành, và cách chọn module cho phiên bản đầu tiên.

## Tổng quan ba tầng

| Tầng | Khi nào làm | Module |
|---|---|---|
| Cốt lõi | Phiên bản đầu | Khách hàng, liên hệ, cơ hội bán hàng, công việc, báo cáo cơ bản |
| Mở rộng | Sau 1–3 tháng sử dụng | Báo giá, sản phẩm, chăm sóc sau bán, hỗ trợ, chiến dịch, tích hợp, dashboard |
| Nâng cao | Khi quy trình và dữ liệu đã ổn định | Tự động hóa, cổng khách hàng/đại lý, ứng dụng di động, hoa hồng, AI |

## Tầng 1: Module cốt lõi

### 1. Khách hàng và liên hệ

Trái tim của CRM: một nơi duy nhất chứa mọi thông tin về khách hàng.

- **Hồ sơ công ty** (khách hàng doanh nghiệp): tên, mã số thuế, ngành, quy mô, địa chỉ.
- **Người liên hệ:** một công ty có nhiều người liên hệ với vai trò khác nhau (người quyết định, người dùng, kế toán).
- **Nguồn khách hàng:** website, quảng cáo, giới thiệu, sự kiện, gọi lạnh. Dữ liệu này quyết định bạn biết kênh nào hiệu quả.
- **Lịch sử tương tác:** cuộc gọi, email, tin nhắn, cuộc gặp, ghi chú, theo thời gian.
- **Chống trùng lặp** theo số điện thoại chuẩn hóa, email, mã số thuế.
- **Người phụ trách**, có lịch sử chuyển giao.
- **Phân loại, nhãn:** ngành, khu vực, tiềm năng.

### 2. Cơ hội bán hàng (pipeline)

- **Các giai đoạn bán hàng** theo quy trình riêng của doanh nghiệp, ví dụ: mới → đã liên hệ → khảo sát → đã báo giá → thương lượng → thắng/thua.
- **Giá trị dự kiến, xác suất, ngày dự kiến chốt.**
- **Giao diện kéo thả dạng bảng Kanban** để cập nhật nhanh.
- **Điều kiện chuyển giai đoạn:** ví dụ phải có báo giá mới được chuyển sang "Đã báo giá".
- **Lý do thắng hoặc thua** (bắt buộc khi đóng cơ hội). Đây là dữ liệu quý nhất cho cải tiến bán hàng.

### 3. Công việc và nhắc việc

- Tạo công việc gắn với khách hàng hoặc cơ hội.
- Nhắc lịch gọi lại, lịch hẹn, hạn gửi báo giá.
- **Danh sách việc cần làm hôm nay** cho từng nhân viên.
- Đồng bộ lịch (Google Calendar, Outlook) nếu cần.

Đây là module giúp nhân viên thấy CRM có ích cho chính mình, không chỉ để báo cáo.

### 4. Báo cáo cơ bản

- Số lead mới theo nguồn, theo thời gian.
- Giá trị pipeline theo giai đoạn và theo nhân viên.
- Tỉ lệ chuyển đổi giữa các giai đoạn.
- Doanh số đã chốt so với mục tiêu.
- Lý do thua phổ biến.

## Tầng 2: Module mở rộng

| Module | Nội dung | Khi nào cần |
|---|---|---|
| Báo giá và hợp đồng | Tạo báo giá từ sản phẩm, nhiều phiên bản, duyệt nội bộ, xuất PDF theo mẫu, theo dõi trạng thái | Báo giá phức tạp, cần duyệt |
| Sản phẩm và bảng giá | Danh mục, giá theo nhóm khách, chiết khấu, combo | Nhiều sản phẩm, chính sách giá đa dạng |
| Chăm sóc sau bán | Lịch chăm sóc định kỳ, bảo hành, gia hạn, khảo sát hài lòng | Dịch vụ dài hạn, bán lặp lại |
| Phiếu hỗ trợ (ticket) | Khách gửi yêu cầu, phân công, theo dõi thời gian xử lý | Có bộ phận hỗ trợ khách hàng |
| Chiến dịch | Gửi email, Zalo ZNS theo phân khúc, theo dõi kết quả | Marketing tới khách cũ |
| Tích hợp | Website, Zalo OA, tổng đài, kế toán, quảng cáo | Dữ liệu nằm ở nhiều hệ thống |
| Dashboard điều hành | Màn hình tổng hợp cho ban giám đốc | Lãnh đạo cần nhìn tổng thể |

Chi tiết tích hợp: [tích hợp CRM với website, Zalo OA, tổng đài](/bai-viet/tich-hop-crm-zalo-oa-website-tong-dai/). Dashboard: [dashboard điều hành cho giám đốc](/bai-viet/dashboard-dieu-hanh-cho-giam-doc/).

## Tầng 3: Module nâng cao

### Tự động hóa quy trình

- Tự giao lead theo khu vực, sản phẩm hoặc xoay vòng.
- Tự tạo công việc khi cơ hội đổi giai đoạn.
- Tự nhắc khi khách không được liên hệ quá N ngày.
- Tự gửi email, tin nhắn theo mẫu ở các mốc nhất định.
- Tự thu hồi khách khi nhân viên không chăm sóc.

### Cổng khách hàng hoặc đại lý

Khách hoặc đại lý đăng nhập để xem báo giá, hợp đồng, tiến độ, hóa đơn, gửi yêu cầu. Giảm cuộc gọi hỏi thông tin, tăng tính chuyên nghiệp.

### Ứng dụng di động

Cho đội bán hàng hiện trường: check-in vị trí, chụp ảnh, ghi chú giọng nói, xem thông tin khách ngay trước cuộc gặp.

### Hoa hồng và KPI

Tính hoa hồng theo chính sách, hiển thị thưởng tạm tính theo thời gian thực. Đây là động lực mạnh để nhân viên cập nhật CRM đầy đủ. Xem [dashboard bán hàng theo thời gian thực](/bai-viet/dashboard-ban-hang-thoi-gian-thuc/).

### AI hỗ trợ

- Tóm tắt lịch sử tương tác dài trước cuộc gọi.
- Gợi ý bước tiếp theo.
- Chấm điểm lead theo khả năng chuyển đổi.
- Soạn nháp email, tin nhắn.

AI chỉ nên làm khi đã có đủ dữ liệu sạch. Với dữ liệu lộn xộn, gợi ý của AI thường sai.

## Module "ẩn" nhưng bắt buộc

Những thứ không ai liệt kê trong yêu cầu nhưng hệ thống nào cũng cần:

| Module | Vì sao bắt buộc |
|---|---|
| Phân quyền theo vai trò và theo dữ liệu | Nhân viên chỉ xem khách của mình, trưởng nhóm xem cả nhóm |
| Nhật ký thao tác | Ai sửa gì, lúc nào; giải quyết tranh chấp, điều tra sự cố |
| Nhập, xuất dữ liệu có kiểm soát | Chuyển dữ liệu cũ, làm báo cáo, nhưng chống rò rỉ |
| Sao lưu tự động | Không mất dữ liệu khi có sự cố |
| Trường tùy chỉnh | Thêm thông tin mà không cần lập trình lại |
| Thông báo | Trong ứng dụng, email, Zalo |
| Quản lý người dùng | Thêm, khóa tài khoản khi nhân viên nghỉ việc |
| Tìm kiếm toàn cục | Tìm khách theo tên, số điện thoại, công ty trong một ô |

Phần bảo mật được nói kỹ trong bài [bảo mật dữ liệu khách hàng trong CRM](/bai-viet/bao-mat-du-lieu-khach-hang-trong-crm/).

## Module đặc thù theo ngành

| Ngành | Module đặc thù |
|---|---|
| Bất động sản | Giỏ hàng, giữ chỗ, đại lý F1/F2, tiến độ thanh toán. Xem [CRM cho bất động sản](/bai-viet/crm-cho-doanh-nghiep-bat-dong-san/) |
| Giáo dục, đào tạo | Khóa học, lớp, học thử, điểm danh, học phí, cổng phụ huynh. Xem [CRM cho trung tâm đào tạo](/bai-viet/crm-cho-trung-tam-dao-tao/) |
| Xây dựng, B2B dự án | Khảo sát, dự toán, hạng mục, nghiệm thu, công nợ theo giai đoạn |
| Phân phối | Đại lý, chính sách giá theo cấp, đơn hàng, công nợ, tuyến bán hàng |
| Dịch vụ bảo trì, sửa chữa | Thiết bị khách hàng, lịch bảo trì, phiếu dịch vụ, kỹ thuật viên |
| Y tế, thẩm mỹ | Lịch hẹn, liệu trình, nhắc tái khám (cần lưu ý đặc biệt về dữ liệu sức khỏe) |

## Cách chọn module cho phiên bản đầu

Với mỗi tính năng, hỏi một câu: **"Nếu thiếu tính năng này, nhân viên có quay lại Excel không?"**

- Có → phiên bản đầu.
- Không → để sau.

Thêm hai câu hỏi phụ:

- Ban giám đốc có cần báo cáo này mỗi tuần không? Nếu có, dữ liệu nguồn của báo cáo phải có từ phiên bản đầu.
- Tính năng này có phụ thuộc vào dữ liệu chưa có không? Nếu có, để sau.

### Ví dụ phân loại

| Tính năng | Quay lại Excel nếu thiếu? | Quyết định |
|---|---|---|
| Danh sách khách và lịch sử | Có | Phiên bản đầu |
| Pipeline kéo thả | Có | Phiên bản đầu |
| Nhắc gọi lại | Có (dùng sổ tay, nhắc điện thoại) | Phiên bản đầu |
| Báo giá PDF theo mẫu | Có, nếu báo giá hằng ngày | Phiên bản đầu hoặc vòng 2 |
| Chiến dịch email | Không | Giai đoạn 2 |
| Chấm điểm lead bằng AI | Không | Giai đoạn 3 |
| Cổng đại lý | Không | Giai đoạn 2–3 |

## Thiết kế dữ liệu cho từng module

Chọn module xong, bước tiếp theo là quyết định mỗi module lưu những trường dữ liệu nào. Đây là chỗ nhiều dự án CRM đi lệch: hoặc quá ít trường, đến khi cần báo cáo thì không có dữ liệu; hoặc quá nhiều trường bắt buộc, nhân viên ngại nhập.

Cách cân bằng:

- **Bắt đầu từ báo cáo.** Liệt kê báo cáo cần có, xác định trường nào phục vụ báo cáo nào. Trường không phục vụ báo cáo hay thao tác nào thì không cần.
- **Chia trường bắt buộc theo giai đoạn.** Lúc tạo lead chỉ cần tên và số điện thoại. Khi chuyển sang "Đã báo giá" mới bắt buộc giá trị dự kiến. Khi đóng cơ hội mới bắt buộc lý do thắng/thua.
- **Tự động điền khi có thể.** Nguồn lead lấy từ UTM của form website, người phụ trách lấy từ quy tắc phân giao, ngày tạo tự động.
- **Dùng danh mục cố định** thay vì gõ tự do cho các trường như ngành, khu vực, nguồn. Gõ tự do sinh ra "HCM", "TPHCM", "Hồ Chí Minh" và báo cáo bị chia nhỏ.

## Module và người dùng: ai dùng gì

| Module | Nhân viên kinh doanh | Trưởng nhóm | Ban giám đốc | Kế toán | CSKH |
|---|---|---|---|---|---|
| Khách hàng, liên hệ | Hằng ngày | Hằng ngày | Khi cần | Xem | Hằng ngày |
| Pipeline | Hằng ngày | Hằng ngày | Hằng tuần | — | — |
| Công việc | Hằng ngày | Hằng ngày | — | — | Hằng ngày |
| Báo giá | Hằng ngày | Duyệt | Duyệt mức lớn | Xem | — |
| Chăm sóc, hỗ trợ | Thỉnh thoảng | Theo dõi | Báo cáo | — | Hằng ngày |
| Báo cáo, dashboard | Xem của mình | Hằng ngày | Hằng tuần | Tài chính | Của bộ phận |

Bảng này giúp quyết định giao diện mặc định cho từng vai trò: mỗi người mở CRM ra là thấy ngay thứ mình cần nhất.

## Sai lầm khi chọn module

1. **Làm tất cả cùng lúc**, dự án kéo dài, người dùng chờ quá lâu.
2. **Sao chép tính năng từ CRM lớn** mà quy trình doanh nghiệp không cần.
3. **Quên module "ẩn"**, đến khi nhân viên nghỉ việc mới phát hiện không có cách khóa tài khoản và chuyển giao khách.
4. **Quá nhiều trường bắt buộc** trong hồ sơ khách hàng, nhân viên ngại nhập.
5. **Không có báo cáo lý do thua**, mất dữ liệu cải tiến quan trọng nhất.

## Làm cùng Tấn Phát Digital

Tấn Phát Digital xây CRM theo đúng cách chia tầng này: phiên bản đầu đi vào sử dụng nhanh, các module sau phát triển theo nhu cầu thực tế và dữ liệu sử dụng. Quy trình triển khai được mô tả trong bài [quy trình xây dựng CRM 6 giai đoạn](/bai-viet/quy-trinh-xay-dung-crm-doanh-nghiep/). Xem phạm vi [dịch vụ thiết kế CRM và dashboard](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep), hoặc đọc tổng quan tại [dịch vụ thiết kế CRM doanh nghiệp](/bai-viet/dich-vu-thiet-ke-crm-doanh-nghiep/).

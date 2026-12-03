---
title: "Chuyển dữ liệu khách hàng từ Excel sang CRM: làm sạch, chuẩn hóa và nhập không mất dữ liệu"
description: "Quy trình chuyển dữ liệu khách hàng từ nhiều file Excel, Zalo, sổ tay sang CRM: kiểm kê, làm sạch, chuẩn hóa số điện thoại, gộp trùng, ánh xạ trường, nhập thử, đối chiếu và lưu ý pháp lý."
pubDate: 2026-12-12
category: crm-dashboard
tags: ["Chuyển dữ liệu", "CRM", "Làm sạch dữ liệu"]
mainKeyword: "chuyển dữ liệu từ Excel sang CRM"
secondaryKeywords: ["import dữ liệu khách hàng vào CRM", "làm sạch dữ liệu khách hàng", "chuẩn hóa số điện thoại", "gộp khách hàng trùng", "migration dữ liệu CRM", "data cleaning"]
service: crm
cover: { id: 577210, slug: "close-up-photo-of-gray-laptop-577210", alt: "Laptop xử lý dữ liệu" }
faq:
  - q: "Có nên nhập toàn bộ dữ liệu cũ vào CRM không?"
    a: "Không nhất thiết. Nên nhập khách hàng còn giá trị (đang giao dịch, có tương tác gần đây, có công nợ) và lịch sử cần thiết. Dữ liệu quá cũ, không còn liên lạc được có thể lưu trữ riêng thay vì làm nặng CRM."
  - q: "Chuyển dữ liệu mất bao lâu?"
    a: "Tùy số lượng file và mức độ lộn xộn. Phần tốn thời gian nhất thường là làm sạch và quyết định quy tắc gộp, không phải thao tác nhập."
  - q: "Ai nên chịu trách nhiệm kiểm tra dữ liệu sau khi nhập?"
    a: "Người dùng nghiệp vụ hiểu dữ liệu (trưởng phòng kinh doanh, kế toán), không chỉ đội kỹ thuật. Họ là người nhận ra số liệu sai."
  - q: "Dữ liệu khách hàng cũ có cần xin lại sự đồng ý khi chuyển sang CRM?"
    a: "Cần xem xét mục đích sử dụng và căn cứ xử lý theo quy định bảo vệ dữ liệu cá nhân. Nếu mục đích mới khác mục đích ban đầu (ví dụ dùng để gửi tin quảng cáo), nên tham khảo tư vấn pháp lý."
---

Hầu hết doanh nghiệp bắt đầu CRM với một kho dữ liệu lộn xộn: vài chục file Excel của từng nhân viên, mỗi file một kiểu cột, danh bạ Zalo, sổ tay, dữ liệu xuất từ phần mềm bán hàng cũ. Cùng một khách xuất hiện năm lần với năm cách viết số điện thoại. Nhập thẳng mớ dữ liệu này vào CRM, hệ thống sẽ đầy trùng lặp ngay ngày đầu, nhân viên mất niềm tin và quay lại Excel.

Bài này hướng dẫn quy trình **chuyển dữ liệu từ Excel sang CRM** theo từng bước: kiểm kê, làm sạch, chuẩn hóa, gộp trùng, ánh xạ trường, nhập thử, đối chiếu, và các lưu ý về bảo mật, pháp lý.

## Vì sao chuyển dữ liệu quyết định thành bại của CRM

- **Ấn tượng đầu tiên:** nhân viên mở CRM thấy khách của mình bị trùng, thiếu, sai tên là lý do lớn nhất khiến họ không dùng.
- **Báo cáo:** dữ liệu trùng làm sai số lượng khách, tỉ lệ chuyển đổi, doanh thu theo khách.
- **Tự động hóa:** khách trùng nhận tin nhắn hai lần, lead mới bị giao sai người.
- **Chi phí sửa sau:** làm sạch trước khi nhập rẻ hơn nhiều so với dọn dẹp trong hệ thống đã vận hành.

## Bước 1: Kiểm kê nguồn dữ liệu

Liệt kê mọi nơi đang có dữ liệu khách hàng:

| Nguồn | Người giữ | Số dòng ước tính | Cập nhật lần cuối | Ghi chú |
|---|---|---|---|---|
| File khách hàng chung | Phòng kinh doanh | | | Nhiều người sửa |
| File riêng từng sale | Từng nhân viên | | | Cột không thống nhất |
| Phần mềm bán hàng | Kế toán | | | Có lịch sử đơn |
| Danh sách khách sự kiện | Marketing | | | Chỉ có tên, SĐT |
| Phần mềm kế toán | Kế toán | | | Có công nợ |

Thu thập bản sao của tất cả về một nơi. **Làm việc trên bản sao**, giữ nguyên bản gốc.

## Bước 2: Quyết định nhập gì, bỏ gì

Không phải mọi dữ liệu đều đáng nhập:

- **Nhập:** khách đang giao dịch, khách có tương tác trong khoảng thời gian thỏa thuận (ví dụ 24 tháng), khách có công nợ, cơ hội đang mở.
- **Cân nhắc:** khách cũ lâu không tương tác, có thể nhập với nhãn "Khách cũ" để chăm sóc lại.
- **Không nhập:** dòng không có thông tin liên lạc, dữ liệu thử nghiệm, danh sách mua bán không rõ nguồn gốc.

Quyết định này cần trưởng phòng kinh doanh và ban giám đốc đồng ý.

## Bước 3: Gộp về một bảng thống nhất

Tạo một bảng tổng với bộ cột chuẩn, rồi đưa từng nguồn vào theo bộ cột đó. Thêm cột **"Nguồn file"** để truy vết dòng đến từ đâu.

Bộ cột tối thiểu thường gồm: tên khách (cá nhân hoặc công ty), người liên hệ, số điện thoại, email, địa chỉ, tỉnh thành, nhóm khách, người phụ trách, nguồn khách, ngày tạo, ghi chú.

## Bước 4: Làm sạch và chuẩn hóa

### Số điện thoại (quan trọng nhất)

Số điện thoại thường là khóa chính để nhận diện khách ở Việt Nam. Các dạng gặp:

```text
0909 123 456 · 0909.123.456 · +84909123456 · 84909123456 · 909123456 · 0909123456 (anh Hùng)
```

Quy tắc chuẩn hóa:

1. Bỏ khoảng trắng, dấu chấm, gạch, ngoặc, chữ.
2. Chuyển tiền tố `+84`, `84` thành `0`.
3. Thêm `0` nếu thiếu (số 9 chữ số bắt đầu bằng 3, 5, 7, 8, 9).
4. Kiểm tra độ dài 10 số với di động.
5. Với các đầu số cũ 11 số đã chuyển đổi, quy đổi sang đầu số mới.
6. Ô chứa nhiều số: tách thành số chính và số phụ.
7. Số không hợp lệ: đánh dấu để kiểm tra thủ công, không xóa.

### Tên

- Bỏ khoảng trắng thừa, chuẩn hóa viết hoa chữ cái đầu.
- Tách danh xưng ("anh", "chị", "Mr") sang cột riêng nếu cần.
- Thống nhất cách viết tên công ty: "Công ty TNHH ABC", "Cty ABC", "ABC Co., Ltd" cần được nhận ra là cùng một đơn vị.

### Email

- Chuyển chữ thường, bỏ khoảng trắng.
- Kiểm tra định dạng hợp lệ.

### Địa chỉ, tỉnh thành

- Thống nhất danh sách tỉnh thành theo đơn vị hành chính hiện hành (lưu ý các thay đổi sáp nhập đơn vị hành chính gần đây).
- Tách tỉnh thành ra cột riêng để lọc và báo cáo.

### Ngày tháng

- Thống nhất định dạng. Excel hay lẫn giữa ngày/tháng và tháng/ngày, kiểm tra các ngày có giá trị ngày nhỏ hơn 13.

### Giá trị danh mục

Các cột như "Nhóm khách", "Nguồn" thường có nhiều cách viết: "FB", "Facebook", "facebook ads", "Face". Lập bảng quy đổi về danh sách giá trị chuẩn mà CRM sẽ dùng.

## Bước 5: Tìm và gộp trùng

### Xác định trùng

- **Trùng chắc chắn:** cùng số điện thoại đã chuẩn hóa.
- **Trùng có khả năng:** cùng email, hoặc cùng tên công ty đã chuẩn hóa, hoặc tên gần giống và cùng tỉnh.
- **Không trùng:** cùng tên người nhưng khác số điện thoại và email (rất phổ biến với tên Việt).

### Quy tắc gộp

Khi gộp nhiều dòng thành một khách, cần quyết định giữ giá trị nào cho từng trường:

| Trường | Quy tắc gợi ý |
|---|---|
| Tên | Bản đầy đủ nhất |
| Email | Bản mới nhất, giữ email khác ở trường phụ |
| Người phụ trách | Người có tương tác gần nhất, hoặc theo quy định sở hữu khách |
| Ghi chú | Gộp tất cả, ghi nguồn |
| Ngày tạo | Ngày sớm nhất |

**Người phụ trách** là trường nhạy cảm nhất: hai sale cùng có khách trong file riêng. Quy tắc cần ban giám đốc quyết định trước, tránh tranh chấp sau khi nhập.

Trùng có khả năng nên xuất danh sách để người hiểu dữ liệu xác nhận, không gộp tự động.

## Bước 6: Ánh xạ trường sang CRM

| Cột trong bảng sạch | Trường trong CRM | Ghi chú |
|---|---|---|
| Tên công ty | Tổ chức → Tên | |
| Người liên hệ | Liên hệ → Họ tên | Một tổ chức có thể nhiều liên hệ |
| SĐT chính | Liên hệ → Điện thoại | Đã chuẩn hóa |
| Nhóm khách | Khách hàng → Phân loại | Theo danh mục CRM |
| Người phụ trách | Khách hàng → Chủ sở hữu | Ánh xạ tên sang tài khoản người dùng |
| Ghi chú cũ | Hoạt động → Ghi chú nhập từ Excel | Đánh dấu nguồn |

Lưu ý quan hệ dữ liệu: với khách doanh nghiệp, cần tách **tổ chức** và **người liên hệ**. Lịch sử đơn hàng cần gắn đúng khách sau khi gộp.

## Bước 7: Nhập thử

- Nhập một mẫu nhỏ (khoảng 100–200 dòng đa dạng) vào môi trường thử.
- Kiểm tra: tiếng Việt có dấu hiển thị đúng (mã hóa UTF-8), số điện thoại không mất số 0 đầu, ngày tháng đúng, quan hệ tổ chức – liên hệ đúng, người phụ trách đúng.
- Cho 2–3 nhân viên kinh doanh xem khách của chính họ, xác nhận đúng.
- Sửa quy tắc, chạy lại.

Lỗi hay gặp: Excel tự chuyển số điện thoại thành số và bỏ số 0 đầu. Luôn định dạng cột là văn bản, hoặc xuất CSV UTF-8 và kiểm tra lại.

## Bước 8: Nhập chính thức và đối chiếu

- Chọn thời điểm "đóng băng": từ ngày này, dữ liệu mới nhập vào CRM, không nhập vào Excel nữa.
- Nhập toàn bộ.
- **Đối chiếu số lượng:** số khách trong CRM khớp với số dòng sau gộp trùng.
- **Đối chiếu số liệu quan trọng:** tổng công nợ, số khách theo người phụ trách, theo nhóm.
- **Kiểm tra ngẫu nhiên:** chọn ngẫu nhiên vài chục khách, so sánh với dữ liệu gốc.
- **Lưu file nhập và nhật ký** để truy vết khi có thắc mắc.

## Bước 9: Sau khi nhập

- **Khóa quyền sửa file Excel cũ** hoặc chuyển sang chế độ chỉ đọc, để mọi người không tiếp tục dùng song song.
- **Bật chống trùng trong CRM** cho dữ liệu mới: cảnh báo khi tạo khách có số điện thoại đã tồn tại.
- **Giao nhiệm vụ cập nhật** dữ liệu thiếu (email, nhóm khách) cho người phụ trách trong vài tuần đầu.
- **Theo dõi chất lượng dữ liệu** bằng báo cáo: số khách thiếu số điện thoại, thiếu người phụ trách, trùng tiềm năng.

## Bảo mật và pháp lý

Dữ liệu khách hàng là dữ liệu cá nhân. Trong quá trình chuyển:

- **Giới hạn người được truy cập** file tổng hợp, không gửi qua Zalo, email cá nhân.
- **Xóa các bản sao trung gian** sau khi hoàn tất, theo quy trình được ghi lại.
- **Xem xét căn cứ xử lý dữ liệu:** Luật Bảo vệ dữ liệu cá nhân có hiệu lực từ 01/01/2026. Nếu dùng dữ liệu cho mục đích mới (ví dụ tiếp thị), nên tham khảo tư vấn pháp lý.
- **Hợp đồng với đơn vị hỗ trợ** chuyển dữ liệu cần điều khoản bảo mật.

Xem thêm [bảo mật dữ liệu khách hàng trong CRM](/bai-viet/bao-mat-du-lieu-khach-hang-trong-crm/).

## Công cụ hỗ trợ

- **Excel, Google Sheets:** đủ cho vài nghìn dòng với hàm làm sạch, Power Query.
- **Script (Python):** khi có hàng chục nghìn dòng, nhiều nguồn, cần lặp lại nhiều lần với quy tắc phức tạp.
- **Công cụ nhập của CRM:** thường có ánh xạ cột và phát hiện trùng cơ bản.

Lợi thế của script là chạy lại được: khi phát hiện lỗi quy tắc, sửa và chạy lại toàn bộ thay vì sửa tay.

## Chuyển lịch sử giao dịch và cơ hội đang mở

Ngoài danh sách khách, thường cần chuyển thêm:

### Cơ hội bán hàng đang mở

- Liệt kê các thương vụ đang theo đuổi, giai đoạn hiện tại, giá trị dự kiến, ngày dự kiến chốt.
- Ánh xạ tên giai đoạn cũ ("đang tư vấn", "chờ phản hồi") sang các giai đoạn pipeline mới.
- Cho từng sale xác nhận lại cơ hội của mình ngay sau khi nhập. Đây cũng là dịp loại bỏ cơ hội "chết" đã lâu.

### Lịch sử đơn hàng

- Lấy từ phần mềm bán hàng hoặc kế toán, vì dữ liệu ở đó thường chính xác hơn file của sale.
- Gắn đơn vào khách sau khi đã gộp trùng, bằng mã khách hoặc số điện thoại đã chuẩn hóa.
- Có thể chỉ nhập tóm tắt (tổng giá trị mua, lần mua gần nhất, sản phẩm chính) nếu lịch sử quá lớn.

### Ghi chú và lịch sử chăm sóc

Ghi chú tự do trong Excel khó tách thành từng hoạt động. Cách thực tế: nhập toàn bộ ghi chú cũ thành một hoạt động duy nhất "Ghi chú nhập từ dữ liệu cũ" kèm ngày nhập, để sale vẫn đọc được bối cảnh.

## Kế hoạch thời gian mẫu

| Tuần | Việc |
|---|---|
| 1 | Kiểm kê nguồn, quyết định phạm vi, thống nhất quy tắc người phụ trách |
| 2 | Gộp về bảng chuẩn, làm sạch, chuẩn hóa |
| 3 | Gộp trùng, xác nhận trùng có khả năng, ánh xạ trường |
| 4 | Nhập thử, sửa, nhập chính thức, đối chiếu |

Với dữ liệu nhỏ và gọn, có thể rút ngắn còn vài ngày.

## Lỗi thường gặp

1. Nhập thẳng file Excel mà không làm sạch.
2. Mất số 0 đầu số điện thoại.
3. Lỗi phông chữ tiếng Việt khi xuất CSV sai mã hóa.
4. Gộp tự động các trùng "có khả năng" và gộp nhầm khách.
5. Không chốt quy tắc người phụ trách, gây tranh chấp.
6. Tiếp tục dùng Excel song song sau khi đã chuyển.
7. Không đối chiếu số liệu với kế toán.

## Làm cùng Tấn Phát Digital

Chuyển dữ liệu là vòng 6 trong [quy trình xây dựng CRM](/bai-viet/quy-trinh-xay-dung-crm-doanh-nghiep/) của chúng tôi. [Tấn Phát Digital](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) viết script làm sạch, chuẩn hóa và gộp trùng theo quy tắc doanh nghiệp duyệt, nhập thử, đối chiếu cùng người dùng nghiệp vụ trước khi nhập chính thức. Nếu dữ liệu đang nằm rải rác trong Excel và bạn chưa sẵn sàng làm CRM, có thể bắt đầu bằng việc chuẩn hóa dữ liệu và dựng báo cáo, xem [từ báo cáo Excel đến dashboard tự động](/bai-viet/tu-bao-cao-excel-den-dashboard-tu-dong/). Tổng quan tại [dịch vụ thiết kế CRM doanh nghiệp](/bai-viet/dich-vu-thiet-ke-crm-doanh-nghiep/).

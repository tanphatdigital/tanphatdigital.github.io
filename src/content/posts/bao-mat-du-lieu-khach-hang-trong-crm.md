---
title: "Bảo mật dữ liệu khách hàng trong CRM: phân quyền, nhật ký, mã hóa và tuân thủ Luật BVDLCN"
description: "Các lớp bảo mật cần có trong CRM: phân quyền theo vai trò và phạm vi, xác thực hai lớp, nhật ký, hạn chế xuất dữ liệu, mã hóa, sao lưu, nhân viên nghỉ việc và yêu cầu của Luật BVDLCN."
pubDate: 2026-12-17
category: crm-dashboard
tags: ["Bảo mật CRM", "Dữ liệu cá nhân", "Luật BVDLCN"]
mainKeyword: "bảo mật dữ liệu khách hàng"
secondaryKeywords: ["bảo mật CRM", "phân quyền CRM", "Luật Bảo vệ dữ liệu cá nhân", "chống lộ dữ liệu khách hàng", "nhật ký truy cập", "mã hóa dữ liệu", "nhân viên nghỉ việc mang data"]
service: crm
cover: { id: 1102797, slug: "programming-codes-screengrab-1102797", alt: "Mã nguồn bảo mật hệ thống" }
faq:
  - q: "Luật Bảo vệ dữ liệu cá nhân có hiệu lực từ khi nào?"
    a: "Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 có hiệu lực từ ngày 01/01/2026, kèm các nghị định hướng dẫn. Doanh nghiệp nên tham khảo tư vấn pháp lý cho trường hợp cụ thể."
  - q: "Làm sao ngăn nhân viên nghỉ việc mang dữ liệu khách hàng đi?"
    a: "Không có biện pháp tuyệt đối, nhưng có thể giảm rủi ro đáng kể: phân quyền chỉ xem khách mình phụ trách, hạn chế và ghi nhật ký xuất dữ liệu, che một phần số điện thoại, thu hồi quyền ngay khi nghỉ, kèm điều khoản bảo mật trong hợp đồng lao động."
  - q: "CRM chạy trên máy chủ của doanh nghiệp có an toàn hơn đám mây không?"
    a: "Không tự động an toàn hơn. An toàn phụ thuộc vào cách cấu hình, cập nhật, sao lưu và giám sát. Máy chủ riêng cho quyền kiểm soát cao hơn nhưng đòi hỏi năng lực vận hành."
  - q: "Có cần xác thực hai lớp cho CRM không?"
    a: "Nên có, ít nhất với tài khoản quản trị và tài khoản có quyền xuất dữ liệu. Mật khẩu bị lộ là nguyên nhân phổ biến của sự cố truy cập trái phép."
---

CRM chứa tài sản quý nhất của doanh nghiệp: danh sách khách hàng, lịch sử giao dịch, giá bán, ghi chú về nhu cầu. Đó cũng là thứ đối thủ muốn có nhất và là dữ liệu cá nhân được pháp luật bảo vệ. Sự cố thường không đến từ tin tặc tinh vi, mà từ những điều đơn giản: nhân viên nghỉ việc xuất file danh sách khách, mật khẩu dùng chung, tài khoản cũ không khóa, bản sao lưu để công khai.

Bài này trình bày các lớp **bảo mật dữ liệu khách hàng** cần có trong CRM, từ phân quyền đến tuân thủ Luật Bảo vệ dữ liệu cá nhân.

## Các mối đe dọa thực tế

| Mối đe dọa | Ví dụ |
|---|---|
| Nội bộ | Nhân viên xuất danh sách khách trước khi nghỉ việc, chia sẻ cho đối thủ |
| Tài khoản bị chiếm | Mật khẩu yếu, dùng lại, bị lừa đảo lấy mật khẩu |
| Cấu hình sai | Bản sao lưu, file xuất để ở đường dẫn công khai; API không xác thực |
| Lỗ hổng phần mềm | Thư viện, plugin không cập nhật |
| Bên thứ ba | Đơn vị tích hợp, nhà cung cấp có quyền truy cập rộng |
| Mất dữ liệu | Không sao lưu, sao lưu không khôi phục được, mã độc tống tiền |

Thiết kế bảo mật cần bao quát cả rủi ro bên trong lẫn bên ngoài.

## Lớp 1: Phân quyền

### Theo vai trò

Mỗi vai trò có bộ quyền cụ thể trên từng loại dữ liệu và từng thao tác:

| Vai trò | Xem | Sửa | Xóa | Xuất | Cấu hình |
|---|---|---|---|---|---|
| Nhân viên kinh doanh | Khách mình phụ trách | Khách mình | Không | Không | Không |
| Trưởng nhóm | Khách của nhóm | Khách của nhóm | Không | Giới hạn | Không |
| Giám đốc kinh doanh | Toàn bộ | Toàn bộ | Có duyệt | Có, ghi nhật ký | Một phần |
| Kế toán | Thông tin thanh toán, công nợ | Thanh toán | Không | Báo cáo tài chính | Không |
| Quản trị hệ thống | Cấu hình | Cấu hình | Có | Có | Có |

### Theo phạm vi dữ liệu

Ngoài vai trò, giới hạn theo phạm vi: chi nhánh, khu vực, nhóm sản phẩm, khách hàng được giao. Nhân viên chi nhánh Hà Nội không cần thấy khách TP.HCM.

### Theo trường dữ liệu

Một số trường nhạy cảm cần quyền riêng:

- **Che một phần số điện thoại, email** (ví dụ `0909 *** 456`) với vai trò không cần liên hệ trực tiếp. Có nút "gọi" qua tổng đài thay vì hiện số.
- **Giá vốn, chiết khấu, biên lợi nhuận** chỉ quản lý xem được.
- **Giấy tờ tùy thân, thông tin tài chính** chỉ người xử lý hồ sơ xem được.

### Nguyên tắc quyền tối thiểu

Mỗi người chỉ có quyền cần thiết cho công việc. Quyền tạm thời (ví dụ hỗ trợ đồng nghiệp nghỉ phép) có thời hạn và tự thu hồi.

## Lớp 2: Xác thực

- **Mật khẩu đủ mạnh**, không bắt đổi quá thường xuyên gây ghi giấy, nhưng kiểm tra mật khẩu đã bị lộ.
- **Xác thực hai lớp** (ứng dụng xác thực, mã qua email) bắt buộc với quản trị và quyền xuất dữ liệu; khuyến khích cho mọi người dùng.
- **Đăng nhập một lần (SSO)** với tài khoản Google Workspace, Microsoft 365 của doanh nghiệp nếu có, để khóa một nơi là khóa mọi hệ thống.
- **Khóa tài khoản tạm thời** sau nhiều lần đăng nhập sai.
- **Hết phiên** sau thời gian không hoạt động.
- **Không dùng chung tài khoản.** Mỗi người một tài khoản để truy vết được.

## Lớp 3: Nhật ký (audit log)

Ghi lại ai làm gì, khi nào, trên dữ liệu nào:

- Đăng nhập, đăng nhập thất bại, từ thiết bị và địa chỉ nào.
- Xem hồ sơ khách hàng (với dữ liệu nhạy cảm).
- Tạo, sửa, xóa, chuyển giao khách.
- **Xuất dữ liệu:** ai, bao nhiêu dòng, bộ lọc gì.
- Thay đổi phân quyền, cấu hình.

Nhật ký phải **không sửa được** bởi người dùng thường và được lưu đủ lâu.

### Cảnh báo bất thường

- Một người xem số lượng hồ sơ bất thường trong thời gian ngắn.
- Xuất dữ liệu lớn, đặc biệt ngoài giờ làm việc.
- Đăng nhập từ địa điểm, thiết bị lạ.
- Nhiều lần đăng nhập thất bại.

Hành vi xem và xuất hàng loạt trong những tuần trước khi nghỉ việc là dấu hiệu cần chú ý.

## Lớp 4: Kiểm soát xuất dữ liệu

Xuất file Excel là con đường phổ biến nhất khiến danh sách khách hàng rời khỏi doanh nghiệp.

- **Tắt quyền xuất** với phần lớn vai trò. Báo cáo cần thiết xem trực tiếp trên hệ thống.
- **Giới hạn số dòng** mỗi lần xuất, yêu cầu duyệt khi vượt ngưỡng.
- **Loại bỏ trường nhạy cảm** khỏi file xuất khi không cần.
- **Gắn dấu** (tên người xuất, thời gian) vào file.
- **Ghi nhật ký** mọi lần xuất.
- Hạn chế **sao chép hàng loạt** và in ấn với dữ liệu nhạy cảm (biện pháp hỗ trợ, không tuyệt đối).

## Lớp 5: Mã hóa và hạ tầng

- **HTTPS** cho mọi kết nối.
- **Mã hóa dữ liệu khi lưu trữ** (ổ đĩa, cơ sở dữ liệu), mã hóa riêng trường đặc biệt nhạy cảm.
- **Cơ sở dữ liệu không mở ra Internet**, chỉ ứng dụng truy cập được.
- **Tường lửa, giới hạn truy cập quản trị** theo địa chỉ hoặc VPN.
- **Cập nhật** hệ điều hành, thư viện, framework thường xuyên.
- **Khóa API, mật khẩu hệ thống** lưu trong kho bí mật, không nằm trong mã nguồn.
- **Kiểm thử bảo mật** trước khi đưa vào sử dụng và định kỳ.

## Lớp 6: Sao lưu và khôi phục

- **Sao lưu tự động hằng ngày**, giữ nhiều phiên bản.
- **Lưu ở nơi tách biệt** với máy chủ chính, mã hóa bản sao lưu.
- **Ít nhất một bản không thể bị sửa, xóa** từ hệ thống chính, phòng mã độc tống tiền.
- **Diễn tập khôi phục** định kỳ. Bản sao lưu chưa từng khôi phục thử thì chưa chắc dùng được.
- **Thời gian khôi phục mục tiêu** được thống nhất: chấp nhận mất tối đa bao nhiêu giờ dữ liệu, mất bao lâu để hoạt động lại.

## Lớp 7: Quy trình nhân sự

### Khi nhân viên vào

- Cấp quyền theo vai trò, không cấp quyền quản trị "cho tiện".
- Ký cam kết bảo mật, đào tạo quy định sử dụng dữ liệu.

### Khi nhân viên nghỉ việc

- **Khóa tài khoản ngay** khi có quyết định, không đợi ngày cuối.
- **Chuyển giao khách hàng** cho người khác, lịch sử vẫn giữ trong hệ thống.
- **Thu hồi** quyền truy cập email, Zalo OA, tổng đài, thiết bị.
- **Rà soát nhật ký** xem và xuất dữ liệu trong thời gian gần.

Đây là lý do quan trọng để khách hàng được quản lý trong CRM thay vì trong điện thoại, Zalo cá nhân của nhân viên.

## Tuân thủ Luật Bảo vệ dữ liệu cá nhân

Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 có hiệu lực từ 01/01/2026, cùng các văn bản hướng dẫn. Những điểm doanh nghiệp vận hành CRM cần xem xét (không thay thế tư vấn pháp lý):

- **Căn cứ xử lý và sự đồng ý:** thu thập dữ liệu cho mục đích gì, có căn cứ phù hợp không. Form trên website nên nêu rõ mục đích và có cơ chế đồng ý phù hợp.
- **Thông báo cho chủ thể dữ liệu** về việc xử lý dữ liệu.
- **Quyền của chủ thể dữ liệu:** xem, sửa, xóa, rút lại sự đồng ý. CRM cần có cách tìm và xử lý yêu cầu của một khách hàng cụ thể.
- **Dữ liệu cá nhân nhạy cảm** (sức khỏe, tài chính...) cần biện pháp bảo vệ cao hơn.
- **Dữ liệu trẻ em** cần sự đồng ý của cha mẹ hoặc người giám hộ.
- **Thời hạn lưu trữ:** không giữ dữ liệu vô thời hạn khi không còn mục đích.
- **Thông báo vi phạm** khi xảy ra sự cố theo thời hạn quy định.
- **Chuyển dữ liệu ra nước ngoài** (ví dụ dùng CRM đặt máy chủ ở nước ngoài) có yêu cầu riêng.
- **Hợp đồng với bên xử lý dữ liệu** (đơn vị phát triển, nhà cung cấp hạ tầng) cần điều khoản bảo vệ dữ liệu.

Vi phạm có thể dẫn đến chế tài nghiêm khắc. Doanh nghiệp nên tham khảo luật sư để xây quy trình phù hợp với hoạt động cụ thể.

### Tính năng CRM hỗ trợ tuân thủ

- Lưu bằng chứng đồng ý (thời gian, nội dung, kênh).
- Đánh dấu khách từ chối nhận tin tiếp thị, tự động loại khỏi chiến dịch.
- Tìm toàn bộ dữ liệu của một người để trả lời yêu cầu.
- Xóa hoặc ẩn danh dữ liệu theo yêu cầu hoặc khi hết thời hạn lưu trữ.
- Nhật ký truy cập, xuất dữ liệu.

## Bảo mật khi tích hợp

Mỗi tích hợp (website, Zalo OA, tổng đài, kế toán, quảng cáo) là một cửa vào dữ liệu:

- Tài khoản tích hợp quyền tối thiểu.
- Xác thực webhook, mã hóa đường truyền.
- Chỉ gửi trường dữ liệu cần thiết sang bên thứ ba. Gửi dữ liệu khách hàng lên nền tảng quảng cáo cần cân nhắc căn cứ pháp lý và dùng dạng băm theo chuẩn nền tảng.

Xem [tích hợp CRM với website, Zalo OA, tổng đài](/bai-viet/tich-hop-crm-zalo-oa-website-tong-dai/).

## Khi xảy ra sự cố

Chuẩn bị sẵn kế hoạch ứng phó, đừng đợi đến khi có sự cố mới nghĩ:

1. **Phát hiện và xác nhận:** cảnh báo từ nhật ký, phản ánh của khách, thông tin từ bên ngoài.
2. **Ngăn chặn:** khóa tài khoản liên quan, thu hồi khóa API, chặn truy cập bất thường.
3. **Đánh giá phạm vi:** dữ liệu nào, của bao nhiêu người, bị lộ thế nào. Nhật ký là công cụ chính.
4. **Thông báo** cơ quan có thẩm quyền và người bị ảnh hưởng theo quy định và thời hạn của pháp luật.
5. **Khắc phục:** sửa lỗ hổng, đổi mật khẩu, khôi phục từ bản sao lưu nếu cần.
6. **Rút kinh nghiệm:** cập nhật quy trình, phân quyền, đào tạo.

Ghi tên người chịu trách nhiệm từng bước và số liên lạc khẩn cấp của đơn vị kỹ thuật.

## Đào tạo người dùng

Phần lớn sự cố bắt nguồn từ con người. Đào tạo ngắn, định kỳ về:

- Nhận biết email, tin nhắn lừa đảo lấy mật khẩu.
- Không chia sẻ tài khoản, không lưu mật khẩu trên giấy dán màn hình.
- Không gửi danh sách khách hàng qua Zalo, email cá nhân.
- Khóa màn hình khi rời máy, không đăng nhập CRM trên máy công cộng.
- Báo ngay khi nghi ngờ tài khoản bị xâm nhập.

## Checklist bảo mật CRM

- [ ] Phân quyền theo vai trò, phạm vi, trường nhạy cảm.
- [ ] Xác thực hai lớp cho quản trị và quyền xuất.
- [ ] Mỗi người một tài khoản, không dùng chung.
- [ ] Nhật ký đầy đủ, không sửa được, có cảnh báo bất thường.
- [ ] Xuất dữ liệu bị giới hạn và ghi nhật ký.
- [ ] HTTPS, mã hóa lưu trữ, cơ sở dữ liệu không mở ra Internet.
- [ ] Cập nhật bảo mật định kỳ.
- [ ] Sao lưu tự động, tách biệt, đã diễn tập khôi phục.
- [ ] Quy trình khóa tài khoản khi nghỉ việc.
- [ ] Cơ chế xử lý yêu cầu của chủ thể dữ liệu, lưu bằng chứng đồng ý.

## Làm cùng Tấn Phát Digital

CRM may đo của [Tấn Phát Digital](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) được thiết kế phân quyền theo vai trò, phạm vi và trường dữ liệu, có nhật ký và kiểm soát xuất dữ liệu ngay từ phiên bản đầu, triển khai trên hạ tầng doanh nghiệp chọn. Xem [các module cần có trong CRM](/bai-viet/cac-module-can-co-trong-crm/) và [quy trình xây dựng CRM](/bai-viet/quy-trinh-xay-dung-crm-doanh-nghiep/). Tổng quan tại [dịch vụ thiết kế CRM doanh nghiệp](/bai-viet/dich-vu-thiet-ke-crm-doanh-nghiep/).

---
title: "Bảo mật dữ liệu khách hàng trong CRM: phân quyền, nhật ký và tuân thủ pháp luật"
description: "Các lớp bảo mật cần có khi thiết kế CRM: phân quyền theo vai trò và dữ liệu, nhật ký, mã hóa, sao lưu, chống xuất dữ liệu trái phép, và khung pháp lý bảo vệ dữ liệu cá nhân."
pubDate: 2026-12-22
category: crm-dashboard
tags: ["Bảo mật CRM", "Dữ liệu cá nhân", "Thiết kế CRM"]
service: crm
cover: { id: 1102797, slug: "programming-codes-screengrab-1102797", alt: "Mã nguồn bảo mật hệ thống" }
faq:
  - q: "Doanh nghiệp nhỏ có phải tuân thủ luật bảo vệ dữ liệu cá nhân không?"
    a: "Doanh nghiệp xử lý dữ liệu cá nhân của khách hàng tại Việt Nam thuộc phạm vi điều chỉnh của pháp luật về bảo vệ dữ liệu cá nhân. Mức độ nghĩa vụ cụ thể nên được tư vấn bởi luật sư hoặc chuyên gia pháp chế."
  - q: "Làm sao ngăn nhân viên nghỉ việc mang theo danh sách khách hàng?"
    a: "Giới hạn quyền xuất dữ liệu, chỉ cho xem khách mình phụ trách, ghi nhật ký mọi lần xuất, cảnh báo khi xem số lượng lớn bất thường, và khóa tài khoản ngay khi nghỉ việc."
---

CRM là nơi tập trung dữ liệu giá trị nhất của doanh nghiệp: danh sách khách hàng, số điện thoại, lịch sử giao dịch, giá bán. Tập trung dữ liệu giúp vận hành hiệu quả, nhưng cũng có nghĩa là một tài khoản bị lộ có thể làm mất toàn bộ. Bảo mật vì vậy phải được thiết kế từ đầu, không phải thêm vào sau.

## Lưu ý pháp lý

Bài viết này không phải tư vấn pháp lý. Doanh nghiệp nên tham khảo luật sư về nghĩa vụ cụ thể.

Ở Việt Nam, khung pháp lý về dữ liệu cá nhân đã được nâng lên thành luật: **Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15** có hiệu lực từ ngày 01/01/2026. **Nghị định 356/2025/NĐ-CP** hướng dẫn thi hành Luật, thay thế Nghị định 13/2023/NĐ-CP. Từ ngày 19/8/2026, **Nghị định 330/2026/NĐ-CP** quy định xử phạt vi phạm hành chính trong lĩnh vực an ninh mạng và bảo vệ dữ liệu cá nhân.

Với hệ thống CRM, những điểm doanh nghiệp thường cần xem xét cùng chuyên gia pháp lý gồm: căn cứ thu thập và sự đồng ý của khách hàng, mục đích sử dụng, quyền của chủ thể dữ liệu (biết, đồng ý, rút lại đồng ý, yêu cầu xóa...), dữ liệu cá nhân nhạy cảm, và chuyển dữ liệu ra nước ngoài.

Thiết kế hệ thống tốt giúp việc tuân thủ dễ hơn nhiều: biết dữ liệu nằm ở đâu, ai truy cập, xóa được khi có yêu cầu.

## Lớp 1: Xác thực

- Mật khẩu mạnh, không dùng chung tài khoản.
- **Xác thực hai lớp** bắt buộc với quản trị viên và người có quyền xuất dữ liệu.
- Đăng nhập một lần (SSO) với tài khoản Google Workspace hoặc Microsoft 365 nếu doanh nghiệp đang dùng.
- Tự đăng xuất sau thời gian không hoạt động.
- Giới hạn đăng nhập trang quản trị theo IP văn phòng hoặc VPN nếu có thể.

## Lớp 2: Phân quyền

Phân quyền có hai chiều:

| Chiều | Ví dụ |
|---|---|
| Theo chức năng | Nhân viên tạo, sửa khách hàng; chỉ quản lý được xóa, xuất dữ liệu |
| Theo dữ liệu | Nhân viên chỉ xem khách mình phụ trách; trưởng nhóm xem cả nhóm; giám đốc xem toàn bộ |

Nguyên tắc **quyền tối thiểu**: mỗi người chỉ có đúng quyền cần cho công việc. Quyền phải được kiểm tra ở phía server, không chỉ ẩn nút trên giao diện.

## Lớp 3: Kiểm soát xuất dữ liệu

Rò rỉ dữ liệu khách hàng thường không đến từ hacker mà từ bên trong:

- Chỉ một số vai trò được xuất Excel.
- Giới hạn số dòng mỗi lần xuất.
- Ghi nhật ký mọi lần xuất: ai, lúc nào, bao nhiêu dòng.
- Cảnh báo khi một tài khoản xem quá nhiều hồ sơ trong thời gian ngắn.
- Che một phần số điện thoại với các vai trò không cần thấy đầy đủ.

## Lớp 4: Nhật ký thao tác

Ghi lại mọi thao tác quan trọng: tạo, sửa, xóa, xuất, đổi quyền, đăng nhập. Nhật ký không cho phép sửa xóa, lưu đủ lâu để phục vụ kiểm tra.

## Lớp 5: Hạ tầng

- HTTPS toàn bộ.
- Cơ sở dữ liệu không mở ra internet, chỉ nhận kết nối từ máy chủ ứng dụng.
- Mã hóa các trường đặc biệt nhạy cảm nếu có.
- Cập nhật bảo mật hệ điều hành, thư viện định kỳ.
- **Sao lưu tự động lưu ngoài server**, thử khôi phục định kỳ.

Xem thêm [chọn hạ tầng cho website và hệ thống](/bai-viet/chon-hosting-vps-cho-website-doanh-nghiep/).

## Lớp 6: Quy trình con người

- Khóa tài khoản ngay ngày nhân viên nghỉ việc.
- Bàn giao khách hàng có ghi nhận trong hệ thống.
- Rà soát danh sách tài khoản và quyền mỗi quý.
- Đào tạo nhận diện email lừa đảo đánh cắp mật khẩu.

## Hỗ trợ quyền của chủ thể dữ liệu

Hệ thống nên có sẵn chức năng để đáp ứng yêu cầu của khách hàng: xuất dữ liệu của một khách, ghi nhận rút lại đồng ý nhận tin, xóa hoặc ẩn danh hồ sơ khi có yêu cầu hợp lệ. Làm thủ công những việc này trên dữ liệu rải rác gần như không thể.

## Checklist nhanh

- [ ] Xác thực hai lớp cho quản trị viên
- [ ] Phân quyền theo chức năng và theo dữ liệu, kiểm tra phía server
- [ ] Giới hạn và ghi nhật ký xuất dữ liệu
- [ ] Nhật ký thao tác không sửa được
- [ ] Cơ sở dữ liệu không mở ra internet
- [ ] Sao lưu ngoài server, đã thử khôi phục
- [ ] Quy trình khóa tài khoản khi nghỉ việc
- [ ] Chức năng đáp ứng yêu cầu của chủ thể dữ liệu

Các CRM do [Tấn Phát Digital thiết kế](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) có phân quyền theo phòng ban, nhật ký thao tác và sao lưu tự động ngay từ phiên bản đầu. Xem thêm [các module cần có trong CRM](/bai-viet/cac-module-can-co-trong-crm/).

---
title: "Chuyển dữ liệu khách hàng từ Excel sang CRM: làm sạch, chuẩn hóa và đối soát"
description: "Quy trình 7 bước chuyển dữ liệu khách hàng từ Excel, Google Sheets hoặc phần mềm cũ sang CRM mới: kiểm kê, làm sạch, chuẩn hóa, gộp trùng, ánh xạ, chạy thử và đối soát."
pubDate: 2026-12-17
category: crm-dashboard
tags: ["Chuyển dữ liệu", "Thiết kế CRM", "Làm sạch dữ liệu"]
service: crm
cover: { id: 577210, slug: "close-up-photo-of-gray-laptop-577210", alt: "Laptop xử lý dữ liệu" }
faq:
  - q: "Có nên chuyển toàn bộ dữ liệu cũ không?"
    a: "Không nhất thiết. Chuyển khách hàng đang hoạt động và có giá trị. Dữ liệu quá cũ, thiếu thông tin liên hệ có thể lưu trữ riêng thay vì làm rối CRM mới."
  - q: "Chuyển dữ liệu mất bao lâu?"
    a: "Vài ngày với vài nghìn dòng dữ liệu tương đối sạch. Vài tuần nếu dữ liệu nằm rải rác nhiều file, nhiều định dạng, trùng lặp nhiều."
---

Một CRM mới với dữ liệu rỗng sẽ không ai dùng. Một CRM mới với dữ liệu cũ đầy trùng lặp, sai định dạng cũng sẽ không ai tin. Chuyển dữ liệu là bước thường bị đánh giá thấp nhất trong dự án CRM, nhưng quyết định người dùng có tin hệ thống mới ngay từ ngày đầu hay không.

## Bước 1: Kiểm kê nguồn dữ liệu

Liệt kê mọi nơi đang có dữ liệu khách hàng:

- File Excel của từng nhân viên kinh doanh.
- Google Sheets dùng chung.
- Phần mềm cũ (CRM cũ, phần mềm bán hàng, kế toán).
- Danh bạ điện thoại, nhóm Zalo (thường không chuyển được tự động, cần nhập tay có chọn lọc).

Với mỗi nguồn, ghi lại: ai quản lý, số dòng, các cột, mức độ cập nhật.

## Bước 2: Quyết định chuyển gì

| Loại dữ liệu | Khuyến nghị |
|---|---|
| Khách hàng đã mua, đang chăm sóc | Chuyển đầy đủ |
| Lead trong 12–24 tháng gần nhất | Chuyển |
| Lead cũ, không có tương tác nhiều năm | Lưu trữ riêng hoặc chuyển với nhãn "cũ" |
| Lịch sử giao dịch | Chuyển phần tóm tắt hoặc đính kèm |
| Ghi chú tự do | Chuyển vào trường ghi chú, không cố tách |

## Bước 3: Làm sạch

Những lỗi phổ biến nhất trong file Excel khách hàng:

- Số điện thoại nhiều định dạng: `0909 123 456`, `+84909123456`, `909123456`, có khi hai số trong một ô.
- Tên viết hoa thường lộn xộn, có kèm chức danh trong cùng ô.
- Địa chỉ một ô dài, không tách tỉnh/thành.
- Ngày tháng lẫn định dạng `dd/mm` và `mm/dd`.
- Ô gộp (merge) làm lệch dòng.

Làm sạch bằng công thức Excel hoặc script, giữ lại file gốc để đối chiếu.

## Bước 4: Chuẩn hóa

- **Số điện thoại** về một định dạng thống nhất. Đây là khóa chính để chống trùng.
- **Email** về chữ thường, bỏ khoảng trắng.
- **Tỉnh/thành** theo một danh mục chuẩn. Lưu ý đơn vị hành chính sau sáp nhập có thể khác dữ liệu cũ, cần bảng quy đổi.
- **Nguồn khách, trạng thái, ngành nghề** về các giá trị cố định trong danh mục CRM.

## Bước 5: Gộp trùng

Cùng một khách có thể nằm trong file của 3 nhân viên. Quy tắc gộp cần thống nhất trước:

- Trùng theo số điện thoại chuẩn hóa hoặc email → coi là một người.
- Khi thông tin khác nhau: lấy bản cập nhật gần nhất, hoặc giữ cả hai trong ghi chú.
- **Người phụ trách:** quy định rõ ai giữ khách khi trùng, tránh tranh chấp nội bộ sau khi lên CRM.

## Bước 6: Ánh xạ và chạy thử

- Lập bảng ánh xạ: cột Excel → trường CRM.
- Nhập thử một phần nhỏ trên môi trường thử, kiểm tra hiển thị, chống trùng, phân quyền.
- Sửa quy tắc, nhập lại. Lặp đến khi không còn lỗi.

## Bước 7: Nhập chính thức và đối soát

- Chốt thời điểm: sau thời điểm này, dữ liệu mới chỉ nhập vào CRM.
- Nhập toàn bộ, chạy báo cáo đối soát: tổng số khách, số theo nhân viên, theo trạng thái, so với file gốc.
- Mỗi nhân viên kiểm tra danh sách khách của mình trong 1–2 ngày đầu và báo sai sót.

## Công cụ hỗ trợ

- Excel/Google Sheets với hàm làm sạch văn bản cho dữ liệu nhỏ.
- Script Python hoặc công cụ làm sạch dữ liệu cho dữ liệu lớn, nhiều nguồn.
- Chức năng nhập Excel có kiểm tra lỗi được xây sẵn trong CRM.

Tấn Phát Digital cũng có dịch vụ tối ưu và chuẩn hóa dữ liệu Excel, thường làm song song với dự án CRM. Nếu doanh nghiệp chưa cần CRM nhưng đã muốn bỏ việc tổng hợp báo cáo thủ công, xem [từ báo cáo Excel đến dashboard tự động](/bai-viet/tu-bao-cao-excel-den-dashboard-tu-dong/).

Chuyển dữ liệu là giai đoạn 5 trong [quy trình xây dựng CRM](/bai-viet/quy-trinh-xay-dung-crm-doanh-nghiep/) và nằm trong phạm vi [dịch vụ thiết kế CRM & dashboard](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) của Tấn Phát Digital.

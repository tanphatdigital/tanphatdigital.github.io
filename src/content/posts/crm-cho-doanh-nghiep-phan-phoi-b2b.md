---
title: "CRM cho doanh nghiệp phân phối B2B: quản lý đại lý, đơn hàng, công nợ và đội sale thị trường"
description: "Thiết kế CRM cho doanh nghiệp phân phối, bán sỉ: quản lý đại lý theo tuyến, bảng giá theo cấp, đặt hàng, hạn mức công nợ, chương trình khuyến mãi, viếng thăm thị trường và báo cáo sell-in."
pubDate: 2027-01-05
category: crm-dashboard
tags: ["CRM phân phối", "B2B", "Quản lý đại lý"]
mainKeyword: "CRM cho doanh nghiệp phân phối"
secondaryKeywords: ["phần mềm quản lý đại lý", "CRM B2B", "quản lý nhà phân phối", "quản lý công nợ đại lý", "phần mềm quản lý sale thị trường", "DMS"]
service: crm
cover: { id: 4483608, slug: "shelves-on-a-warehouse-4483608", alt: "Kệ hàng trong kho phân phối" }
faq:
  - q: "CRM phân phối khác CRM bán lẻ thế nào?"
    a: "Khách hàng là doanh nghiệp, đại lý mua lặp lại theo chu kỳ với bảng giá theo cấp, chiết khấu, hạn mức công nợ, chương trình khuyến mãi theo sản lượng. Đội sale đi tuyến, viếng thăm định kỳ. CRM phân phối cần những nghiệp vụ này thay vì chỉ quản lý lead và cơ hội."
  - q: "Đại lý có tự đặt hàng trên hệ thống được không?"
    a: "Được, qua cổng đại lý hoặc ứng dụng: xem bảng giá của mình, tồn kho khả dụng, đặt hàng, theo dõi đơn, công nợ, chương trình khuyến mãi. Giảm cuộc gọi, tin nhắn đặt hàng và sai sót nhập liệu."
  - q: "Có cần định vị GPS khi sale viếng thăm đại lý không?"
    a: "Nhiều doanh nghiệp dùng check-in vị trí để xác nhận viếng thăm. Nếu dùng, cần thông báo rõ cho nhân viên về mục đích, phạm vi thu thập và chỉ thu khi check-in, không theo dõi liên tục."
  - q: "CRM phân phối có cần kết nối phần mềm kế toán không?"
    a: "Nên có. Công nợ, hóa đơn, thanh toán thường nằm ở kế toán; đồng bộ giúp sale thấy công nợ khi nhận đơn và hệ thống chặn đơn khi đại lý vượt hạn mức."
---

Doanh nghiệp phân phối, bán sỉ có mô hình kinh doanh rất khác bán lẻ hay dịch vụ: khách hàng là hàng trăm, hàng nghìn đại lý, cửa hàng, công ty mua đi mua lại; mỗi nhóm khách một bảng giá, một mức chiết khấu; đội sale thị trường đi tuyến viếng thăm; chương trình khuyến mãi theo sản lượng thay đổi theo tháng; công nợ là rủi ro lớn nhất. Quản lý bằng Excel, Zalo và phần mềm kế toán rời rạc dẫn đến đơn sai giá, giao hàng cho đại lý đang nợ quá hạn, không biết đại lý nào đang giảm mua.

Bài này mô tả cách thiết kế **CRM cho doanh nghiệp phân phối** B2B: module cần có, quy tắc nghiệp vụ, cổng đại lý, ứng dụng sale thị trường và báo cáo.

## Những vấn đề đặc thù

| Vấn đề | Hậu quả |
|---|---|
| Bảng giá, chiết khấu theo cấp đại lý quản lý thủ công | Báo giá sai, tranh cãi khi đối soát |
| Đơn hàng qua Zalo, điện thoại, ghi chép tay | Nhầm mã hàng, số lượng, sót đơn |
| Không thấy công nợ khi nhận đơn | Tiếp tục giao cho đại lý nợ quá hạn |
| Khuyến mãi theo sản lượng tính tay cuối kỳ | Chậm trả thưởng, sai sót, mất lòng đại lý |
| Không theo dõi viếng thăm của sale | Đại lý bị bỏ quên, sale báo cáo không kiểm chứng |
| Không phát hiện đại lý giảm mua | Mất khách vào đối thủ mà không biết |

## Module 1: Khách hàng – đại lý

- **Hồ sơ đại lý:** thông tin pháp lý, địa chỉ giao hàng (nhiều điểm), người liên hệ, cấp đại lý, khu vực, tuyến, nhân viên phụ trách.
- **Phân cấp:** nhà phân phối cấp 1, đại lý cấp 2, cửa hàng, khách dự án.
- **Tuyến bán hàng:** đại lý thuộc tuyến nào, lịch viếng thăm.
- **Lịch sử:** đơn hàng, thanh toán, khiếu nại, viếng thăm, ghi chú.
- **Phân khúc:** theo doanh số, tần suất mua, nhóm sản phẩm.

## Module 2: Sản phẩm, bảng giá, chiết khấu

- **Danh mục sản phẩm** với đơn vị tính (thùng, hộp, cái), quy đổi.
- **Bảng giá theo cấp đại lý, khu vực,** có thời gian hiệu lực.
- **Chiết khấu:** theo cấp, theo đơn, theo sản lượng, theo thanh toán sớm.
- **Phê duyệt giá đặc biệt** ngoài bảng giá theo hạn mức của từng cấp quản lý.

Khi đơn được tạo, giá và chiết khấu áp tự động theo đại lý, không phụ thuộc trí nhớ của sale.

## Module 3: Đơn hàng

- **Tạo đơn từ nhiều nguồn:** sale trên ứng dụng di động, đại lý trên cổng, nhân viên văn phòng nhập.
- **Kiểm tra tồn kho khả dụng** khi đặt (kết nối phần mềm kho).
- **Kiểm tra công nợ và hạn mức:** cảnh báo hoặc chặn đơn khi đại lý vượt hạn mức, quá hạn; cần phê duyệt để giao tiếp.
- **Áp khuyến mãi tự động.**
- **Luồng duyệt đơn:** sale tạo → trưởng vùng duyệt (nếu cần) → kế toán xác nhận công nợ → kho xuất.
- **Theo dõi trạng thái:** đã duyệt, đang soạn, đang giao, đã giao, đã thanh toán.

## Module 4: Công nợ

- Đồng bộ công nợ, thanh toán từ phần mềm kế toán.
- **Tuổi nợ** theo đại lý, theo sale, theo khu vực.
- **Hạn mức công nợ** theo đại lý, thời hạn thanh toán.
- **Nhắc nợ:** danh sách đến hạn, quá hạn cho sale phụ trách, gửi thông báo cho đại lý qua Zalo OA.
- **Hoa hồng sale** có thể gắn với doanh thu đã thu tiền, khuyến khích thu nợ.

Xem [dashboard tài chính và dòng tiền](/bai-viet/dashboard-tai-chinh-dong-tien/).

## Module 5: Chương trình khuyến mãi, thưởng sản lượng

- Cấu hình chương trình: điều kiện (sản lượng, doanh số, nhóm sản phẩm, thời gian), mức thưởng (chiết khấu, hàng tặng, tiền).
- **Theo dõi tiến độ đạt** của từng đại lý trong kỳ, hiển thị cho sale và đại lý.
- **Tính thưởng tự động** cuối kỳ, đối soát, phê duyệt.
- **Báo cáo hiệu quả chương trình:** doanh số tăng thêm so với chi phí.

Đại lý thấy mình còn thiếu bao nhiêu để đạt mức thưởng thường chủ động đặt thêm.

## Module 6: Sale thị trường (viếng thăm)

- **Lịch tuyến:** đại lý cần viếng thăm theo ngày, theo tần suất.
- **Check-in tại điểm bán** (với sự thông báo rõ ràng cho nhân viên), chụp ảnh trưng bày, kiểm tồn tại đại lý.
- **Ghi nhận:** ý kiến đại lý, đối thủ, nhu cầu, khiếu nại.
- **Tạo đơn ngay tại điểm bán.**
- **Báo cáo:** tỉ lệ viếng thăm đúng kế hoạch, đơn trên mỗi lần viếng thăm, đại lý lâu chưa được viếng thăm.

Phần này tương tự hệ thống quản lý phân phối (DMS). Doanh nghiệp có thể tích hợp với DMS hiện có hoặc làm module trong CRM.

## Module 7: Cổng đại lý

Đại lý đăng nhập (web hoặc ứng dụng) để:

- Xem bảng giá của mình, sản phẩm mới, tồn kho khả dụng (mức hiển thị do doanh nghiệp quyết định).
- Đặt hàng, theo dõi đơn, lịch giao.
- Xem công nợ, lịch sử thanh toán, tải hóa đơn.
- Xem chương trình khuyến mãi và tiến độ đạt thưởng.
- Gửi yêu cầu hỗ trợ, khiếu nại.

Lợi ích: giảm cuộc gọi, tin nhắn đặt hàng; giảm sai sót nhập liệu; đại lý tự phục vụ ngoài giờ.

## Module 8: Phát hiện đại lý giảm mua

Với khách mua lặp lại, dấu hiệu sớm của việc mất khách là **tần suất hoặc sản lượng giảm**:

- So sánh sản lượng 3 tháng gần nhất với cùng kỳ, với trung bình 12 tháng.
- Đại lý quá chu kỳ đặt hàng thông thường mà chưa đặt.
- Đại lý ngừng mua một nhóm sản phẩm từng mua đều.

Danh sách này giao cho sale phụ trách tìm hiểu nguyên nhân (giá, đối thủ, dịch vụ, tình hình kinh doanh của đại lý).

## Báo cáo

| Báo cáo | Người dùng |
|---|---|
| Doanh số theo vùng, tuyến, sale, đại lý, nhóm sản phẩm, so kế hoạch | Ban giám đốc, trưởng vùng |
| Công nợ theo tuổi nợ, đại lý vượt hạn mức | Kế toán, giám đốc |
| Đại lý mới, đại lý ngừng mua, đại lý giảm mua | Kinh doanh |
| Hiệu quả chương trình khuyến mãi | Marketing, kinh doanh |
| Tỉ lệ viếng thăm, đơn trên lần viếng thăm | Trưởng vùng |
| Biên lợi nhuận theo đại lý sau chiết khấu, khuyến mãi | Ban giám đốc |

Biên lợi nhuận theo đại lý thường cho phát hiện bất ngờ: đại lý doanh số lớn nhất có thể có biên thấp nhất vì chiết khấu và thưởng cộng dồn. Xem [dashboard bán hàng](/bai-viet/dashboard-ban-hang-thoi-gian-thuc/).

## Tích hợp

- **Kế toán, hóa đơn điện tử:** công nợ, thanh toán, xuất hóa đơn.
- **Kho:** tồn khả dụng, phiếu xuất.
- **Vận chuyển:** trạng thái giao hàng.
- **Zalo OA:** thông báo đơn, công nợ, khuyến mãi cho đại lý.

Xem [tích hợp CRM với website, Zalo OA, kế toán](/bai-viet/tich-hop-crm-zalo-oa-website-tong-dai/).

## Quy tắc nghiệp vụ cần chốt

1. Cấp đại lý, tiêu chí lên hạ cấp.
2. Bảng giá, chiết khấu theo cấp; ai được duyệt giá đặc biệt, đến mức nào.
3. Hạn mức công nợ, xử lý khi vượt: chặn hay cảnh báo, ai duyệt.
4. Cách tính thưởng sản lượng, thời điểm chi.
5. Hoa hồng sale tính theo doanh số hay theo tiền thu.
6. Đại lý thuộc sale nào, chuyển giao khi sale nghỉ.

## Triển khai theo giai đoạn

| Giai đoạn | Nội dung |
|---|---|
| 1 | Đại lý, sản phẩm, bảng giá, đơn hàng, kết nối kế toán (công nợ) |
| 2 | Ứng dụng sale thị trường, tuyến, viếng thăm |
| 3 | Khuyến mãi, thưởng sản lượng; cổng đại lý |
| 4 | Dashboard, phát hiện đại lý giảm mua, tối ưu |

Dữ liệu đại lý, bảng giá cũ trong Excel được chuẩn hóa ở giai đoạn 1. Xem [chuyển dữ liệu khách hàng từ Excel sang CRM](/bai-viet/chuyen-du-lieu-khach-hang-tu-excel-sang-crm/).

## Ví dụ: công ty phân phối vật liệu xây dựng

Một công ty có khoảng 600 đại lý ở các tỉnh phía Nam, 25 sale thị trường. Trước khi có CRM, đơn hàng chủ yếu qua Zalo; kế toán phát hiện nhiều đơn giao cho đại lý đang nợ quá hạn; thưởng sản lượng quý tính mất hai tuần.

Sau khi triển khai giai đoạn 1–3: đơn hàng tạo trên ứng dụng với giá áp tự động; hệ thống chặn đơn của đại lý vượt hạn mức, cần giám đốc vùng duyệt; đại lý xem tiến độ thưởng trên cổng; báo cáo đại lý giảm mua giúp sale phát hiện sớm những đại lý đang chuyển sang đối thủ. Thưởng sản lượng tính tự động ngay khi kết thúc kỳ.

## Ứng dụng di động cho sale thị trường: yêu cầu thực tế

Sale phân phối dùng ứng dụng cả ngày trên đường, nên ứng dụng phải:

- **Hoạt động khi mạng yếu:** lưu tạm đơn, ghi chú, ảnh khi mất sóng, tự đồng bộ khi có mạng.
- **Tạo đơn nhanh:** tìm sản phẩm bằng mã, tên, quét mã vạch; đặt lại đơn cũ của đại lý với một lần chạm.
- **Hiện ngay thông tin cần:** công nợ, hạn mức, khuyến mãi đang áp dụng, tiến độ thưởng của đại lý.
- **Lịch tuyến trong ngày** sắp theo vị trí.
- **Ít bước nhập:** giá, chiết khấu tự áp; ghi chú có thể nói thay vì gõ.
- **Xem doanh số, hoa hồng tạm tính** của bản thân.

Ứng dụng có thể là web app cài lên màn hình hoặc ứng dụng di động riêng. Xem [thiết kế app mobile bằng React Native](/bai-viet/thiet-ke-app-mobile-react-native/) khi cần tính năng như hoạt động ngoại tuyến sâu, quét mã vạch nhanh.

## Lỗi thường gặp

1. Dùng CRM dạng lead – cơ hội cho mô hình mua lặp lại, không có bảng giá, công nợ.
2. Không kết nối kế toán, sale không thấy công nợ.
3. Chương trình khuyến mãi cấu hình cứng, mỗi tháng phải lập trình lại.
4. Ứng dụng sale chậm, không dùng được khi mạng yếu.
5. Theo dõi vị trí nhân viên liên tục không thông báo.
6. Không có cổng đại lý, đơn vẫn về qua Zalo.

## Chỉ số theo dõi hằng tháng

Số đại lý mua hàng trong tháng, tỉ lệ đại lý hoạt động, doanh số trung bình mỗi đại lý, số ngày thu tiền bình quân, tỉ lệ công nợ quá hạn, tỉ lệ viếng thăm đúng kế hoạch, doanh số tăng thêm từ chương trình khuyến mãi.

## Tóm tắt những điểm chính

1. CRM phân phối cần bảng giá theo cấp, công nợ, khuyến mãi sản lượng, viếng thăm thị trường.
2. Kiểm tra công nợ và hạn mức ngay khi nhận đơn giảm rủi ro lớn nhất.
3. Cổng đại lý giảm đặt hàng qua Zalo và sai sót nhập liệu.
4. Phát hiện sớm đại lý giảm mua giúp giữ khách.
5. Chốt quy tắc nghiệp vụ trước khi lập trình, triển khai theo giai đoạn.

## Làm cùng Tấn Phát Digital

[Tấn Phát Digital xây CRM may đo](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) cho doanh nghiệp phân phối với bảng giá theo cấp, kiểm soát công nợ, khuyến mãi sản lượng, ứng dụng sale thị trường và cổng đại lý, kết nối kế toán và kho. Xem tổng quan [dịch vụ thiết kế CRM doanh nghiệp](/bai-viet/dich-vu-thiet-ke-crm-doanh-nghiep/) và [CRM may đo hay CRM có sẵn](/bai-viet/crm-may-do-hay-crm-co-san/).

---
title: "CRM cho doanh nghiệp bất động sản: quản lý giỏ hàng, lead và đội sale"
description: "Thiết kế CRM cho sàn và chủ đầu tư bất động sản: giỏ hàng căn theo trạng thái thời gian thực, giữ chỗ, lead từ quảng cáo, chống tranh khách, hoa hồng nhiều tầng, cổng đại lý và báo cáo."
pubDate: 2026-12-15
category: crm-dashboard
tags: ["CRM bất động sản", "Giỏ hàng", "Quản lý sale"]
mainKeyword: "CRM bất động sản"
secondaryKeywords: ["phần mềm quản lý bất động sản", "quản lý giỏ hàng bất động sản", "CRM sàn bất động sản", "quản lý lead bất động sản", "phần mềm quản lý sale bất động sản", "hoa hồng môi giới"]
service: crm
cover: { id: 18999479, slug: "women-and-man-sitting-by-table-with-laptop-18999479", alt: "Tư vấn khách hàng bên laptop" }
faq:
  - q: "CRM bất động sản khác CRM thông thường ở điểm nào?"
    a: "Điểm khác lớn nhất là quản lý giỏ hàng: mỗi căn là một sản phẩm duy nhất với trạng thái thay đổi liên tục (còn trống, giữ chỗ, đặt cọc, đã bán), cần chống bán trùng giữa nhiều sale và đại lý."
  - q: "Nên dùng CRM có sẵn hay làm riêng cho bất động sản?"
    a: "Sàn nhỏ, quy trình đơn giản có thể dùng CRM có sẵn. Khi cần giỏ hàng nhiều dự án, chính sách bán hàng phức tạp, hoa hồng nhiều tầng, cổng đại lý, CRM may đo thường phù hợp hơn."
  - q: "Làm sao chống tranh khách giữa các sale?"
    a: "Quy định quyền sở hữu khách theo số điện thoại chuẩn hóa: ai tạo hoặc được giao trước thì giữ khách trong một khoảng thời gian, hết hạn không chăm sóc thì khách được giải phóng. Mọi thay đổi có nhật ký."
  - q: "CRM có kết nối quảng cáo Facebook và Google được không?"
    a: "Được. Lead từ form quảng cáo và landing page có thể tự vào CRM kèm nguồn chiến dịch, và kết quả chốt có thể gửi ngược về nền tảng quảng cáo để tối ưu."
---

Bất động sản là ngành có chu kỳ bán dài, giá trị giao dịch lớn, nhiều bên tham gia (chủ đầu tư, sàn, đại lý, sale tự do) và lượng lead từ quảng cáo rất lớn nhưng tỉ lệ rác cao. Quản lý bằng Excel và nhóm Zalo dẫn đến những vấn đề quen thuộc: bán trùng căn, tranh khách giữa sale, không biết chiến dịch nào ra khách thật, tính hoa hồng tốn hàng tuần.

Bài này mô tả cách thiết kế **CRM bất động sản**: các module đặc thù, quy tắc nghiệp vụ cần chốt từ đầu, tích hợp và báo cáo.

## Vấn đề đặc thù của ngành

| Vấn đề | Hậu quả |
|---|---|
| Giỏ hàng cập nhật qua Excel, Zalo | Hai sale cùng chốt một căn, khách mất niềm tin |
| Lead từ nhiều nguồn, nhiều trùng lặp | Sale gọi trùng khách, khách khó chịu |
| Không có quy tắc sở hữu khách | Tranh chấp nội bộ, sale giấu khách |
| Chính sách bán hàng thay đổi theo đợt | Báo giá sai, tính chiết khấu nhầm |
| Hoa hồng nhiều tầng (sale, trưởng nhóm, đại lý) | Tính thủ công, chậm, dễ tranh cãi |
| Không đo được chất lượng lead theo chiến dịch | Ngân sách quảng cáo lãng phí |

## Module 1: Giỏ hàng (quản lý quỹ căn)

Đây là module quan trọng nhất và là lý do chính để làm CRM riêng cho bất động sản.

### Cấu trúc dữ liệu

```text
Dự án
 └─ Phân khu / Tòa
     └─ Tầng
         └─ Căn: mã căn, loại, diện tích, hướng, view, giá niêm yết, trạng thái
```

### Trạng thái căn

```text
Chưa mở bán → Đang mở bán → Giữ chỗ → Đặt cọc → Ký HĐMB → Đã bàn giao
                    ↑            │
                    └── Hết hạn giữ chỗ (tự động trả về)
```

Quy tắc cần thiết kế:

- **Giữ chỗ có thời hạn**, hết hạn tự động trả căn về trạng thái mở bán.
- **Mỗi căn chỉ một giao dịch đang hoạt động** tại một thời điểm, hệ thống chặn ở mức cơ sở dữ liệu để tránh hai người bấm cùng lúc.
- **Hàng chờ:** khi căn đang được giữ, sale khác có thể đăng ký chờ, được báo khi căn trả về.
- **Phân quyền xem giỏ hàng:** đại lý chỉ thấy căn được phân bổ cho mình.

### Hiển thị

- **Bảng hàng dạng lưới** theo tầng, màu theo trạng thái, giống bảng hàng giấy quen thuộc nhưng cập nhật tức thì.
- **Lọc** theo loại căn, diện tích, hướng, khoảng giá.
- **Mặt bằng tương tác** (nếu có bản vẽ): bấm vào căn xem thông tin.

## Module 2: Chính sách bán hàng và báo giá

Mỗi đợt mở bán thường có chính sách riêng: chiết khấu thanh toán nhanh, hỗ trợ lãi suất, quà tặng, tiến độ thanh toán khác nhau.

- Lưu chính sách theo đợt, có thời gian hiệu lực.
- **Tính giá tự động** theo căn, chính sách, phương thức thanh toán.
- **Xuất bảng tính dòng tiền** và phiếu báo giá cho khách theo mẫu chủ đầu tư.
- Phê duyệt khi sale đề xuất chiết khấu ngoài chính sách.

Điều này loại bỏ lỗi báo giá sai, vốn rất tốn kém khi khách đã ký.

## Module 3: Lead và khách hàng

### Thu lead tự động

- Form landing page dự án, form quảng cáo Facebook, Google, Zalo OA, hotline.
- Mỗi lead kèm nguồn, chiến dịch, dự án quan tâm. Xem [tích hợp CRM với website và Zalo OA](/bai-viet/tich-hop-crm-zalo-oa-website-tong-dai/).

### Chống trùng và quyền sở hữu khách

- **Chuẩn hóa số điện thoại** làm khóa chính.
- **Lead trùng** không tạo mới mà gộp vào khách cũ, báo cho sale đang phụ trách.
- **Thời hạn sở hữu:** sale giữ khách trong N ngày kể từ tương tác gần nhất. Không có tương tác, khách được giải phóng về kho chung hoặc giao lại.
- **Nhật ký** mọi lần chuyển giao khách, để giải quyết tranh chấp bằng dữ liệu.

Quy tắc này phải được ban giám đốc chốt trước khi lập trình. Đây thường là phần tranh luận nhiều nhất trong dự án.

### Phân loại lead

Lead bất động sản có tỉ lệ rác cao. Gắn nhãn chất lượng ngay sau lần gọi đầu: không liên lạc được, không có nhu cầu, quan tâm, nóng. Dữ liệu này cho biết chiến dịch nào ra lead thật.

### Phân bổ lead

- Xoay vòng đều trong nhóm.
- Theo dự án, theo năng lực sale.
- Ưu tiên sale có tỉ lệ chốt cao cho lead nóng.
- Lead không được gọi trong X phút tự chuyển người khác.

## Module 4: Pipeline giao dịch

```text
Lead mới → Đã liên hệ → Quan tâm → Đi xem dự án → Giữ chỗ → Đặt cọc → Ký HĐMB
```

Mỗi giai đoạn có công việc gợi ý, lịch hẹn, tài liệu. Cơ hội gắn với căn cụ thể khi bước sang giữ chỗ.

## Module 5: Hoa hồng nhiều tầng

Cấu trúc hoa hồng bất động sản thường phức tạp:

- Hoa hồng sale trực tiếp.
- Thưởng trưởng nhóm, trưởng phòng theo doanh số nhóm.
- Phí cho đại lý, cộng tác viên.
- Thưởng nóng theo đợt mở bán.
- Điều kiện chi: theo tiến độ khách thanh toán, không phải lúc ký.

CRM tính tự động theo quy tắc cấu hình được, hiển thị **hoa hồng tạm tính** cho sale theo thời gian thực và **hoa hồng đủ điều kiện chi** khi khách đóng đủ đợt. Xem [dashboard bán hàng theo thời gian thực](/bai-viet/dashboard-ban-hang-thoi-gian-thuc/).

## Module 6: Cổng đại lý

Khi phân phối qua nhiều sàn, đại lý:

- Đăng nhập cổng riêng, xem giỏ hàng được phân bổ.
- Đăng ký khách (chống trùng với khách của chủ đầu tư và đại lý khác).
- Gửi yêu cầu giữ chỗ, theo dõi trạng thái.
- Xem hoa hồng, đối soát.

Chủ đầu tư thấy hiệu quả từng đại lý, công bằng trong phân bổ quỹ căn.

## Module 7: Chăm sóc sau bán

- Lịch thanh toán theo hợp đồng, **nhắc khách trước hạn** qua Zalo ZNS, email.
- Theo dõi công nợ từng đợt.
- Lịch bàn giao, các vấn đề sau bàn giao.
- Khách cũ là nguồn giới thiệu và mua dự án sau. Lưu lại.

## Báo cáo

| Báo cáo | Người dùng |
|---|---|
| Tình trạng giỏ hàng theo dự án | Ban giám đốc, chủ đầu tư |
| Chi phí trên mỗi giao dịch theo chiến dịch | Marketing |
| Phễu theo dự án, theo nhóm | Trưởng phòng kinh doanh |
| Tỉ lệ lead rác theo nguồn | Marketing |
| Doanh số, hoa hồng theo sale, đại lý | Kế toán, nhân sự |
| Dòng tiền dự kiến thu theo tiến độ hợp đồng | Tài chính |
| Thời gian phản hồi lead | Trưởng nhóm |

Chỉ số **chi phí trên mỗi giao dịch** (không phải chi phí trên mỗi lead) thường thay đổi cách phân bổ ngân sách quảng cáo. Gửi dữ liệu giao dịch ngược về nền tảng quảng cáo giúp thuật toán tìm khách giống người mua thật.

## Bảo mật dữ liệu khách hàng

Dữ liệu khách mua bất động sản nhạy cảm (số điện thoại, tài chính, giấy tờ tùy thân). Với Luật Bảo vệ dữ liệu cá nhân có hiệu lực từ 01/01/2026:

- Phân quyền chặt: sale chỉ xem khách của mình.
- Ẩn một phần số điện thoại với vai trò không cần thiết.
- Hạn chế xuất file, ghi nhật ký xuất.
- Thu hồi quyền ngay khi sale nghỉ việc, khách được giữ lại cho doanh nghiệp.

Xem [bảo mật dữ liệu khách hàng trong CRM](/bai-viet/bao-mat-du-lieu-khach-hang-trong-crm/).

## Ứng dụng di động cho sale

Sale bất động sản làm việc ở dự án, quán cà phê, nhà khách. Giao diện di động cần:

- Tra giỏ hàng nhanh, gửi thông tin căn cho khách.
- Ghi nhận cuộc gọi, lịch hẹn đi xem.
- Gửi yêu cầu giữ chỗ ngay tại chỗ.
- Xem hoa hồng tạm tính.

## Triển khai theo giai đoạn

| Giai đoạn | Nội dung | Thời gian gợi ý |
|---|---|---|
| 1 | Khách hàng, lead tự động, chống trùng, pipeline | 6–8 tuần |
| 2 | Giỏ hàng, giữ chỗ, chính sách, báo giá | 4–6 tuần |
| 3 | Hoa hồng, dashboard | 3–4 tuần |
| 4 | Cổng đại lý, chăm sóc sau bán, ứng dụng di động | Tùy phạm vi |

Thời gian thực tế phụ thuộc số dự án, độ phức tạp chính sách và tích hợp. Mỗi giai đoạn đưa vào dùng thật trước khi làm tiếp. Xem [quy trình xây dựng CRM](/bai-viet/quy-trinh-xay-dung-crm-doanh-nghiep/) và [chuyển dữ liệu khách hàng từ Excel sang CRM](/bai-viet/chuyen-du-lieu-khach-hang-tu-excel-sang-crm/).

## Ví dụ: một ngày mở bán với CRM

- **8:00** Chủ đầu tư mở giỏ hàng đợt 2 trên hệ thống. Toàn bộ sale và đại lý thấy cùng một bảng hàng, cùng chính sách.
- **8:15** Hai sale cùng bấm giữ một căn góc. Hệ thống ghi nhận người bấm trước, người sau được đưa vào hàng chờ và nhận thông báo.
- **9:30** Một khách đã đăng ký qua đại lý A liên hệ trực tiếp hotline. Hệ thống nhận ra số điện thoại, báo khách đang thuộc đại lý A, tránh tranh chấp.
- **11:00** Màn hình lớn tại sự kiện hiển thị số căn đã giữ chỗ, đặt cọc theo thời gian thực và bảng xếp hạng nhóm.
- **14:00** Giữ chỗ hết hạn mà không có cọc, căn tự trả về giỏ, sale trong hàng chờ được thông báo.
- **18:00** Ban giám đốc xem báo cáo cuối ngày: tỉ lệ giữ chỗ chuyển cọc, nguồn khách theo chiến dịch, hoa hồng tạm tính.

Không có file Excel nào phải gửi qua lại trong ngày, và không có căn nào bị bán trùng.

## Lỗi thường gặp khi triển khai

- **Đưa vào dùng ngay đợt mở bán lớn** khi chưa chạy thử. Nên chạy thử với một dự án nhỏ hoặc một đợt bán nhỏ trước.
- **Quy tắc sở hữu khách chưa chốt** nên lập trình đi lập trình lại.
- **Không đào tạo đại lý**, họ tiếp tục gửi khách qua Zalo.
- **Bỏ qua ứng dụng di động**, sale không cập nhật khi ở ngoài.
- **Dữ liệu cũ không làm sạch** trước khi nhập, CRM đầy trùng lặp ngay từ đầu.

## Câu hỏi cần trả lời trước khi làm

1. Quy tắc sở hữu khách: thời hạn, điều kiện giải phóng?
2. Thời hạn giữ chỗ, ai được phê duyệt gia hạn?
3. Công thức hoa hồng cho từng vai trò, điều kiện chi?
4. Đại lý thấy những gì, được làm gì?
5. Báo giá theo mẫu nào, ai duyệt chiết khấu?
6. Dữ liệu hiện tại nằm ở đâu, chất lượng thế nào?

## Tóm tắt những điểm chính

1. Giỏ hàng với trạng thái căn theo thời gian thực và chặn bán trùng là lý do chính để làm CRM riêng cho bất động sản.
2. Quy tắc sở hữu khách phải được ban giám đốc chốt trước khi lập trình.
3. Đo chi phí trên mỗi giao dịch theo chiến dịch, không dừng ở chi phí trên mỗi lead.
4. Hoa hồng nhiều tầng nên tính tự động, hiển thị tạm tính cho sale theo thời gian thực.
5. Triển khai theo giai đoạn, chạy thử với dự án nhỏ trước đợt mở bán lớn.

## Làm cùng Tấn Phát Digital

[Tấn Phát Digital xây CRM may đo](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) theo đúng quy trình bán hàng của doanh nghiệp, bắt đầu từ buổi khảo sát để chốt các quy tắc nghiệp vụ ở trên. Với dự án bất động sản, chúng tôi cũng làm [landing page dự án chuyển đổi cao](/bai-viet/thiet-ke-landing-page-chuyen-doi-cao/) có tracking kết nối thẳng vào CRM. Xem tổng quan [dịch vụ thiết kế CRM doanh nghiệp](/bai-viet/dich-vu-thiet-ke-crm-doanh-nghiep/) và [các module cần có trong CRM](/bai-viet/cac-module-can-co-trong-crm/).

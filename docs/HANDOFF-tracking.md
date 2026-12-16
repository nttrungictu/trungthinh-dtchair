# Bàn giao — Tracking chuyển đổi & nguồn khách (DT Chair)

Cập nhật: 16/12/2026. Trang: https://trungthinh-dtchair.vercel.app

> Repo công khai: tài liệu này cố ý **không** ghi Customer ID Google Ads, tên tài khoản, email người quản trị,
> URL Apps Script, label chuyển đổi hay số liệu đơn hàng. Các thông tin đó xem trực tiếp trong Google Ads / GTM / Vercel.

## 1. Mục tiêu đã khóa

| Yêu cầu | Trạng thái |
|---|---|
| Google Ads chỉ ghi nhận chuyển đổi khi đơn **đã vào Sheet** | Đạt — đã test đơn thật trên Production |
| Mỗi đơn đúng 1 chuyển đổi, có Order ID, giá trị, VND | Đạt |
| Chỉ tối ưu theo đơn hàng, không theo bấm gọi | Đạt — "Gọi hotline" là chuyển đổi Phụ |
| Biết đơn đến từ quảng cáo/video nào (gclid, UTM) | Đạt phía trang + Sheet; cần gắn Final URL suffix khi tạo quảng cáo (mục 5) |
| Không thu thập/gửi dữ liệu cá nhân cho Google | Đạt — tắt thu thập dữ liệu người dùng ở cả hai container, không dùng Enhanced Conversions |

## 2. Luồng dữ liệu

```
Khách vào trang (?gclid=…&utm_…)
  └─ AttributionInit → lưu gclid/gbraid/wbraid/utm_* vào sessionStorage
Khách gửi form
  └─ OrderForm → Server Action submitOrder (src/app/actions.ts)
       └─ POST tới Apps Script (ORDER_ENDPOINT) kèm 8 trường nguồn
            └─ Ghi 1 dòng vào Sheet "Đơn DT Chair" (A–I đơn hàng, J–Q nguồn)
            └─ Trả {ok, orderId}
  └─ Chỉ khi ok + orderId (không phải honeypot):
       dataLayer.push({event: "lead_submit", transaction_id: orderId})  — mỗi mã 1 lần
            └─ GTM trigger "CE - lead_submit" → thẻ "Google Ads - Gửi đơn" (Order ID = transaction_id)
Khách bấm liên kết tel:
  └─ dataLayer.push({event: "phone_click"}) → thẻ "Google Ads - Gọi hotline" (chuyển đổi Phụ)
```

Không có dữ liệu cá nhân (tên, SĐT, địa chỉ, email) trong `dataLayer`. Nguồn khách cũng **không** đẩy vào `dataLayer`.

## 3. Code

| File | Vai trò |
|---|---|
| `src/lib/gtm.ts` | ID container (mặc định `GTM-N22QFLSR`, ghi đè bằng `NEXT_PUBLIC_GTM_ID`, rỗng = tắt), snippet chuẩn, `trackLead` (chống trùng theo mã đơn), `trackPhoneClick` |
| `src/app/layout.tsx` | Snippet GTM trong `<head>` (khai báo `dataLayer` trước), `<noscript>` đầu `<body>` |
| `src/components/PhoneClickTracker.tsx` | Bắt mọi click vào `a[href^="tel:"]` |
| `src/lib/attribution.ts`, `src/components/AttributionInit.tsx` | Đọc, lọc, lưu gclid/UTM; lọc chặn công thức Sheet (`= + - @`), ≤ 100 ký tự |
| `src/components/OrderForm.tsx` | Gửi đơn kèm nguồn; gọi `trackLead` chỉ sau khi thành công |
| `src/app/actions.ts` | Gửi đơn + 8 trường nguồn tới Apps Script |
| `tests/unit/gtm.test.ts`, `tests/unit/attribution.test.ts` | Test cho các phần trên (`npm run verify`) |

## 4. Cấu hình bên ngoài repo

### GTM `GTM-N22QFLSR` (container gắn trên trang) — phiên bản 4 đang chạy
- Biến: `DLV - transaction_id` (Data Layer Variable `transaction_id`).
- Trigger: `CE - lead_submit`, `CE - phone_click` (Custom Event, khớp chính xác).
- Thẻ: Conversion Linker (All Pages); Google tag `AW-18636924603` (Initialization);
  `Google Ads - Gửi đơn` (lead_submit, Order ID = `{{DLV - transaction_id}}`, 1.290.000 VND);
  `Google Ads - Gọi hotline` (phone_click).
- v3: tắt "Cho phép thu thập dữ liệu do người dùng cung cấp" + "Tự động phát hiện dữ liệu do người dùng cung cấp".
- v4: tắt 6 loại phát hiện sự kiện tự động (lịch sử duyệt web, cuộn, nhấp liên kết ngoài, tương tác biểu mẫu, video, tải tệp).

### Google tag `GTM-5PQR2TRL` (container cấu hình của mã AW, **không** gắn trên trang)
- Đã tắt thu thập dữ liệu người dùng và Publish. Không gắn snippet này lên trang (sẽ bắn trùng).

### Google Ads (mã `AW-18636924603`)
| Chuyển đổi | Tối ưu | Ghi chú |
|---|---|---|
| DT Chair - Gửi đơn | **Chính**, trong mục tiêu mặc định | Trang web, 1.290.000 VND, đếm Mọi lần, 30 ngày |
| DT Chair - Gọi hotline | Phụ | Nhấp số điện thoại, đếm Một lần |
| Lượt gửi biểu mẫu khách hàng tiềm năng (cũ) | Phụ | Không dùng; giữ để tránh mất lịch sử |

Enhanced conversions: chưa định cấu hình. Customer data terms: chưa chấp nhận.

### Apps Script + Sheet "Đơn DT Chair"
- Cột A–I: mã đơn, thời gian, họ tên, SĐT, địa chỉ, số lượng, tổng tiền, nguồn, requestId.
- Cột J–Q: `gclid, gbraid, wbraid, utm_source, utm_medium, utm_campaign, utm_content, utm_term`.
- Đổi script: **Deploy → Manage deployments → Edit → New version**. Không tạo "New deployment" (đổi URL, làm hỏng `ORDER_ENDPOINT`).

### Vercel
- `ORDER_ENDPOINT` (Secret): chỉ có ở Production. Preview không gửi đơn được.
- `NEXT_PUBLIC_GTM_ID`: không bắt buộc (code mặc định `GTM-N22QFLSR`).
- `NEXT_PUBLIC_SITE_LIVE`: chưa bật — trang đang `noindex`.
- Deployment Protection (Vercel Authentication) bật cho Preview.

## 5. Gắn nguồn cho quảng cáo YouTube

Mỗi quảng cáo đặt **Final URL suffix**:

```
utm_source=youtube&utm_medium=paid_video&utm_campaign=<tên chiến dịch>&utm_content=<mã video>
```

Ghi **cố định mã video** cho từng quảng cáo. Auto-tagging (gclid) giữ bật. Giá trị UTM chỉ dùng chữ, số, `_ - . ~ : |`
và dấu cách; không bắt đầu bằng `= + - @` (sẽ bị bỏ để tránh công thức Sheet).

## 6. Lịch sử kiểm thử (16/12/2026)

- Preview: snippet ở `<head>`, `noscript`, không còn mã cũ (`GTM-5PQR2TRL` trên trang, `AW-` gắn trực tiếp, `gtag(`), `phone_click` 1 lần/click.
- Production, đơn thật `DT261216-0003`: 1 `lead_submit`, 1 request chuyển đổi (oid, value, VND đúng), 1 dòng Sheet.
- Production, đơn có `?gclid=TEST_GCLID_001&utm_…=…`: cột J–Q đúng.
- Sự kiện giả qua `dataLayer.push`: `TEST-GTM-0001`, `TEST-GTM-0002` — không có tham số dữ liệu người dùng.
- Hit test đã gửi lên tài khoản thật; trình duyệt test có cookie click ID thử nghiệm.

## 7. Việc còn lại

- [ ] Sau 24–48 giờ: "DT Chair - Gửi đơn" chuyển từ "đang chờ" sang "đang ghi nhận".
- [ ] Kiểm tra không có chuyển đổi test bị tính (Order ID `TEST-GTM-0001`, `TEST-GTM-0002`, `DT261216-0003`); nếu có, rút lại bằng điều chỉnh chuyển đổi theo Order ID.
- [ ] Xóa/đánh dấu các dòng TEST trong Sheet.
- [ ] Bổ sung mã số thuế trong Google Ads (cảnh báo tài khoản).
- [ ] Xác nhận nội dung đánh giá, tồn kho là thật → đặt `NEXT_PUBLIC_SITE_LIVE=true` trên Vercel, build lại.
- [ ] Khi tạo quảng cáo: gắn Final URL suffix (mục 5).

## 8. Quy tắc khi sửa về sau

- Không gắn thêm gtag/`AW-…` trực tiếp vào trang và không gắn snippet `GTM-5PQR2TRL`: mọi thẻ đi qua `GTM-N22QFLSR`.
- Đổi tên sự kiện `lead_submit`/`phone_click` thì phải đổi trigger GTM cùng lúc.
- Không đẩy dữ liệu cá nhân hay nguồn khách vào `dataLayer`.
- Test trên Production: cửa sổ ẩn danh sạch cookie, đơn ghi "TEST - khong giao", gửi đúng 1 đơn, rồi tự dọn Sheet.
- GTM: chỉ Publish khi Workspace Changes chỉ chứa đúng thay đổi định làm.

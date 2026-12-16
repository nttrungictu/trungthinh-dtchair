# DT Chair — Landing page

Chuyển đổi từ bản HTML/CSS/JS tĩnh (`index.html`, `styles.css`, `app.js`, `config.js`) sang
**Next.js 16 (App Router) + React 19 + TypeScript strict + Tailwind CSS 4 + react-hook-form + zod + Vitest**,
theo `TECH-STACK.md`.

## Chạy

```bash
npm install
npm run dev        # http://localhost:3000
npm run verify     # typecheck + lint + unit + build
```

## Cấu trúc

| HTML cũ | Next.js |
|---|---|
| `index.html` | `src/app/page.tsx` + `src/components/*` |
| `styles.css` | `src/app/globals.css` (giữ nguyên thiết kế, thêm Tailwind + token) |
| `app.js` (gallery, lightbox, sticky, reveal) | `Gallery`, `StickyBuy`, `RevealInit` (client components) |
| `app.js` (form, kiểm tra SĐT, gửi đơn) | `OrderForm` + `src/lib/order-schema.ts` (zod) + Server Action `src/app/actions.ts` |
| `config.js` | `src/lib/pricing.ts` + biến môi trường |

## Biến môi trường (`.env.example`)

- `ORDER_ENDPOINT` — URL Google Apps Script nhận đơn. Gọi từ **server**, không lộ ra trình duyệt.
  Để trống: nút "Gửi đơn hàng" ẩn, khách được hướng dẫn gọi hotline (hành vi y như bản gốc). Đổi giá trị cần build lại.
- `NEXT_PUBLIC_SITE_LIVE=true` — cho phép index. Mặc định `noindex` + `robots.txt: Disallow: /`.

- `NEXT_PUBLIC_GTM_ID` (mặc định `GTM-N22QFLSR`) — nạp Google Tag Manager ở `<head>`, kèm `<noscript>` ngay sau `<body>`; đặt rỗng để tắt. Trang đẩy hai sự kiện vào `dataLayer`:
  `lead_submit` (kèm `transaction_id` = mã đơn, mỗi đơn một lần, không tính đơn bot) và `phone_click` (mọi liên kết `tel:`).
  Tag chuyển đổi Google Ads cấu hình trong GTM (trigger Custom Event theo hai tên này). Không còn gtag/AW- gắn trực tiếp.
  Đổi giá trị cần build lại.

Bàn giao tracking chuyển đổi và nguồn khách: [`docs/HANDOFF-tracking.md`](docs/HANDOFF-tracking.md).

## Nguồn khách (gclid / UTM)

Khi vào trang, `AttributionInit` đọc `gclid`, `gbraid`, `wbraid`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` từ URL, giữ trong `sessionStorage`, rồi gửi kèm đơn
qua Server Action tới Apps Script dưới dạng 8 trường cùng tên (rỗng nếu không có). Giá trị được lọc ở cả client lẫn server (`src/lib/attribution.ts`): phải bắt đầu bằng chữ/số
(chặn công thức Sheet `= + - @`), chỉ ký tự an toàn, tối đa 100. Không đẩy vào `dataLayer`.
Apps Script cần thêm 8 cột tương ứng sau cột `requestId`. Gắn vào quảng cáo YouTube bằng Final URL suffix, ví dụ
`utm_source=youtube&utm_medium=paid_video&utm_campaign=<tên>&utm_content=<mã video>`.

## Ảnh

Ảnh không nằm trong repo: chép `dist/assets/photo-*.webp` từ Drive vào `public/assets/`.

## Nguyên tắc giữ từ stack

Không analytics bên thứ ba, trừ Google Tag Manager (không đẩy dữ liệu cá nhân vào dataLayer); không font/bản đồ bên thứ ba lúc chạy (font hệ thống Arial/Georgia như bản gốc), không thư viện cuộn.
Nội dung đánh giá/số liệu tồn kho là nội dung trang gốc, chưa phải số liệu thật — cần xác nhận trước khi chạy quảng cáo.

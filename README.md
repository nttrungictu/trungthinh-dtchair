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

## Ảnh

Ảnh không nằm trong repo: chép `dist/assets/photo-*.webp` từ Drive vào `public/assets/`.

## Nguyên tắc giữ từ stack

Không analytics, không font/bản đồ bên thứ ba lúc chạy (font hệ thống Arial/Georgia như bản gốc), không thư viện cuộn.
Nội dung đánh giá/số liệu tồn kho là nội dung trang gốc, chưa phải số liệu thật — cần xác nhận trước khi chạy quảng cáo.

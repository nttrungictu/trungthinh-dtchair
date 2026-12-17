import { Gallery } from "./Gallery";
import { BULK_DISCOUNT_PER_CHAIR, BULK_QTY, BULK_UNIT_PRICE, BUNDLE_DISCOUNT_PER_CHAIR, BUNDLE_QTY, BUNDLE_UNIT_PRICE, LIST_PRICE, PRICE, formatVnd } from "@/lib/pricing";
import { EXCHANGE_POLICY, GIFT_NAMES, LOAD_CAPACITY } from "@/content/site.vi";

const MINI_SPECS: [string, string][] = [
  ["Ngả 90–170°", "M5 6l5 10h10M10 16l-2.5 4M17 16l2.5 4M4 6l3-1"],
  ["Chịu lực 200\u00a0kg", "M9 8a3 3 0 1 1 6 0M6 8h12l3 13H3z"],
  ["Bảo hành 12\u00a0tháng", "m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6"],
];

export function Product() {
  return (
    <section className="product section wrap" id="san-pham" aria-labelledby="product-title">
      <Gallery />
      <div className="product-copy reveal">
        <p className="eyebrow">THƯ GIÃN THEO CÁCH CỦA BẠN</p>
        <h2 id="product-title">Ghế xếp thư giãn<br /><span className="product-name">DT Chair</span> đệm hạt trúc</h2>
        <p className="product-subtitle">Đệm hạt trúc / hạt tre tự nhiên – Nằm mát lưng, không hầm hơi – Mở ra dùng ngay, không cần lắp đặt – Gấp gọn tiện lợi</p>
        <ul className="mini-specs">
          {MINI_SPECS.map(([text, d]) => (
            <li key={text}><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d={d} /></svg></i>{text}</li>
          ))}
        </ul>
        <div className="price-block">
          <span className="offer-label">ƯU ĐÃI 38%</span>
          <div className="price-row">
            <strong>{new Intl.NumberFormat("vi-VN").format(PRICE)}<span>đ</span></strong>
            <del>Giá gốc {formatVnd(LIST_PRICE)}</del>
          </div>
          <p><b>Giảm ngay {formatVnd(LIST_PRICE - PRICE)}</b> (Giá gốc {formatVnd(LIST_PRICE)} — Chỉ còn <b>{formatVnd(PRICE)}</b>)</p>
        </div>
        <a className="bundle-offer" href="#dat-hang">
          <span className="bundle-badge">X2<small>QUYỀN LỢI</small></span>
          <span className="bundle-copy">
            <strong>Mua {BUNDLE_QTY} ghế giảm thêm {formatVnd(BUNDLE_QTY * BUNDLE_DISCOUNT_PER_CHAIR)}</strong>
            <span className="bundle-tiers">
              <span><b>{BUNDLE_QTY} ghế</b> −{formatVnd(BUNDLE_DISCOUNT_PER_CHAIR)}/ghế → <b>{formatVnd(BUNDLE_UNIT_PRICE)}</b></span>
              <span><b>Từ {BULK_QTY} ghế</b> −{formatVnd(BULK_DISCOUNT_PER_CHAIR)}/ghế → <b>{formatVnd(BULK_UNIT_PRICE)}</b></span>
            </span>
            <span>Ghế nào cũng nhận đủ 4 phụ kiện, freeship và bảo hành 12 tháng.</span>
          </span>
        </a>
        <div className="offer-note">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
          <span><strong>Ưu đãi giờ vàng</strong><br />Liên hệ cửa hàng để xác nhận thời gian kết thúc.</span>
        </div>
        <ul className="buy-points">
          <li>✓ Freeship toàn quốc · Xem hàng trước khi thanh toán</li>
          <li>✓ Bảo hành 12 tháng · {EXCHANGE_POLICY}</li>
          <li>✓ {LOAD_CAPACITY}</li>
          <li>✓ Tặng 4 phụ kiện: {GIFT_NAMES}</li>
        </ul>
        <a className="button button-orange full" href="#dat-hang">Mua ngay — {formatVnd(PRICE)}</a>
        <p className="under-cta">Miễn ship tận nhà. Xem hàng trước khi thanh toán.</p>
      </div>
    </section>
  );
}

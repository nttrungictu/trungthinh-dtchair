import { Gallery } from "./Gallery";
import { LIST_PRICE, PRICE, formatVnd } from "@/lib/pricing";
import { EXCHANGE_POLICY, GIFT_NAMES, LOAD_CAPACITY } from "@/content/site.vi";

export function Product() {
  return (
    <section className="product section wrap" id="san-pham" aria-labelledby="product-title">
      <Gallery />
      <div className="product-copy reveal">
        <p className="eyebrow">THƯ GIÃN THEO CÁCH CỦA BẠN</p>
        <h2 id="product-title">Ghế xếp thư giãn<br /><span className="product-name">DT Chair</span> đệm hạt trúc</h2>
        <p className="product-subtitle">Đệm hạt trúc / hạt tre tự nhiên – Nằm mát lưng, không hầm hơi – Mở ra dùng ngay, không cần lắp đặt – Gấp gọn tiện lợi</p>
        <div className="mini-specs"><span>Ngả 90–170°</span><span>Chịu lực 200 kg</span><span>Bảo hành 12 tháng</span></div>
        <div className="price-block">
          <span className="offer-label">ƯU ĐÃI 38%</span>
          <div className="price-row">
            <strong>{new Intl.NumberFormat("vi-VN").format(PRICE)}<span>đ</span></strong>
            <del>Giá gốc {formatVnd(LIST_PRICE)}</del>
          </div>
          <p><b>Giảm ngay {formatVnd(LIST_PRICE - PRICE)}</b> (Giá gốc {formatVnd(LIST_PRICE)} — Chỉ còn <b>{formatVnd(PRICE)}</b>)</p>
        </div>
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

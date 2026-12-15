import { Gallery } from "./Gallery";
import { LIST_PRICE, PRICE, formatVnd } from "@/lib/pricing";

export function Product() {
  return (
    <section className="product section wrap" id="san-pham" aria-labelledby="product-title">
      <Gallery />
      <div className="product-copy reveal">
        <p className="eyebrow">THƯ GIÃN THEO CÁCH CỦA BẠN</p>
        <h2 id="product-title">Ghế xếp thư giãn<br /><span className="product-name">DT Chair</span> gấp gọn</h2>
        <p className="product-subtitle">Lót chiếu trúc – Ngả lưng duỗi chân – Tặng 4 món phụ kiện</p>
        <div className="mini-specs"><span>Ngả 90–170°</span><span>Tải trọng 200 kg</span><span>Bảo hành 12 tháng</span></div>
        <div className="price-block">
          <span className="offer-label">ƯU ĐÃI 38%</span>
          <div className="price-row">
            <strong>{new Intl.NumberFormat("vi-VN").format(PRICE)}<span>đ</span></strong>
            <del>{formatVnd(LIST_PRICE)}</del>
          </div>
          <p>Tiết kiệm {formatVnd(LIST_PRICE - PRICE)} cho một góc nghỉ ngơi.</p>
        </div>
        <div className="offer-note">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
          <span><strong>Ưu đãi giờ vàng</strong><br />Liên hệ cửa hàng để xác nhận thời gian kết thúc.</span>
        </div>
        <a className="button button-orange full" href="#dat-hang">Mua ngay — {formatVnd(PRICE)}</a>
        <p className="under-cta">Miễn ship tận nhà. Xem hàng trước khi thanh toán.</p>
      </div>
    </section>
  );
}

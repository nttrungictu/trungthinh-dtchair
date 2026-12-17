import { Brand } from "./Brand";
import { HOTLINE, HOTLINE_DISPLAY } from "@/lib/pricing";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div><Brand /><p>Quà tặng yêu thương cho gia đình.</p></div>
        <div>
          <p className="eyebrow light">THÔNG TIN CỬA HÀNG</p>
          <h2>DT Chair — Nội Thất Trung Thịnh</h2>
          <p>Số 82, Đường Bắc Sơn, TP Thái Nguyên.</p>
          <a className="footer-phone" href={`tel:${HOTLINE}`}>Hotline: {HOTLINE_DISPLAY}</a>
        </div>
      </div>
      <div className="wrap footer-bottom"><span>DT Chair — Ghế xếp thư giãn đệm hạt trúc tự nhiên</span><a href="#dat-hang">Thông tin đặt hàng</a></div>
    </footer>
  );
}

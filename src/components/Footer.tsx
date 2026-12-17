import { Brand } from "./Brand";
import { HOTLINE, HOTLINE_DISPLAY } from "@/lib/pricing";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div><Brand /><p>Quà tặng yêu thương cho gia đình.</p></div>
        <div>
          <p className="eyebrow light">CÔNG TY THƯƠNG MẠI ĐIỆN TỬ</p>
          <h2>Quân Đoàn Mua Sắm</h2>
          <p>Đơn vị sở hữu thương hiệu DT Chair.<br />Số 82, Đường Bắc Sơn, TP Thái Nguyên.</p>
          <a className="footer-phone" href={`tel:${HOTLINE}`}>Hotline: {HOTLINE_DISPLAY}</a>
        </div>
      </div>
      <div className="wrap footer-bottom"><span>DT Chair — Ghế xếp thư giãn đệm hạt trúc tự nhiên</span><a href="#dat-hang">Thông tin đặt hàng</a></div>
    </footer>
  );
}

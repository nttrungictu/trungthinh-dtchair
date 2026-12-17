import Image from "next/image";
import { FEATURES, photo, GIFTS, SPECS } from "@/content/site.vi";

export function Details() {
  return (
    <section className="details-section section wrap" id="thong-tin" aria-labelledby="details-title">
      <div className="section-heading reveal">
        <p className="eyebrow">THÔNG TIN SẢN PHẨM</p>
        <h2 id="details-title">Thoải mái khi dùng.<br /><em>Gọn gàng khi cất.</em></h2>
      </div>
      <div className="detail-feature reveal">
        <div className="feature-image"><Image src={photo("07")} alt="Ghế xếp DT Chair đệm hạt trúc với đỡ chân và gối tựa đầu" width={750} height={800} /></div>
        <div className="feature-copy">
          <p className="eyebrow">DÀNH CHO KHOẢNG NGHỈ MỖI NGÀY</p>
          <h3>Ngả lưng.<br />Duỗi chân. Thư giãn.</h3>
          <ul className="feature-list">{FEATURES.map((f) => <li key={f}>{f}</li>)}</ul>
          <a className="text-link" href="#dat-hang">Chọn DT Chair cho gia đình</a>
        </div>
      </div>
      <div className="gift-block reveal">
        <div>
          <p className="eyebrow">MUA GHẾ NHẬN NGAY</p>
          <h3>4 món quà.<br /><em>Trọn vẹn phút nghỉ ngơi.</em></h3>
          <ul className="gift-list">{GIFTS.map(([t, s]) => <li key={t}><strong>{t}</strong><span>{s}</span></li>)}</ul>
        </div>
        <Image src={photo("10")} alt="Bộ quà tặng gồm gối tựa đầu, kệ để cốc và điện thoại, miếng che mắt và nút bịt tai" width={448} height={600} />
      </div>
      <div className="spec-block reveal">
        <div>
          <p className="eyebrow">THÔNG SỐ KỸ THUẬT</p>
          <h3>Ghế thư giãn<br />DT Chair</h3>
          <Image src={photo("09")} alt="Ghế DT Chair được gấp gọn để cất giữ" width={750} height={800} />
        </div>
        <dl className="spec-table">
          {SPECS.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v.map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import Image from "next/image";
import { photo } from "@/content/site.vi";
import { Brand } from "./Brand";
import { HOTLINE, HOTLINE_DISPLAY } from "@/lib/pricing";

const FACTS: [string, string][] = [
  ["Đệm hạt trúc tự nhiên", "M5 20C3 9 9 3 20 4c1 10-5 16-15 16ZM5 20 16 9"],
  ["Mát lưng, không hầm hơi", "M3 8c3-6 6 6 9 0s6 6 9 0M3 15c3-6 6 6 9 0s6 6 9 0"],
  ["Mở ra dùng ngay", "m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6"],
  ["Gấp gọn tiện lợi", "m6 4 12 16M18 4 6 20M4 7h16M6 17h12"],
];

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <header className="site-header wrap">
        <Brand label="DT Chair, đầu trang" />
        <nav aria-label="Điều hướng chính">
          <a href="#san-pham">Sản phẩm</a>
          <a href="#thong-tin">Chi tiết</a>
          <a href="#danh-gia">Đánh giá</a>
        </nav>
        <a className="header-phone" href={`tel:${HOTLINE}`}>{HOTLINE_DISPLAY}</a>
      </header>
      <div className="hero-grid wrap">
        <div className="hero-copy">
          <p className="eyebrow light">GHẾ XẾP THƯ GIÃN ĐỆM HẠT TRÚC</p>
          <h1 id="hero-title">Quà tặng<br />yêu thương<br /><em>cho gia đình.</em></h1>
          <p className="hero-description">Đệm hạt trúc tự nhiên – nằm mát lưng, không hầm hơi.<br />Mở ra dùng ngay, không cần lắp đặt. Gấp gọn tiện lợi.</p>
          <a className="button button-cream" href="#san-pham">KHÁM PHÁ DT CHAIR</a>
          <div className="hero-facts">
            {FACTS.map(([text, d]) => (
              <span key={text}><svg viewBox="0 0 24 24"><path d={d} /></svg><b>{text}</b></span>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <Image src={photo("01")} alt="Ghế xếp thư giãn DT Chair đệm hạt trúc màu nâu đặt cạnh cửa sổ đầy nắng" width={1122} height={1402} priority />
          <ul className="image-label" aria-label="An toàn và bền chắc">
            <li>
              <svg className="recline-diagram" viewBox="0 0 100 60" aria-hidden="true">
                <path d="M28 10v32h48M10 26l28 16h38M38 42l-8 12M68 42l10 12" />
                <path className="angle" d="M31 16a28 28 0 0 1 30 23" />
              </svg>
              <b>Ngả 90–170°</b>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 8a3 3 0 1 1 6 0M6 8h12l3 13H3z" /></svg>
              <b>Chịu lực 200kg</b>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6" /></svg>
              <b>Thép siêu bền<small>Sơn tĩnh điện chống gỉ</small></b>
            </li>
          </ul>
        </div>
      </div>
      <div className="hero-bottom wrap"><span>DT CHAIR / GHẾ THƯ GIÃN</span><span>Thoải mái từ ngồi đến nằm</span></div>
    </section>
  );
}

import { Hero } from "@/components/Hero";
import { Product } from "@/components/Product";
import { Promises } from "@/components/Promises";
import { OrderSection } from "@/components/OrderSection";
import { Details } from "@/components/Details";
import { Reviews } from "@/components/Reviews";
import { Footer } from "@/components/Footer";
import { StickyBuy } from "@/components/StickyBuy";
import { RevealInit } from "@/components/RevealInit";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#san-pham">Đến nội dung sản phẩm</a>
      <main>
        <Hero />
        <Product />
        <Promises />
        <OrderSection />
        <Details />
        <Reviews />
        <Footer />
      </main>
      <StickyBuy />
      <RevealInit />
    </>
  );
}

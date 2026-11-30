import { Suspense } from "react";
import Image from "next/image";
import ProductCatalog from "./ProductCatalog";
import ProductCarePosters from "./ProductCarePosters";
import "./products.css";

export default function ProductsPage() {
  return (
    <main className="products-page">
      <section className="products-hero">
        <div className="products-hero-photo">
          <Image src="/images/pethaven-contact-hero.webp" alt="" fill sizes="(max-width: 680px) 100vw, 52vw" preload />
        </div>
        <div className="products-wrap products-hero-copy">
          <span className="products-eyebrow"><span aria-hidden="true">🐾</span> OUR PRODUCTS</span>
          <h1>Products for Happy Pets <span aria-hidden="true">♡</span></h1>
          <p>Produk pilihan untuk sahabat berbulu kesayanganmu.</p>
          <a className="products-shop" href="#cari-produk">Shop with Love</a>
        </div>
        <span className="products-paw products-paw-hero" aria-hidden="true">🐾</span>
      </section>
      <Suspense>
        <ProductCatalog carePosters={<ProductCarePosters />} />
      </Suspense>
    </main>
  );
}

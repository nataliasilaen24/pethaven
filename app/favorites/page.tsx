"use client";

import Link from "next/link";
import PetGallery from "../categories/PetGallery";
import ProductGrid from "../products/ProductGrid";
import ProductIcon from "../products/ProductIcon";
import { useFavorites } from "./useFavorites";
import "../products/products.css";
import "../categories/gallery.css";
import "./favorites.css";

export default function FavoritesPage() {
  const { products, pets, count } = useFavorites();
  return (
    <main className="products-page favorites-page">
      <div className="products-wrap">
        <header>
          <ProductIcon name="heart" filled />
          <h1>Favorit Saya</h1>
          <p role="status">{count ? `${products.length} produk dan ${pets.length} hewan tersimpan di browser ini.` : "Belum ada favorit. Ketuk ikon hati pada produk atau hewan yang kamu suka."}</p>
        </header>
        {products.length > 0 && (
          <section>
            <h2>Produk favorit</h2>
            <ProductGrid items={products} heading="h3" />
          </section>
        )}
        {pets.length > 0 && (
          <section>
            <h2>Hewan favorit</h2>
            <PetGallery pets={pets} showFavorites={false} />
          </section>
        )}
        <nav aria-label="Jelajahi PetHaven">
          <Link href="/products#cari-produk">Jelajahi produk</Link>
          <Link href="/categories">Lihat hewan</Link>
        </nav>
      </div>
    </main>
  );
}

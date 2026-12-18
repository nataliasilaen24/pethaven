"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import BrandMark from "./BrandMark";
import ProductsCart from "../products/ProductsCart";
import ProductIcon from "../products/ProductIcon";
import { useFavorites } from "../favorites/useFavorites";

const navItems = [
  { name: "Beranda", href: "/" },
  { name: "Kategori", href: "/categories" },
  { name: "Produk", href: "/products" },
  { name: "Tentang Kami", href: "/about" },
  { name: "Kontak", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useFavorites();
  const showCart = pathname === "/products" || pathname === "/products/cart" || pathname === "/favorites";
  const isHome = pathname === "/";
  const headerStyle = isHome ? " home-navbar" : showCart ? " products-navbar" : pathname === "/categories" ? " categories-navbar" : "";

  return (
    <header className={`navbar${headerStyle}`}>
      <Link
        href="/"
        className="logo"
        onClick={() => setMenuOpen(false)}
      >
        <BrandMark />
        Pet<span>Haven</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Buka atau tutup menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        {navItems.map((item) => {
          const isCurrentPage = pathname === item.href;
          const isCurrentSection = item.href !== "/" && pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrentPage ? "page" : isCurrentSection ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="nav-actions">
        <Link className="nav-favorites" href="/favorites" aria-current={pathname === "/favorites" ? "page" : undefined}
          aria-label={`Favorit saya (${count})`} title="Favorit saya" onClick={() => setMenuOpen(false)}>
          <ProductIcon name="heart" filled={count > 0} />
          <span>Favorit</span>
          {count > 0 && <b>{count}</b>}
        </Link>
        {showCart || isHome ? <ProductsCart onNavigate={() => setMenuOpen(false)} /> : <Link
          href="/products#cari-produk"
          className="nav-search"
          onClick={() => setMenuOpen(false)}
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="4.75" />
            <path d="m12 12 4 4" />
          </svg>
          Cari Produk
        </Link>}
      </div>
    </header>
  );
}

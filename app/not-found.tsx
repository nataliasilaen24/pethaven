import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <main className="missing-page">
      <Image src="/images/pethaven-about-friends.webp" alt="" width={280} height={180} />
      <h1>404 · Halaman tidak ditemukan</h1>
      <p>Periksa kembali tautannya atau lanjutkan menjelajahi PetHaven.</p>
      <nav aria-label="Pilihan halaman">
        <Link href="/">Kembali ke beranda</Link>
        <Link href="/products">Lihat produk</Link>
      </nav>
    </main>
  );
}

import { readdir } from "node:fs/promises";
import { join } from "node:path";
import Image from "next/image";

const titles = [
  "5 Tips Perawatan Hewan Peliharaan",
  "Merawat Hewan Saat Musim Hujan",
  "Tips Merawat Kura-kura bagi Pemula",
  "Merawat Hewan untuk Pemula",
  "Tips Merawat Hamster",
  "Menyiapkan Kandang dan Pakan Hamster",
  "Cara Merawat Kura-kura agar Nyaman",
  "Cara Merawat Burung Kakak Tua",
  "Cara Beternak Burung Lovebird untuk Pemula",
  "Cara Merawat Ikan Hias Air Tawar",
  "Cara Merawat Akuarium Ikan Hias",
  "5 Tips Merawat Kelinci",
  "6 Cara Merawat Kelinci",
  "Tips Merawat Landak Mini untuk Pemula",
  "Cara Merawat Marmut",
  "Mengenal dan Merawat Sugar Glider",
];

const directory = "images/care-guides";

export default async function ProductCarePosters() {
  const files = await readdir(join(process.cwd(), "public", directory), { withFileTypes: true });
  const images = new Map<string, string>();

  for (const file of files) {
    const match = /^(\d{2})(?:-[^.]+)?\.(?:jpe?g|png|webp|avif)$/i.exec(file.name);
    if (file.isFile() && match) {
      images.set(match[1], `/${directory}/${encodeURIComponent(file.name)}`);
    }
  }

  const posters = titles.flatMap((title, index) => {
    const src = images.get(String(index + 1).padStart(2, "0"));
    return src ? [{ title, src }] : [];
  });

  if (posters.length === 0) return null;

  return (
    <section className="products-care-posters" aria-labelledby="products-care-posters-heading">
      <h2 id="products-care-posters-heading">Infografik Perawatan Hewan</h2>
      <div className="products-care-grid">
        {posters.map(({ title, src }) => (
          <a className="products-care-poster" key={src} href={src} target="_blank" rel="noopener">
            <div className="products-care-poster-image">
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 560px) 86vw, (max-width: 980px) 43vw, (max-width: 1675px) 29vw, 480px"
              />
            </div>
            <span>{title}</span>
            <span className="sr-only"> (buka gambar ukuran penuh di tab baru)</span>
          </a>
        ))}
      </div>
    </section>
  );
}

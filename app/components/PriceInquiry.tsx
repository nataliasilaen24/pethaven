import { whatsappUrl } from "../store-contact";

export default function PriceInquiry({ name }: { name: string }) {
  return (
    <a
      className="price-inquiry"
      href={whatsappUrl(`Halo PetHaven, berapa harga ${name} saat ini?`)}
      aria-label={`Tanyakan harga ${name} lewat WhatsApp`}
      target="_blank"
      rel="noopener noreferrer"
    >
      Tanyakan harga
    </a>
  );
}

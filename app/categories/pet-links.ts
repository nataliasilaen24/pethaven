import { whatsappUrl } from "../store-contact";

export function petSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function petContactUrl(name: string) {
  return whatsappUrl(`Halo PetHaven, saya ingin bertanya tentang ${name}.`);
}

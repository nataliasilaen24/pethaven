export const storeEmail = "hello@pethaven.com";
export const storeAddress = "Jl. PetHaven No. 123, Jakarta";
const whatsappNumber = "6281234567890";

export function whatsappUrl(message?: string) {
  const url = "https://wa.me/" + whatsappNumber;
  return message ? url + "?text=" + encodeURIComponent(message) : url;
}

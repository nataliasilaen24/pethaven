"use client";

import { storeEmail, whatsappUrl } from "../store-contact";
import type { FormEvent } from "react";
import ContactIcon from "./ContactIcon";

export default function ContactForm() {
  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = event.currentTarget.querySelector<HTMLInputElement>('input[name="email"]');
    const button = (event.nativeEvent as SubmitEvent).submitter;
    if (button instanceof HTMLButtonElement && button.value === "whatsapp") {
      window.location.href = whatsappUrl(`Halo PetHaven, saya ${data.get("name")}.\n\n${data.get("message")}`);
      return;
    }
    if (email && !email.value.trim()) {
      email.setCustomValidity("Isi alamat email untuk melanjutkan lewat email.");
      email.reportValidity();
      email.setCustomValidity("");
      return;
    }
    const subject = encodeURIComponent("Pesan untuk PetHaven");
    const body = encodeURIComponent(
      `Nama: ${data.get("name")}\r\nEmail: ${data.get("email")}\r\n\r\n${data.get("message")}`,
    );
    window.location.href = `mailto:${storeEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={prepareMessage}>
      <div className="contact-form-fields">
        <label>
          Nama Lengkap <b aria-hidden="true">*</b>
          <input name="name" autoComplete="name" placeholder="Masukkan nama Anda" required />
        </label>
        <label>
          Email (opsional untuk WhatsApp)
          <input name="email" type="email" autoComplete="email" placeholder="Masukkan email Anda" />
        </label>
      </div>
      <label>
        Pesan <b aria-hidden="true">*</b>
        <textarea name="message" placeholder="Tulis pesan Anda di sini..." required />
      </label>
      <div className="contact-form-actions">
        <button type="submit"><ContactIcon name="mail" /> Buka Email</button>
        <button type="submit" value="whatsapp"><ContactIcon name="whatsapp" /> Buka WhatsApp</button>
        <p>Periksa pesan lalu tekan Kirim di aplikasi yang Anda pilih.</p>
      </div>
    </form>
  );
}

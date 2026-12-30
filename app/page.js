"use client";

import { useEffect, useRef, useState } from "react";
import { services, faqs, marqueeWords } from "../lib/data";

const icons = {
  book: (<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z" /><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" /></>),
  slides: (<><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M12 17v3M8 21h8M7 13l3-3 2.5 2.5L16 9" /></>),
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  chart: <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
};

function isoDate(d) {
  return d.toISOString().slice(0, 10);
}

export default function Home() {
  const [form, setForm] = useState({
    nama: "",
    jenjang: "Kuliah (S1)",
    layanan: services[0].name,
    deadline: "",
    jumlah: "10",
    format: "Word (.docx)",
    detail: "",
  });
  const [openFaq, setOpenFaq] = useState(0);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => {
    const def = new Date();
    def.setDate(def.getDate() + 3);
    setForm((f) => (f.deadline ? f : { ...f, deadline: isoDate(def) }));
  }, []);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const minDate = isoDate(new Date());

  function showToast(text) {
    setToast(text);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 3200);
  }

  function pickService(name) {
    setForm((f) => ({ ...f, layanan: name }));
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
    showToast(`Layanan \u201c${name}\u201d dipilih, tinggal lengkapi formnya.`);
  }

  let deadlineTxt = "Belum dipilih";
  let sisaTxt = "-";
  let urg = "Santai";
  let urgClass = "santai";
  if (form.deadline) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dl = new Date(form.deadline + "T00:00:00");
    const days = Math.round((dl - today) / 86400000);
    deadlineTxt = dl.toLocaleDateString("id-ID", {
      weekday: "long", day: "numeric", month: "long", year: "numeric",
    });
    if (days < 0) { sisaTxt = "Sudah lewat"; urg = "Lewat deadline"; urgClass = "mepet"; }
    else if (days === 0) { sisaTxt = "Hari ini"; urg = "Express"; urgClass = "mepet"; }
    else if (days === 1) { sisaTxt = "Besok (1 hari)"; urg = "Mepet"; urgClass = "mepet"; }
    else if (days <= 3) { sisaTxt = days + " hari lagi"; urg = "Sedang"; urgClass = "sedang"; }
    else { sisaTxt = days + " hari lagi"; }
  }

  const msg =
    "Halo Admin TUGASIN! Saya mau order jasa tugas.\n\n" +
    "Nama: " + (form.nama.trim() || "(nama kamu)") + "\n" +
    "Jenjang: " + form.jenjang + "\n" +
    "Layanan: " + form.layanan + "\n" +
    "Deadline: " + deadlineTxt + "\n" +
    "Jumlah: " + (form.jumlah || "-") + " halaman/slide\n" +
    "Format hasil: " + form.format + "\n" +
    "Detail tugas: " + (form.detail.trim() || "(jelaskan detail tugasmu di sini)") + "\n\n" +
    "Mohon info estimasi pengerjaannya ya. Terima kasih!";

  async function copyMsg() {
    try {
      await navigator.clipboard.writeText(msg);
      showToast("Pesan order tersalin, tinggal tempel ke chat admin TUGASIN.");
    } catch {
      showToast("Gagal menyalin otomatis, salin manual dari kotak pratinjau di atas.");
    }
  }

  const serviceCards = (
    <div className="cards">
      {services.map((s) => (
        <article className="card" key={s.name}>
          <span className="icon">
            <svg viewBox="0 0 24 24">{icons[s.icon]}</svg>
          </span>
          <h3>{s.name}</h3>
          <p>{s.desc}</p>
          <div className="tags">
            {s.tags.map((t) => <span key={t}>{t}</span>)}
          </div>
          <button className="pick" type="button" onClick={() => pickService(s.name)}>
            Pilih layanan ini{" "}
            <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </article>
      ))}
    </div>
  );

  const marqueeSeq = marqueeWords.flatMap((w) => [
    <span key={w}>{w}</span>,
    <span className="sep" key={w + "-sep"}>✦</span>,
  ]);
  const marquee = (
    <div className="marquee-track">
      {[0, 1, 2, 3].map((n) => (
        <span key={n} style={{ display: "contents" }}>{marqueeSeq}</span>
      ))}
    </div>
  );

  const faqList = (
    <div className="faq">
      {faqs.map(([q, a], i) => (
        <div className={"faq-item" + (openFaq === i ? " open" : "")} key={q}>
          <button
            className="faq-q"
            type="button"
            aria-expanded={openFaq === i}
            onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
          >
            {q}
            <span className="chev">
              <svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>
            </span>
          </button>
          <div className="faq-a">{a}</div>
        </div>
      ))}
    </div>
  );

  const layananOptions = (
    <select id="fLayanan" value={form.layanan} onChange={set("layanan")}>
      {services.map((s) => <option key={s.name}>{s.name}</option>)}
      <option>Lainnya (jelaskan di detail)</option>
    </select>
  );

  return (
    <>
      <header>
        <div className="wrap nav">
          <a className="brand" href="#atas" aria-label="TUGASIN, kembali ke atas">
            <img src="/logo.png" alt="Logo TUGASIN" width="640" height="640" />
            <span><b>TUGASIN</b><small>#1 Jasa Terpercaya</small></span>
          </a>
          <nav className="nav-links" aria-label="Navigasi utama">
            <a href="#layanan">Layanan</a>
            <a href="#cara-order">Cara Order</a>
            <a href="#kenapa">Kenapa Kami</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="btn" href="https://wa.me/62895622362595?text=Halo%20Admin%20TUGASIN!%20Saya%20mau%20order%20jasa%20tugas." target="_blank" rel="noopener">Pesan Sekarang</a>
        </div>
      </header>

      <main id="atas">
  
        <div className="hero">
          <div className="wrap hero-grid">
            <div>
              <span className="badge"><span className="star">★</span> #1 Jasa Terpercaya · Berbasis di Purwokerto</span>
              <h1>Tugas numpuk?<br /><span className="hl">Tugasin</span> aja.</h1>
              <p className="hero-sub">Jasa tugas dan joki tugas di Purwokerto, buka 24 jam.</p>
              <p className="sub">TUGASIN berbasis di <strong>Purwokerto</strong> dan melayani area <strong>Purwokerto &amp; sekitarnya</strong>. Tugas akhir &amp; akademik, olah data, coding &amp; sistem, sampai paket kampus, dibantu tim profesional dengan harga terjangkau dan pengerjaan cepat. Kamu cukup kirim brief-nya, sisanya biar kami yang urus.</p>
              <div className="hero-cta">
                <a className="btn wa" href="https://wa.me/62895622362595?text=Halo%20Admin%20TUGASIN!%20Saya%20mau%20order%20jasa%20tugas." target="_blank" rel="noopener">Chat Admin &amp; Order
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </a>
                <a className="btn ghost" href="#order">Isi Form Order</a>
                <a className="btn ghost" href="https://whatsapp.com/channel/0029VbDjIsvFsn0Wf3q7gf45" target="_blank" rel="noopener">Ikuti Saluran WhatsApp</a>
              </div>
              <div className="status-strip">
                <span className="open-status"><span className="pulse" aria-hidden="true"></span>Sedang buka · Buka 24 jam</span>
                <span className="estimate">Estimasi: Fleksibel / Sesuai Deadline</span>
                <span className="estimate">Basis: Purwokerto, melayani Purwokerto &amp; sekitarnya</span>
              </div>
              <div className="trust-row">
                <span><svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>Semua Tugas</span>
                <span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>Terjangkau</span>
                <span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>Cepat</span>
                <span><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="m9 15 6-6M15 9h.01M9 15h.01"/></svg>Profesional</span>
              </div>
            </div>
            <div className="hero-visual">
              <div className="arch">
                <img src="/logo.png" width="640" height="640" fetchpriority="high" alt="Maskot beruang TUGASIN memakai toga wisuda sambil membaca buku" />
              </div>
              <div className="float-chip chip-1">
                <span className="dot"><svg viewBox="0 0 24 24"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/></svg></span>
                <span>Deadline mepet?<small>Bisa express, chat dulu aja</small></span>
              </div>
              <div className="float-chip chip-2">
                <span className="dot"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="m9 12 2 2 4-4"/></svg></span>
                <span>Privasi aman<small>Data &amp; tugasmu rahasia</small></span>
              </div>
            </div>
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          {marquee}
        </div>

  
        <section id="layanan">
          <div className="wrap">
            <div className="sec-head">
              <span className="kicker">Menu Layanan</span>
              <h2>Apa pun tugasnya, ada yang bisa bantu</h2>
              <p>Butuh joki tugas di Purwokerto atau sekadar bantu tugas kuliah yang deadline-nya mepet? TUGASIN adalah jasa pengerjaan tugas untuk area Purwokerto dan sekitarnya, buka 24 jam dengan estimasi fleksibel sesuai deadline. Klik “Pilih layanan ini” untuk langsung mengisi form order, atau chat admin untuk tanya-tanya dulu.</p>
            </div>
            {serviceCards}
          </div>
        </section>

  
        <section className="steps-sec" id="cara-order">
          <div className="wrap">
            <div className="sec-head center">
              <span className="kicker">Cara Order</span>
              <h2>Empat langkah, beres</h2>
              <p>Prosesnya dibuat sesederhana mungkin, dari kirim brief sampai file jadi di tanganmu.</p>
            </div>
            <div className="steps">
              <div className="step"><span className="num">1</span><h3>Kirim brief</h3><p>Ceritakan tugasmu: jenis, topik, format, dan deadline. Makin detail brief-nya, makin pas hasilnya.</p></div>
              <div className="step"><span className="num">2</span><h3>Dapat estimasi</h3><p>Estimasi pengerjaan fleksibel mengikuti deadline kamu, admin mengonfirmasi detailnya setelah brief masuk.</p></div>
              <div className="step"><span className="num">3</span><h3>Proses pengerjaan</h3><p>Tugasmu dikerjakan tim sesuai bidangnya. Kamu bisa tanya progres kapan pun selama pengerjaan.</p></div>
              <div className="step"><span className="num">4</span><h3>Terima &amp; revisi</h3><p>File dikirim sebelum deadline. Ada yang kurang sesuai brief? Minta revisi, kami perbaiki.</p></div>
            </div>
          </div>
        </section>

  
        <section id="kenapa">
          <div className="wrap why-grid">
            <div className="why-visual">
              <div className="ring"><img src="/logo.png" width="640" height="640" loading="lazy" alt="Logo TUGASIN dengan maskot beruang berkacamata" /></div>
            </div>
            <div>
              <span className="kicker">Kenapa Tugasin</span>
              <h2 style={{fontSize: "clamp(2rem,4.4vw,2.9rem)", fontWeight: "800"}}>Dikerjakan serius,<br />harganya tetap bersahabat</h2>
              <div className="why-list">
                <div className="why-item">
                  <span className="check"><svg viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></svg></span>
                  <div><h3>Harga terjangkau, estimasi fleksibel</h3><p>Estimasi pengerjaan fleksibel dan menyesuaikan deadline, sampaikan kebutuhanmu, admin bantu atur waktunya.</p></div>
                </div>
                <div className="why-item">
                  <span className="check"><svg viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></svg></span>
                  <div><h3>Deadline jelas, pengerjaan cepat</h3><p>Waktu selesai disepakati sebelum mulai. Butuh lebih cepat? Opsi express tersedia.</p></div>
                </div>
                <div className="why-item">
                  <span className="check"><svg viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></svg></span>
                  <div><h3>Revisi sesuai brief</h3><p>Hasil belum sesuai arahan awal? Sampaikan catatannya, kami revisi sampai sesuai.</p></div>
                </div>
                <div className="why-item">
                  <span className="check"><svg viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></svg></span>
                  <div><h3>Privasi terjaga</h3><p>Identitas dan detail tugasmu hanya dipakai untuk pengerjaan, tidak dibagikan ke siapa pun.</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

  
        <section className="order-sec" id="order">
          <div className="wrap">
            <div className="sec-head">
              <span className="kicker">Form Order</span>
              <h2>Ceritakan tugasmu, kami siapkan pesannya</h2>
              <p>Isi form di bawah, ringkasan dan pesan order tersusun otomatis, lalu kirim langsung ke WhatsApp admin atau salin pesannya. Sedang buka, buka 24 jam, estimasi fleksibel sesuai deadline.</p>
            </div>
            <div className="order-grid">
              <form className="panel" id="orderForm" autoComplete="off">
                <h3>Detail tugas</h3>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="fNama">Nama kamu</label>
                    <input id="fNama" type="text" placeholder="cth. Zahra" value={form.nama} onChange={set("nama")} />
                  </div>
                  <div className="field">
                    <label htmlFor="fJenjang">Jenjang</label>
                    <select id="fJenjang" value={form.jenjang} onChange={set("jenjang")}>
                      <option>SMA / SMK</option>
                      <option>Kuliah (S1)</option>
                      <option>Pascasarjana (S2/S3)</option>
                      <option>Umum / Kerja</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="fLayanan">Jenis layanan</label>
                    {layananOptions}
                  </div>
                  <div className="field">
                    <label htmlFor="fDeadline">Deadline</label>
                    <input id="fDeadline" type="date" min={minDate} value={form.deadline} onChange={set("deadline")} />
                  </div>
                  <div className="field">
                    <label htmlFor="fJumlah">Jumlah halaman / slide</label>
                    <input id="fJumlah" type="number" min="1" max="500" value={form.jumlah} onChange={set("jumlah")} />
                  </div>
                  <div className="field">
                    <label htmlFor="fFormat">Format hasil</label>
                    <select id="fFormat" value={form.format} onChange={set("format")}>
                      <option>Word (.docx)</option>
                      <option>PDF</option>
                      <option>PowerPoint (.pptx)</option>
                      <option>Excel (.xlsx)</option>
                      <option>Lainnya / menyesuaikan</option>
                    </select>
                  </div>
                  <div className="field full">
                    <label htmlFor="fDetail">Detail tugas</label>
                    <textarea id="fDetail" placeholder="cth. Makalah tentang ekonomi digital, format kampus, minimal 10 referensi jurnal 5 tahun terakhir…" value={form.detail} onChange={set("detail")}></textarea>
                  </div>
                </div>
              </form>

              <div className="panel">
                <h3>Ringkasan order</h3>
                <dl className="summary-rows">
                  <div><dt>Layanan</dt><dd>{form.layanan}</dd></div>
                  <div><dt>Deadline</dt><dd>{deadlineTxt}</dd></div>
                  <div><dt>Sisa waktu</dt><dd>{sisaTxt}</dd></div>
                  <div><dt>Tingkat urgensi</dt><dd><span className={"urgency " + urgClass}>{urg}</span></dd></div>
                  <div><dt>Estimasi</dt><dd>Fleksibel / Sesuai Deadline</dd></div>
                  <div><dt>Status</dt><dd>Sedang buka · Buka 24 jam</dd></div>
                  <div><dt>Admin WhatsApp</dt><dd>+62 895-6223-62595</dd></div>
                </dl>
                <div className="msg-preview" aria-live="polite">{msg}</div>
                <div className="order-actions">
                  <a className="btn wa" href={"https://wa.me/62895622362595?text=" + encodeURIComponent(msg)} target="_blank" rel="noopener">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5z"/></svg>
                    Kirim via WhatsApp
                  </a>
                  <button className="btn ghost" type="button" onClick={copyMsg}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                    Salin Pesan Order
                  </button>
                </div>
                <p className="note">Tombol WhatsApp membuka chat admin +62 895-6223-62595 dengan pesan order yang sudah terisi otomatis.</p>
              </div>
            </div>
          </div>
        </section>

  
        <section id="faq">
          <div className="wrap">
            <div className="sec-head center">
              <span className="kicker">FAQ</span>
              <h2>Sering ditanyakan</h2>
            </div>
            {faqList}
          </div>
        </section>

  
        <section style={{paddingTop: "0"}}>
          <div className="wrap">
            <div className="cta">
              <h2>Deadline makin dekat?<br />Jangan panik sendirian.</h2>
              <p>Kirim brief tugasmu sekarang, estimasi pengerjaannya fleksibel sesuai deadline, dan admin buka 24 jam. Tanya-tanya dulu juga boleh.</p>
              <div className="cta-actions">
                <a className="btn wa" href="https://wa.me/62895622362595?text=Halo%20Admin%20TUGASIN!%20Saya%20mau%20order%20jasa%20tugas." target="_blank" rel="noopener">Chat Admin via WhatsApp</a>
                <a className="btn ghost" href="#order">Isi Form Order</a>
                <a className="btn ghost" href="https://whatsapp.com/channel/0029VbDjIsvFsn0Wf3q7gf45" target="_blank" rel="noopener">Ikuti Saluran WhatsApp</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <a className="brand" href="#atas">
            <img src="/logo.png" alt="Logo TUGASIN" width="640" height="640" />
            <span><b>TUGASIN</b><small>#1 Jasa Terpercaya</small></span>
          </a>
          <nav aria-label="Navigasi footer">
            <a href="#layanan">Layanan</a>
            <a href="#cara-order">Cara Order</a>
            <a href="#kenapa">Kenapa Kami</a>
            <a href="#faq">FAQ</a>
            <a href="#order">Order</a>
          </nav>
          <small className="contact">Berbasis di Purwokerto · Melayani area Purwokerto &amp; sekitarnya · Admin WhatsApp: <a href="https://wa.me/62895622362595?text=Halo%20Admin%20TUGASIN!%20Saya%20mau%20order%20jasa%20tugas." target="_blank" rel="noopener">+62 895-6223-62595</a> · Sedang buka · Buka 24 jam · <a href="https://whatsapp.com/channel/0029VbDjIsvFsn0Wf3q7gf45" target="_blank" rel="noopener">Ikuti Saluran WhatsApp</a></small>
          <small>© {new Date().getFullYear()} TUGASIN Purwokerto, Semua Tugas · Terjangkau · Cepat · Profesional</small>
        </div>
      </footer>

      <div className={"toast" + (toast ? " show" : "")} role="status">{toast}</div>
    </>
  );
}

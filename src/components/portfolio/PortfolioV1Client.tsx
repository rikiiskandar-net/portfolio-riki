'use client';

import { useEffect, useRef, useState } from 'react';
import type { Project, SiteSettings } from '@/types/database';

interface PortfolioV1ClientProps {
  settings: SiteSettings;
  projects: Project[];
}

const GALLERY_ITEMS = [
  { caption: 'Workspace', bg: 'linear-gradient(135deg, #4285f4, #1a73e8)' },
  { caption: 'Ngopi', bg: 'linear-gradient(135deg, #ea4335, #c5221f)' },
  { caption: 'Event', bg: 'linear-gradient(135deg, #fbbc04, #f29900)' },
  { caption: 'Perjalanan', bg: 'linear-gradient(135deg, #34a853, #1e8e3e)' },
  { caption: 'Sketsa', bg: 'linear-gradient(135deg, #6366f1, #4f46e5)' },
  { caption: 'Tim', bg: 'linear-gradient(135deg, #ec4899, #db2777)' },
  { caption: 'Hobi', bg: 'linear-gradient(135deg, #14b8a6, #0d9488)' },
  { caption: 'Sunyi', bg: 'linear-gradient(135deg, #64748b, #475569)' },
];

const SKILLS = [
  { name: 'HTML & CSS', level: 95, color: '#4285f4', abbr: 'H' },
  { name: 'JavaScript', level: 90, color: '#fbbc04', abbr: 'JS' },
  { name: 'UI/UX Design', level: 85, color: '#ea4335', abbr: 'Ui' },
  { name: 'React / Next.js', level: 80, color: '#34a853', abbr: 'R' },
  { name: 'Supabase & Backend', level: 70, color: '#4285f4', abbr: 'Sb' },
];

const EXPERIENCES = [
  { role: 'Senior Frontend Developer', place: 'Studio Contoh', period: '2024 — sekarang', desc: 'Memimpin desain sistem dan performa web untuk klien nasional.', color: '#4285f4' },
  { role: 'Frontend Developer', place: 'Startup Contoh', period: '2022 — 2024', desc: 'Membangun dashboard dan produk consumer dari nol.', color: '#ea4335' },
  { role: 'Freelance Designer', place: 'Mandiri', period: '2020 — 2022', desc: 'Desain dan landing page untuk UMKM dan kreator.', color: '#fbbc04' },
];

const STATS = [
  { value: '40+', label: 'Project selesai' },
  { value: '5th', label: 'Pengalaman' },
  { value: '25+', label: 'Klien puas' },
  { value: '12', label: 'Penghargaan' },
];

const DEFAULT_PROJECTS = [
  { title: 'Warung Digital', subtitle: 'Toko online UMKM', desc: 'Platform jualan dengan checkout satu halaman yang menaikkan konversi pemilik warung.', tags: ['Next.js', 'Supabase'], color: '#4285f4' },
  { title: 'Kopi Kita', subtitle: 'Aplikasi pesan kopi', desc: 'Pesan dari meja tanpa antre. Desain fokus pada satu tangan.', tags: ['UI/UX', 'Mobile'], color: '#ea4335' },
  { title: 'Dashboard Rapi', subtitle: 'Analitik internal', desc: 'Dashboard yang mengubah data berantakan jadi keputusan cepat.', tags: ['React', 'Chart'], color: '#fbbc04' },
  { title: 'Kelas Online', subtitle: 'Platform belajar', desc: 'Video, kuis, dan sertifikat dalam satu alur belajar yang halus.', tags: ['Web App'], color: '#34a853' },
];

export function PortfolioV1Client({ settings, projects }: PortfolioV1ClientProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [clock, setClock] = useState('--:--');
  const [greetText, setGreetText] = useState('');
  const [modalContent, setModalContent] = useState<{ title: string; body: string } | null>(null);
  const [formStatus, setFormStatus] = useState('');
  const marqueeRef = useRef<HTMLDivElement>(null);

  const firstName = settings.owner_name.split(' ')[0] || 'Riki';

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      setTheme('dark');
      document.documentElement.dataset.theme = 'dark';
    }
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Jakarta',
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const h = new Date().getHours();
    const msg =
      h < 11
        ? `Selamat pagi! Aku ${firstName}. Yuk ngobrol sambil ngopi.`
        : h < 15
        ? `Selamat siang! Aku ${firstName}. Lagi cari partner kerja?`
        : h < 18
        ? `Selamat sore! Aku ${firstName}. Mampir dulu, lihat-lihat karyaku.`
        : `Selamat malam! Aku ${firstName}. Kamu begadang juga, ya?`;

    let i = 0;
    setGreetText('');
    const iv = setInterval(() => {
      i++;
      setGreetText(msg.slice(0, i));
      if (i >= msg.length) clearInterval(iv);
    }, 28);
    return () => clearInterval(iv);
  }, [firstName]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  }

  function scrollMarquee(dir: number) {
    if (!marqueeRef.current) return;
    marqueeRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  }

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormStatus('Mengirim...');
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(fd.get('name') ?? ''),
          email: String(fd.get('email') ?? ''),
          subject: 'Pesan dari Portfolio',
          message: String(fd.get('message') ?? ''),
        }),
      });
      if (!res.ok) {
        setFormStatus('Gagal mengirim. Coba lagi.');
        return;
      }
      setFormStatus('Pesan terkirim! Terima kasih.');
      e.currentTarget.reset();
    } catch {
      setFormStatus('Terjadi kesalahan jaringan.');
    }
  }

  const displayProjects =
    projects.length > 0
      ? projects.map((p, idx) => ({
          title: p.title,
          subtitle: p.category,
          desc: p.summary,
          tags: p.tech_stack,
          color: ['#4285f4', '#ea4335', '#fbbc04', '#34a853'][idx % 4],
        }))
      : DEFAULT_PROJECTS;

  const socials = [
    { name: 'GitHub', username: '@rikiiskandar-net', followers: 'Repo', url: settings.github_url || 'https://github.com/rikiiskandar-net', color: '#111111' },
    { name: 'Instagram', username: '@riki.iskandar', followers: '12.8K', url: 'https://instagram.com/', color: '#e1306c' },
    { name: 'X', username: '@rikiiskandar', followers: '8.9K', url: settings.x_url || 'https://x.com/', color: '#111111' },
    { name: 'LinkedIn', username: settings.owner_name, followers: 'Connect', url: settings.linkedin_url || 'https://linkedin.com/', color: '#0A66C2' },
  ];

  return (
    <>
      <div className="wallpaper" aria-hidden="true">
        <i className="blob b1" />
        <i className="blob b2" />
        <i className="blob b3" />
        <i className="blob b4" />
      </div>

      {/* MENU BAR */}
      <header className="menubar" id="menubar">
        <div className="menubar-left">
          <button
            className="mb-logo"
            type="button"
            onClick={() =>
              setModalContent({
                title: 'Tentang Situs Ini',
                body: `${settings.owner_name} — ${settings.headline}. Dibangun dengan Next.js, TypeScript, dan Supabase.`,
              })
            }
            aria-label="Tentang situs ini"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="8" cy="8" r="5" fill="#4285f4" />
              <circle cx="16" cy="8" r="5" fill="#ea4335" />
              <circle cx="8" cy="16" r="5" fill="#fbbc04" />
              <circle cx="16" cy="16" r="5" fill="#34a853" />
            </svg>
          </button>
          <strong className="mb-name">{settings.owner_name}</strong>
          <nav className="mb-nav" aria-label="Navigasi utama">
            <a href="#galeri">Galeri</a>
            <a href="#skill">Skill</a>
            <a href="#project">Project</a>
            <a href="#social">Social</a>
            <a href="#kontak">Kontak</a>
          </nav>
        </div>
        <div className="menubar-right">
          <span className="mb-item" aria-label="Jam lokal Jakarta">
            {clock}
          </span>
          <button
            className="mb-item mb-btn"
            type="button"
            onClick={toggleTheme}
            aria-label="Ganti tema terang atau gelap"
          >
            <svg className="i-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg className="i-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero wrap" id="hero">
          <div className="hero-copy">
            <p className="status-pill">
              <i className="dot" />
              <span>Available for work</span>
            </p>
            <h1 className="hero-title">
              <span className="ht-line">Halo,</span>
              <span className="ht-line">aku {firstName}.</span>
              <span className="ht-line ht-soft">{settings.headline}</span>
            </h1>
            <div className="chat" aria-live="polite">
              <div className="bubble bubble-in">
                <span>{greetText}</span>
                <i className="caret" />
              </div>
            </div>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#kontak">
                Ajak ngobrol
              </a>
              <a className="btn btn-ghost" href="#project">
                Lihat karya
              </a>
            </div>
          </div>

          <div className="hero-photo">
            <div className="photo-glow" aria-hidden="true" />
            <img
              src="/assets/hero-placeholder.svg"
              alt={`Foto ${settings.owner_name}`}
              width={640}
              height={800}
            />
            <div className="float-chip fc-1">
              <span className="fc-ic" style={{ background: 'var(--g-blue)' }} />
              <b>Frontend</b>
            </div>
            <div className="float-chip fc-2">
              <span className="fc-ic" style={{ background: 'var(--g-green)' }} />
              <b>UI/UX</b>
            </div>
            <div className="float-chip fc-3">
              <span className="fc-ic" style={{ background: 'var(--g-yellow)' }} />
              <b>{settings.location ?? 'Indonesia'}</b>
            </div>
          </div>
        </section>

        {/* GALERI */}
        <section className="section gallery" id="galeri" aria-label="Galeri foto">
          <div className="wrap section-head">
            <h2>Di balik layar</h2>
            <p>Potongan keseharian, tempat kerja, dan hal yang bikin aku jalan terus.</p>
          </div>
          <div className="marquee" ref={marqueeRef} tabIndex={0}>
            <div className="marquee-track" style={{ display: 'flex', gap: '16px', padding: '8px 24px', overflowX: 'auto' }}>
              {GALLERY_ITEMS.map((item) => (
                <div
                  key={item.caption}
                  className="m-card"
                  style={{
                    minWidth: '240px',
                    height: '300px',
                    borderRadius: '20px',
                    background: item.bg,
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: '16px',
                    color: '#fff',
                    fontWeight: 600,
                  }}
                >
                  <span>{item.caption}</span>
                </div>
              ))}
            </div>
            <button className="m-arrow m-prev" type="button" onClick={() => scrollMarquee(-1)} aria-label="Geser ke kiri">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button className="m-arrow m-next" type="button" onClick={() => scrollMarquee(1)} aria-label="Geser ke kanan">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </section>

        {/* SKILL & PENGALAMAN */}
        <section className="section wrap" id="skill">
          <div className="section-head">
            <h2>Skill dan perjalanan</h2>
            <p>Yang aku kuasai, dan di mana aku mengasahnya.</p>
          </div>
          <div className="bento">
            <div className="win skills-win">
              <div className="win-bar">
                <span className="tl"><i /><i /><i /></span>
                <span className="win-title">Skills.app</span>
              </div>
              <div className="win-body">
                {SKILLS.map((s) => (
                  <div key={s.name} style={{ marginBottom: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
                      <strong>{s.name}</strong>
                      <span>{s.level}%</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(128,128,128,0.18)', overflow: 'hidden' }}>
                      <div style={{ width: `${s.level}%`, height: '100%', background: s.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="win exp-win">
              <div className="win-bar">
                <span className="tl"><i /><i /><i /></span>
                <span className="win-title">Pengalaman</span>
              </div>
              <ol className="timeline">
                {EXPERIENCES.map((exp) => (
                  <li key={exp.role} style={{ marginBottom: '16px' }}>
                    <strong style={{ display: 'block', fontSize: '14px' }}>{exp.role}</strong>
                    <span style={{ fontSize: '12px', opacity: 0.7 }}>{exp.place} · {exp.period}</span>
                    <p style={{ fontSize: '13px', marginTop: '4px', opacity: 0.85 }}>{exp.desc}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="win stats-win" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', padding: '20px' }}>
              {STATS.map((st) => (
                <div key={st.label}>
                  <strong style={{ fontSize: '26px', display: 'block' }}>{st.value}</strong>
                  <span style={{ fontSize: '12px', opacity: 0.7 }}>{st.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECT */}
        <section className="section wrap" id="project">
          <div className="section-head">
            <h2>Karya pilihan</h2>
            <p>Klik sebuah jendela untuk membuka detailnya.</p>
          </div>
          <div className="project-grid">
            {displayProjects.map((p) => (
              <button
                key={p.title}
                type="button"
                className="win project-card"
                onClick={() => setModalContent({ title: p.title, body: p.desc })}
                style={{ textAlign: 'left', cursor: 'pointer' }}
              >
                <div className="win-bar">
                  <span className="tl"><i /><i /><i /></span>
                  <span className="win-title">{p.subtitle}</span>
                </div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '6px' }}>{p.title}</h3>
                  <p style={{ fontSize: '13px', opacity: 0.8, marginBottom: '12px' }}>{p.desc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {p.tags.map((t) => (
                      <span key={t} style={{ fontSize: '11px', padding: '3px 8px', borderRadius: '999px', background: 'rgba(128,128,128,0.14)' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* SOCIAL */}
        <section className="section wrap" id="social">
          <div className="section-head">
            <h2>Temui aku di sini</h2>
            <p>Ikuti keseharianku di platform favoritmu.</p>
          </div>
          <div className="social-row">
            {socials.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="win social-card" style={{ padding: '18px', display: 'block' }}>
                <strong style={{ fontSize: '15px', display: 'block' }}>{s.name}</strong>
                <span style={{ fontSize: '12px', opacity: 0.7 }}>{s.username}</span>
                <div style={{ marginTop: '10px', fontSize: '12px', fontWeight: 600, color: s.color }}>{s.followers}</div>
              </a>
            ))}
          </div>
        </section>

        {/* KONTAK */}
        <section className="section wrap" id="kontak">
          <div className="contact win">
            <div className="win-bar">
              <span className="tl"><i /><i /><i /></span>
              <span className="win-title">Pesan baru</span>
            </div>
            <div className="contact-body">
              <div className="contact-copy">
                <h2>Punya ide? Ayo bikin bareng.</h2>
                <p>Biasanya aku balas dalam 24 jam. Atau langsung kirim email.</p>
                <div className="contact-links">
                  <a className="btn btn-primary" href={`mailto:${settings.email}`}>
                    Kirim email
                  </a>
                </div>
              </div>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <label>
                  Nama
                  <input name="name" required placeholder="Nama kamu" />
                </label>
                <label>
                  Email
                  <input name="email" type="email" required placeholder="kamu@email.com" />
                </label>
                <label>
                  Pesan
                  <textarea name="message" rows={4} required placeholder="Ceritakan singkat idemu" />
                </label>
                <button className="btn btn-primary" type="submit">
                  Kirim pesan
                </button>
                {formStatus && <p className="form-note">{formStatus}</p>}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <small>
          &copy; 2026 {settings.owner_name}. Dibuat dengan penuh kopi.
        </small>
      </footer>

      {/* DOCK */}
      <nav className="dock" aria-label="Dock navigasi">
        <a className="dock-item" href="#hero" data-label="Beranda" aria-label="Beranda">
          <svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>
        </a>
        <a className="dock-item" href="#galeri" data-label="Galeri" aria-label="Galeri">
          <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="1.8" /><path d="M21 16l-5-5-8 9" /></svg>
        </a>
        <a className="dock-item" href="#skill" data-label="Skill" aria-label="Skill">
          <svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" /></svg>
        </a>
        <a className="dock-item" href="#project" data-label="Project" aria-label="Project">
          <svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="8" rx="2" /><rect x="3" y="13" width="8" height="8" rx="2" /><rect x="13" y="13" width="8" height="8" rx="2" /></svg>
        </a>
        <a className="dock-item" href="#social" data-label="Social" aria-label="Social">
          <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.3c1.9.8 3 2.7 3 5.7" /></svg>
        </a>
        <span className="dock-sep" aria-hidden="true" />
        <a className="dock-item" href="#kontak" data-label="Kontak" aria-label="Kontak">
          <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3.5 7l8.5 6 8.5-6" /></svg>
        </a>
      </nav>

      {/* MODAL */}
      {modalContent && (
        <div className="modal">
          <div className="modal-scrim" onClick={() => setModalContent(null)} />
          <div className="win modal-win" role="dialog" aria-modal="true">
            <div className="win-bar">
              <span className="tl">
                <button className="tl-red" type="button" onClick={() => setModalContent(null)} aria-label="Tutup" />
                <i className="tl-yellow" />
                <i className="tl-green" />
              </span>
              <span className="win-title">{modalContent.title}</span>
            </div>
            <div className="modal-body" style={{ padding: '24px' }}>
              <p>{modalContent.body}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

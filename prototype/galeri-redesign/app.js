/* Trial Manager · Galeri Interaktif 6 Layout × 8 Tema Light Mode */

const NAV_ITEMS = [
  { id: 'families', label: 'Families', ic: 'layout-grid', meta: String(SUMMARY.families) },
  { id: 'cockpit', label: 'Cockpit', ic: 'layers-subtract', meta: String(SUMMARY.conflicts) + '!', alert: true },
  { id: 'storage', label: 'Storage', ic: 'database', meta: SUMMARY.drivePct + '%' },
  { id: 'settings', label: 'Pengaturan', ic: 'settings', meta: '' }
];

function pipsHtml(used, max) {
  return `<span class="pips" aria-label="${used} dari ${max} slot terisi">${Array.from({ length: max }).map((_, i) =>
    `<i class="${i < used ? (used >= max ? 'full' : 'on') : ''}"></i>`).join('')}</span>`;
}

function getFilteredFamilies(st) {
  let arr = FAMILIES.slice();
  if (st.famFilter === 'available') arr = arr.filter(f => f.slotsUsed < f.slotsMax && f.status !== 'issue');
  else if (st.famFilter === 'issues') arr = arr.filter(f => f.status === 'issue');
  else if (st.famFilter === 'full') arr = arr.filter(f => f.slotsUsed >= f.slotsMax);
  if (st.q.trim()) {
    const q = st.q.toLowerCase();
    arr = arr.filter(f =>
      f.name.toLowerCase().includes(q) ||
      f.ownerEmail.toLowerCase().includes(q) ||
      f.members.some(m => m.email.toLowerCase().includes(q))
    );
  }
  return arr;
}

function getFilteredCockpit(st) {
  let arr = COCKPIT.slice();
  if (st.cpFilter === 'conflict') arr = arr.filter(a => a.conflict);
  else if (st.cpFilter === 'free') arr = arr.filter(a => a.tier === 'FREE');
  else if (st.cpFilter === 'cooldown') arr = arr.filter(a => a.cdTone === 'dn');
  if (st.q.trim()) {
    const q = st.q.toLowerCase();
    arr = arr.filter(a => a.email.toLowerCase().includes(q) || a.fam.toLowerCase().includes(q));
  }
  return arr;
}

function renderExpandDetail(f, st) {
  const revealed = st.revealedId === f.id;
  const em = revealed ? f.ownerEmail : f.ownerMasked;
  return `
    <div class="membox">
      <div class="cred">
        <span class="em mono">${em}</span>
        <span class="acts">
          <button type="button" class="btn xs out" data-act="reveal" data-id="${f.id}">${revealed ? 'Tutup' : 'Lihat'}</button>
          <button type="button" class="btn xs ton" data-act="copy" data-val="${f.ownerEmail}">Salin Email</button>
          <button type="button" class="btn xs out" data-act="copy" data-val="Sandi Family (${f.name})">Sandi</button>
        </span>
      </div>
      ${f.members.length ? `
        <div class="memlist">
          ${f.members.map(m => `
            <div class="memrow">
              <span class="em mono">${m.email}</span>
              ${m.cd ? `<span class="chip ${m.cdTone}">${m.cd}</span>` : `<span class="chip mu">${m.role}</span>`}
            </div>
          `).join('')}
        </div>
      ` : `<div class="mu" style="font-size:12.5px">Belum ada member — ${f.slotsMax - f.slotsUsed} slot kosong siap diisi.</div>`}
      <div style="display:flex;gap:8px;justify-content:space-between;align-items:center">
        <button type="button" class="btn sm ton" data-act="toast" data-val="Membuka formulir Tambah Member (${f.name})"><i class="ti ti-user-plus"></i>Tambah Member</button>
        <button type="button" class="btn sm out" data-act="sheet" data-sheet="actions"><i class="ti ti-dots"></i>Aksi</button>
      </div>
    </div>
  `;
}

function renderSearchAndFilters(st, mode) {
  const famFilters = [
    { k: 'all', l: 'Semua', c: 11 },
    { k: 'available', l: 'Tersedia', c: 8 },
    { k: 'issues', l: 'Bermasalah', c: 2, al: true },
    { k: 'full', l: 'Penuh', c: 3 }
  ];
  const cpFilters = [
    { k: 'all', l: 'Semua', c: 17 },
    { k: 'conflict', l: 'Konflik', c: 2, al: true },
    { k: 'free', l: 'Siap PRO', c: 5 },
    { k: 'cooldown', l: 'Cooldown', c: 1 }
  ];
  const list = mode === 'cockpit' ? cpFilters : famFilters;
  const cur = mode === 'cockpit' ? st.cpFilter : st.famFilter;
  const act = mode === 'cockpit' ? 'cpFilter' : 'famFilter';

  return `
    <div class="srow">
      <div class="sbox">
        <i class="ti ti-search" aria-hidden="true"></i>
        <input type="search" data-search="1" value="${st.q}" placeholder="${mode === 'cockpit' ? 'Cari email akun atau Family…' : 'Cari Family, email owner, atau member…'}" aria-label="Pencarian">
      </div>
      <button type="button" class="btn out sm" data-act="sheet" data-sheet="sort" style="min-height:40px">
        <i class="ti ti-adjustments-horizontal"></i><span>Urut</span>
      </button>
    </div>
    <div class="fbar" role="group" aria-label="Filter">
      ${list.map(f => `
        <button type="button" class="fchip ${f.al ? 'al' : ''}" data-act="${act}" data-val="${f.k}" aria-pressed="${cur === f.k}">
          ${f.l} <span class="num" style="opacity:.75">${f.c}</span>
        </button>
      `).join('')}
      ${mode === 'cockpit' ? `<button type="button" class="fchip" data-act="sheet" data-sheet="sort">+7 filter</button>` : ''}
    </div>
  `;
}

function renderCockpitContent(st, isDesktop) {
  if (st.empty) {
    return `
      <div class="empty">
        <i class="ti ti-layers-subtract big-ic" aria-hidden="true"></i>
        <h3>Belum ada akun Cockpit</h3>
        <p>Impor snapshot JSON dari Cockpit Tools untuk memantau konflik Family ganda dan status cooldown 12 bulan.</p>
        <button type="button" class="btn pri" data-act="toast" data-val="Membuka Impor Snapshot Cockpit"><i class="ti ti-upload"></i>Impor Snapshot Pertama</button>
      </div>
    `;
  }
  const rows = getFilteredCockpit(st);
  return `
    <div class="albar">
      <div class="left"><i class="ti ti-alert-triangle" style="font-size:18px;flex:none"></i><span><b>1 Konflik Ganda</b> di Fam 2 — 2 akun pribadi aktif berbagi 1 kuota.</span></div>
      <button type="button" class="btn xs out" data-act="cpFilter" data-val="conflict">Lihat</button>
    </div>
    ${renderSearchAndFilters(st, 'cockpit')}
    ${rows.length === 0 ? `
      <div class="empty">
        <h3>Tidak ada akun cocok</h3>
        <p>Ubah filter atau kata kunci pencarian.</p>
        <button type="button" class="btn out sm" data-act="reset">Reset Filter</button>
      </div>
    ` : (isDesktop ? `
      <div class="cp-tbl-wrap">
        <table class="cp-tbl">
          <thead><tr><th>Akun Email</th><th>Status &amp; Argon</th><th>Posisi Family</th><th>Cooldown 12 Bln</th><th class="r">Aksi</th></tr></thead>
          <tbody>
            ${rows.map(a => `
              <tr class="${a.conflict ? 'conf' : ''}">
                <td>
                  <div class="mono" style="font-weight:600">${a.email}</div>
                  ${a.conflict ? `<div class="dn" style="font-size:11.5px;font-weight:600;margin-top:2px">${a.conflict}</div>` : ''}
                </td>
                <td>
                  <span class="chip ${a.eligTone}">${a.elig}</span>
                  <span class="chip ${a.tier === 'PRO' ? 'ok' : 'acc'}" style="margin-left:4px">${a.tier}</span>
                  <div class="mu" style="font-size:11.5px;margin-top:3px">${a.argon}</div>
                </td>
                <td>
                  <div style="font-weight:600">${a.fam}</div>
                  ${a.days ? `<div class="mu num" style="font-size:11.5px">${a.days}</div>` : ''}
                </td>
                <td><span class="chip ${a.cdTone}">${a.cd}</span></td>
                <td class="r">
                  <button type="button" class="btn xs ${a.primaryCta ? 'pri' : 'out'}" data-act="toast" data-val="${a.cta}: ${a.email}">${a.cta}</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : `
      <div class="cp-cards">
        ${rows.map(a => `
          <article class="cp-card ${a.conflict ? 'conf' : ''}">
            <div class="cp-top">
              <div style="min-width:0">
                <div class="cp-em mono">${a.email}</div>
                <div class="cp-sub ${a.conflict ? 'dn' : ''}">${a.conflict || (a.fam + (a.days ? ' · ' + a.days : ''))}</div>
              </div>
              <span class="chip ${a.tier === 'PRO' ? 'ok' : 'acc'}">${a.tier}</span>
            </div>
            <div class="cp-chips">
              <span class="chip ${a.eligTone}">${a.elig}</span>
              <span class="chip ${a.cdTone}">${a.cd}</span>
              <span class="chip mu">${a.argon}</span>
            </div>
            <div class="cp-act">
              <button type="button" class="btn sm ${a.primaryCta ? 'pri' : 'out'}" data-act="toast" data-val="${a.cta}: ${a.email}">${a.cta}</button>
              <button type="button" class="btn sm out" aria-label="Riwayat ${a.email}" data-act="toast" data-val="Membuka Riwayat Cooldown: ${a.email}"><i class="ti ti-history"></i></button>
            </div>
          </article>
        `).join('')}
      </div>
    `)}
  `;
}

function renderStorageContent(st) {
  if (st.empty) {
    return `
      <div class="empty">
        <i class="ti ti-cloud big-ic" aria-hidden="true"></i>
        <h3>Belum ada akun Drive terhubung</h3>
        <p>Hubungkan akun Google Drive untuk memantau sisa penyimpanan pool secara otomatis.</p>
        <button type="button" class="btn pri" data-act="toast" data-val="Memulai koneksi Google Drive"><i class="ti ti-plus"></i>Hubungkan Google Drive</button>
      </div>
    `;
  }
  return `
    <section class="st-pool">
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px">
        <div>
          <div class="mu" style="font-size:12px">Total Pool Gabungan (11 Akun)</div>
          <div class="st-big">${SUMMARY.driveUsed} <span class="mu" style="font-size:13.5px;font-weight:500">/ ${SUMMARY.driveTotal}</span></div>
        </div>
        <span class="chip ok num">${SUMMARY.drivePct}% terpakai</span>
      </div>
      <div class="pbar"><span class="ok" style="width:7%"></span></div>
      <div style="display:flex;justify-content:space-between;font-size:12px" class="mu num">
        <span>Tersedia <b style="color:var(--ink)">${SUMMARY.driveAvail}</b></span>
        <span class="dn" style="font-weight:600">1 akun bermasalah (15 GB)</span>
      </div>
    </section>
    <div class="st-list">
      ${STORAGE.map(s => `
        <article class="st-item ${s.issue ? 'bad' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
            <div style="min-width:0">
              <div style="font-weight:700;font-size:14px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span>${s.name}</span>
                ${s.issue ? `<span class="chip dn">${s.issue}</span>` : ''}
              </div>
              <div class="mu mono" style="font-size:11.5px;margin-top:2px;overflow:hidden;text-overflow:ellipsis">${s.email} · ${s.fam}</div>
            </div>
            <span class="num ${s.tone}" style="font-weight:700;font-size:13px">${s.pct}%</span>
          </div>
          <div class="pbar"><span class="${s.tone}" style="width:${Math.max(s.pct, 4)}%"></span></div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px" class="mu">
            <span class="num">${s.used} / ${s.total} · ${s.synced}</span>
            <button type="button" class="btn xs out" data-act="toast" data-val="Menyinkronkan ${s.email}"><i class="ti ti-refresh"></i>Sync</button>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function renderRail(st) {
  return `
    <aside class="rail" aria-label="Navigasi desktop">
      <div class="rail-brand"><i class="ti ti-folders"></i><span>Trial Manager</span></div>
      <nav class="rail-nav">
        ${NAV_ITEMS.filter(n => n.id !== 'settings').map(n => `
          <button type="button" data-act="nav" data-val="${n.id}" ${st.page === n.id ? 'aria-current="page"' : ''}>
            <span><i class="ti ti-${n.ic}"></i>${n.label}</span>
            <span class="chip ${n.alert ? 'dn' : 'mu'} num">${n.meta}</span>
          </button>
        `).join('')}
      </nav>
      <div class="rail-ft">
        <div>${SUMMARY.syncedLabel}</div>
        <button type="button" class="btn sm out" data-act="sheet" data-sheet="settings"><i class="ti ti-settings"></i>Pengaturan &amp; PIN</button>
      </div>
    </aside>
  `;
}

function renderBottomNav(st, cls = 'bnav') {
  return `
    <nav class="${cls}" aria-label="Navigasi utama">
      ${NAV_ITEMS.map(n => `
        <button type="button" data-act="${n.id === 'settings' ? 'sheet' : 'nav'}" data-val="${n.id}" data-sheet="settings" ${st.page === n.id ? 'aria-current="page"' : ''}>
          <i class="ti ti-${n.ic}" aria-hidden="true"></i>
          ${n.alert ? `<span class="bdg">${SUMMARY.conflicts}</span>` : ''}
          <span>${n.label}</span>
        </button>
      `).join('')}
    </nav>
  `;
}

function renderSheet(st) {
  if (!st.sheet) return '';
  if (st.sheet === 'settings') {
    return `
      <div class="sh-bg" data-act="closeSheet">
        <div class="sh-card" data-stop="1">
          <div class="sh-grip"></div>
          <div class="sh-hd"><h3>Pengaturan &amp; Aksi Cepat</h3><button type="button" class="btn xs out" data-act="closeSheet">Tutup</button></div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="btn pri" data-act="toast" data-val="Menyinkronkan semua akun Google Drive…"><i class="ti ti-refresh"></i>Sync Semua Google Drive</button>
            <button type="button" class="btn out" data-act="toast" data-val="Membuka pengaturan PIN /connect"><i class="ti ti-key"></i>Atur PIN Koneksi Drive (/connect)</button>
            <button type="button" class="btn out" data-act="toast" data-val="Keluar dari sesi admin"><i class="ti ti-logout"></i>Keluar Akun Admin</button>
          </div>
        </div>
      </div>
    `;
  }
  if (st.sheet === 'actions') {
    return `
      <div class="sh-bg" data-act="closeSheet">
        <div class="sh-card" data-stop="1">
          <div class="sh-grip"></div>
          <div class="sh-hd"><h3>Aksi Family</h3><button type="button" class="btn xs out" data-act="closeSheet">Tutup</button></div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="btn out" data-act="toast" data-val="Membuka formulir Edit Family"><i class="ti ti-pencil"></i>Edit Family</button>
            <button type="button" class="btn out" data-act="toast" data-val="Menyinkronkan Drive Family ini"><i class="ti ti-refresh"></i>Sync Kuota Drive</button>
            <button type="button" class="btn out" data-act="toast" data-val="Menandai Family PRO Hilang (FREE)"><i class="ti ti-shield-exclamation"></i>Tandai PRO Hilang (FREE)</button>
            <div style="height:1px;background:var(--line);margin:4px 0"></div>
            <button type="button" class="btn out dn" data-act="toast" data-val="Konfirmasi Hapus Family (terpisah agar aman)"><i class="ti ti-trash"></i>Hapus Family</button>
          </div>
        </div>
      </div>
    `;
  }
  return `
    <div class="sh-bg" data-act="closeSheet">
      <div class="sh-card" data-stop="1">
        <div class="sh-grip"></div>
        <div class="sh-hd"><h3>Urutkan &amp; Opsi Tambahan</h3><button type="button" class="btn xs out" data-act="closeSheet">Tutup</button></div>
        <div class="sh-grid">
          <button type="button" class="sh-opt on" data-act="toast" data-val="Diurutkan: Terbaru Ditambah">Terbaru Ditambah</button>
          <button type="button" class="sh-opt" data-act="toast" data-val="Diurutkan: Masa Aktif Terdekat">Masa Aktif Terdekat</button>
          <button type="button" class="sh-opt" data-act="toast" data-val="Diurutkan: Storage Terkecil">Storage Terkecil</button>
          <button type="button" class="sh-opt" data-act="toast" data-val="Menampilkan Family Banned">Tampilkan Banned</button>
        </div>
        <button type="button" class="btn ton" data-act="toast" data-val="Menyinkronkan semua Google Drive…"><i class="ti ti-refresh"></i>Sync Semua Drive</button>
      </div>
    </div>
  `;
}

function pageHeading(page) {
  if (page === 'cockpit') return { t: 'Akun Cockpit', cta: 'Impor', ic: 'upload' };
  if (page === 'storage') return { t: 'Google Drive', cta: 'Sync Semua', ic: 'refresh' };
  return { t: 'Families', cta: 'Family Baru', ic: 'plus' };
}

/* ================================================================
   6 KERANGKA LAYOUT YANG BENAR-BENAR BERBEDA STRUKTUR
   ================================================================ */
const LAYOUTS = [
  {
    id: 'A', name: 'Daftar Ringkas', th: 'things', cls: 'LA has-rail',
    why: 'Tanpa kotak-kotak berat. Daftar baris ramping dipisah garis tipis 1px seperti Things 3 sehingga 4–5 Family langsung terlihat di layar pertama HP. Ketuk baris mana saja untuk membuka kredensial & member di tempat.',
    render(st, isDesk) {
      const hd = pageHeading(st.page);
      const fams = getFilteredFamilies(st);
      const body = st.page === 'cockpit' ? renderCockpitContent(st, isDesk)
        : st.page === 'storage' ? renderStorageContent(st)
        : st.empty ? `<div class="empty"><i class="ti ti-folders big-ic"></i><h3>Belum ada Family</h3><p>Tambahkan Family pertama untuk memantau slot, masa aktif, dan kuota Drive.</p><button type="button" class="btn pri" data-act="toast" data-val="Membuka Tambah Family"><i class="ti ti-plus"></i>Tambah Family</button></div>`
        : `
          ${renderSearchAndFilters(st, 'families')}
          <div class="a-list">
            ${fams.map(f => {
              const open = st.expId === f.id;
              return `
                <div class="a-row">
                  <button type="button" class="a-row-main" data-act="toggle" data-id="${f.id}">
                    <span class="a-dot ${f.issue ? 'dn' : (f.expiryTone === 'warn' ? 'warn' : (f.slotsUsed >= f.slotsMax ? 'mu' : ''))}"></span>
                    <div class="a-info">
                      <div class="a-title"><span>${f.name}</span>${f.issue ? `<span class="chip dn">${f.issue}</span>` : ''}</div>
                      <div class="a-sub num">${pipsHtml(f.slotsUsed, f.slotsMax)}<span>${f.slotsUsed}/${f.slotsMax} slot</span><span>·</span><span>${f.driveUsed}/${f.driveTotal}</span></div>
                    </div>
                    <div class="a-right">
                      <span class="chip ${f.expiryTone} num">${f.expiryShort}</span>
                      <i class="ti ti-chevron-${open ? 'up' : 'down'} mu" style="font-size:15px"></i>
                    </div>
                  </button>
                  ${open ? renderExpandDetail(f, st) : ''}
                </div>
              `;
            }).join('')}
          </div>
        `;
      return `
        <div class="scr">
          ${renderRail(st)}
          <div class="body-col">
            <header class="a-hd">
              <h1>${hd.t}</h1>
              <button type="button" class="btn pri sm" data-act="toast" data-val="Aksi: ${hd.cta}"><i class="ti ti-${hd.ic}"></i>${hd.cta}</button>
            </header>
            ${st.page === 'families' && !st.empty ? `<div class="a-meta num"><span><b>${SUMMARY.families}</b> Family</span><span><b>${SUMMARY.slotsAvailable}/${SUMMARY.slotsTotal}</b> slot kosong</span><span><b>${SUMMARY.members}</b> member</span><span class="dn"><b>${SUMMARY.conflicts}</b> konflik</span></div>` : ''}
            <div class="a-pad">${body}</div>
            <div class="grow"></div>
            ${renderBottomNav(st)}
          </div>
        </div>
      `;
    }
  },
  {
    id: 'B', name: 'Tumpuk Kartu Jawaban', th: 'wise', cls: 'LB has-rail',
    why: 'Pola kartu putih datar tanpa border di atas kanvas berwarna lembut (gaya Wise / Pasti Cuan). Kartu teratas menjawab kapasitas slot & Drive dalam satu pandangan; navigasi HP berupa pil gelap melayang di bawah.',
    render(st, isDesk) {
      const hd = pageHeading(st.page);
      const fams = getFilteredFamilies(st);
      const body = st.page === 'cockpit' ? renderCockpitContent(st, isDesk)
        : st.page === 'storage' ? renderStorageContent(st)
        : st.empty ? `<div class="b-hero"><div class="empty"><i class="ti ti-folders big-ic"></i><h3>Belum ada Family</h3><p>Tambahkan Family pertama untuk mulai mengelola slot dan kuota.</p><button type="button" class="btn pri" data-act="toast" data-val="Membuka Tambah Family"><i class="ti ti-plus"></i>Tambah Family</button></div></div>`
        : `
          <section class="b-hero">
            <div class="b-hero-top">
              <div>
                <div class="mu" style="font-size:12.5px">Slot tersedia sekarang</div>
                <div class="b-big num">${SUMMARY.slotsAvailable} <span class="mu" style="font-size:16px;font-weight:600">/ ${SUMMARY.slotsTotal}</span></div>
              </div>
              <div style="text-align:right;font-size:12px" class="mu num">
                <div><b style="color:var(--ink)">${SUMMARY.families}</b> Family · <b style="color:var(--ink)">${SUMMARY.members}</b> member</div>
                <div>Pool Drive <b style="color:var(--ink)">${SUMMARY.driveAvail}</b> sisa</div>
              </div>
            </div>
            <div class="b-acts">
              <button type="button" class="btn pri" data-act="toast" data-val="Membuka Tambah Family"><i class="ti ti-plus"></i>Family Baru</button>
              <button type="button" class="btn ton" data-act="toast" data-val="Menyinkronkan semua Drive…"><i class="ti ti-refresh"></i>Sync Drive</button>
            </div>
          </section>
          ${renderSearchAndFilters(st, 'families')}
          <div class="b-grid">
            ${fams.map(f => {
              const open = st.expId === f.id;
              return `
                <article class="b-card ${f.issue ? 'bad' : ''}">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                    <div style="min-width:0">
                      <h3 style="font-size:15.5px;font-weight:700">${f.name}</h3>
                      <div class="mu num" style="font-size:12px;margin-top:2px">Exp ${f.expiryDate} · ${f.driveUsed} / ${f.driveTotal}</div>
                    </div>
                    <span class="chip ${f.expiryTone} num">${f.expiryShort}</span>
                  </div>
                  ${f.issue ? `<div class="chip dn" style="align-self:flex-start"><i class="ti ti-alert-triangle"></i>${f.issue}</div>` : ''}
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
                    <div style="display:flex;align-items:center;gap:8px">${pipsHtml(f.slotsUsed, f.slotsMax)}<span class="num" style="font-size:12.5px;font-weight:600">${f.slotsUsed}/${f.slotsMax}</span></div>
                    <div style="display:flex;gap:6px">
                      <button type="button" class="btn xs out" data-act="copy" data-val="${f.ownerEmail}">Salin</button>
                      <button type="button" class="btn xs ton" data-act="toggle" data-id="${f.id}">${f.members.length} Member <i class="ti ti-chevron-${open ? 'up' : 'down'}"></i></button>
                    </div>
                  </div>
                  ${open ? renderExpandDetail(f, st) : ''}
                </article>
              `;
            }).join('')}
          </div>
        `;
      return `
        <div class="scr">
          ${renderRail(st)}
          <div class="body-col">
            <div class="b-wrap">
              <header class="b-hd">
                <h1>${hd.t}</h1>
                ${st.page !== 'families' ? `<button type="button" class="btn pri sm" data-act="toast" data-val="Aksi: ${hd.cta}"><i class="ti ti-${hd.ic}"></i>${hd.cta}</button>` : `<span class="mu" style="font-size:12px">${SUMMARY.syncedLabel}</span>`}
              </header>
              ${body}
            </div>
            <div class="grow"></div>
            ${renderBottomNav(st, 'fnav')}
          </div>
        </div>
      `;
    }
  },
  {
    id: 'C', name: 'Pita Atas Berwarna', th: 'monzo', cls: 'LC',
    why: 'Satu pita warna penuh di bagian atas memegang judul, ringkasan 3 angka kunci, dan tombol aksi utama — memberi jangkar visual kuat sambil menjaga ruang kerja kartu di bawah tetap putih bersih dan tenang.',
    render(st, isDesk) {
      const hd = pageHeading(st.page);
      const fams = getFilteredFamilies(st);
      const body = st.page === 'cockpit' ? renderCockpitContent(st, isDesk)
        : st.page === 'storage' ? renderStorageContent(st)
        : st.empty ? `<div class="c-card"><div class="empty"><i class="ti ti-folders big-ic"></i><h3>Belum ada Family</h3><p>Mulai tambahkan Family PRO dari tombol di pita atas.</p></div></div>`
        : `
          ${renderSearchAndFilters(st, 'families')}
          <div class="c-cards">
            ${fams.map(f => {
              const open = st.expId === f.id;
              return `
                <article class="c-card ${f.issue ? 'bad' : ''}">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                    <div>
                      <div style="font-weight:700;font-size:15px">${f.name}</div>
                      <div class="mu num" style="font-size:12px;margin-top:2px">${f.driveUsed} / ${f.driveTotal} · Exp ${f.expiryDate}</div>
                    </div>
                    <span class="chip ${f.expiryTone} num">${f.expiryShort}</span>
                  </div>
                  ${f.issue ? `<div class="chip dn" style="align-self:flex-start">${f.issue}</div>` : ''}
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                    <span style="display:inline-flex;align-items:center;gap:8px">${pipsHtml(f.slotsUsed, f.slotsMax)}<b class="num" style="font-size:12.5px">${f.slotsUsed}/${f.slotsMax}</b></span>
                    <div style="display:flex;gap:6px">
                      <button type="button" class="btn xs out" data-act="copy" data-val="${f.ownerEmail}"><i class="ti ti-copy"></i>Email</button>
                      <button type="button" class="btn xs ton" data-act="toggle" data-id="${f.id}">${open ? 'Tutup' : f.members.length + ' Member'}</button>
                    </div>
                  </div>
                  ${open ? renderExpandDetail(f, st) : ''}
                </article>
              `;
            }).join('')}
          </div>
        `;
      return `
        <div class="scr">
          <header class="c-band">
            <div class="c-band-top">
              <div style="display:flex;align-items:center">
                <h1>${hd.t}</h1>
                <nav class="c-band-tabs" aria-label="Navigasi atas">
                  ${NAV_ITEMS.filter(n => n.id !== 'settings').map(n => `
                    <button type="button" data-act="nav" data-val="${n.id}" ${st.page === n.id ? 'aria-current="page"' : ''}>${n.label}</button>
                  `).join('')}
                </nav>
              </div>
              <div style="display:flex;gap:6px">
                <button type="button" class="btn sm inv" data-act="sheet" data-sheet="settings" aria-label="Pengaturan"><i class="ti ti-settings"></i></button>
                <button type="button" class="btn sm invpri" data-act="toast" data-val="Aksi: ${hd.cta}"><i class="ti ti-${hd.ic}"></i>${hd.cta}</button>
              </div>
            </div>
            <div class="c-band-stats">
              <div><span>Slot Tersedia</span><b>${SUMMARY.slotsAvailable}/${SUMMARY.slotsTotal}</b></div>
              <div><span>Sisa Drive Pool</span><b>${SUMMARY.driveAvail}</b></div>
              <div><span>Perlu Perhatian</span><b>${SUMMARY.issues} item</b></div>
            </div>
          </header>
          <div class="c-body">${body}</div>
          ${renderBottomNav(st)}
        </div>
      `;
    }
  },
  {
    id: 'D', name: 'Triage Prioritas Dulu', th: 'todoist', cls: 'LD has-rail',
    why: 'Langsung menjawab "ada masalah apa hari ini?". Blok Perlu Perhatian (konflik ganda & Drive 15 GB) muncul paling atas diikuti daftar Family ber-slot kosong. Di HP tersedia tombol + melayang (FAB) untuk tambah cepat satu ibu jari.',
    render(st, isDesk) {
      const hd = pageHeading(st.page);
      const fams = getFilteredFamilies(st);
      const triageBlock = `
        <section>
          <div class="d-sec-h"><span>Perlu Perhatian (2)</span><span class="dn">Prioritas</span></div>
          <div class="d-triage">
            <div class="d-tr-item">
              <div style="min-width:0"><b>Konflik ganda di Fam 2</b><div class="mu" style="font-size:12px">2 akun pribadi aktif berbagi 1 kuota AI</div></div>
              <button type="button" class="btn xs pri" data-act="nav" data-val="cockpit">Bereskan</button>
            </div>
            <div class="d-tr-item">
              <div style="min-width:0"><b>Family 09 turun ke 15 GB</b><div class="mu" style="font-size:12px">1 akun pribadi aman dipindahkan</div></div>
              <button type="button" class="btn xs out" data-act="nav" data-val="storage">Cek</button>
            </div>
          </div>
        </section>
      `;
      const mainList = st.page === 'cockpit' ? renderCockpitContent(st, isDesk)
        : st.page === 'storage' ? renderStorageContent(st)
        : st.empty ? `<div class="empty"><i class="ti ti-checklist big-ic"></i><h3>Semua bersih, belum ada Family</h3><p>Ketuk tombol + untuk mencatat Family pertama.</p></div>`
        : `
          <div style="display:flex;flex-direction:column;gap:12px">
            ${!isDesk ? triageBlock : ''}
            ${renderSearchAndFilters(st, 'families')}
            <div>
              <div class="d-sec-h"><span>Daftar Family (${fams.length})</span><span class="num">${SUMMARY.slotsAvailable} slot kosong</span></div>
              ${fams.map(f => {
                const open = st.expId === f.id;
                return `
                  <div class="d-item">
                    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px">
                      <button type="button" style="flex:1;min-width:0" data-act="toggle" data-id="${f.id}">
                        <div style="font-weight:700;font-size:14.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                          <span>${f.name}</span>
                          <span class="chip ${f.expiryTone} num">${f.expiryShort}</span>
                        </div>
                        <div class="mu num" style="font-size:12px;margin-top:3px">${f.slotsUsed}/${f.slotsMax} slot · ${f.driveUsed}/${f.driveTotal} · ${f.members.length} member</div>
                      </button>
                      <button type="button" class="btn xs out" data-act="copy" data-val="${f.ownerEmail}">Salin</button>
                    </div>
                    ${open ? renderExpandDetail(f, st) : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
          ${isDesk && st.page === 'families' ? `<div>${triageBlock}</div>` : ''}
        `;
      return `
        <div class="scr">
          ${renderRail(st)}
          <div class="body-col">
            <header class="d-hd">
              <h1>${hd.t}</h1>
              <span class="mu num" style="font-size:12px">${SUMMARY.families} Family · ${SUMMARY.driveAvail} sisa</span>
            </header>
            <div class="d-wrap">${mainList}</div>
            <button type="button" class="d-fab" aria-label="${hd.cta}" data-act="toast" data-val="Aksi cepat: ${hd.cta}"><i class="ti ti-${hd.ic}"></i></button>
            <div class="grow"></div>
            ${renderBottomNav(st)}
          </div>
        </div>
      `;
    }
  },
  {
    id: 'E', name: 'Panel Kerja & Tab Atas', th: 'airtable', cls: 'LE',
    why: 'Navigasi berupa tab garis bawah di atas (tanpa bottom bar) sehingga 100% bagian bawah layar HP lapang untuk data. Cocok buat gaya kerja ala inventaris padat dengan angka sejajar tabular.',
    render(st, isDesk) {
      const hd = pageHeading(st.page);
      const fams = getFilteredFamilies(st);
      const body = st.page === 'cockpit' ? renderCockpitContent(st, isDesk)
        : st.page === 'storage' ? renderStorageContent(st)
        : st.empty ? `<div class="empty"><i class="ti ti-table big-ic"></i><h3>Belum ada catatan Family</h3><p>Tambahkan baris pertama lewat tombol kanan atas.</p></div>`
        : `
          <div class="e-strip num">
            <div><span>Family</span><b>${SUMMARY.families}</b></div>
            <div><span>Penuh</span><b>${SUMMARY.fullFamilies}/${SUMMARY.families}</b></div>
            <div><span>Slot</span><b class="ok">${SUMMARY.slotsAvailable}/${SUMMARY.slotsTotal}</b></div>
            <div><span>Konflik</span><b class="dn">${SUMMARY.conflicts}</b></div>
          </div>
          ${renderSearchAndFilters(st, 'families')}
          <div class="e-idx">
            ${fams.map(f => {
              const open = st.expId === f.id;
              return `
                <div class="e-row">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
                    <button type="button" style="flex:1;min-width:0" data-act="toggle" data-id="${f.id}">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                        <b style="font-size:14px">${f.name}</b>
                        ${f.issue ? `<span class="chip dn">${f.issue}</span>` : `<span class="chip ${f.expiryTone} num">${f.expiryShort}</span>`}
                      </div>
                      <div class="mu num" style="font-size:12px;margin-top:3px">${f.slotsUsed}/${f.slotsMax} slot · ${f.driveUsed}/${f.driveTotal} · <span style="white-space:nowrap">${f.expiryDate}</span></div>
                    </button>
                    <div style="display:flex;gap:6px;flex:none">
                      <button type="button" class="btn xs out" data-act="copy" data-val="${f.ownerEmail}"><i class="ti ti-copy"></i></button>
                      <button type="button" class="btn xs ton" data-act="toggle" data-id="${f.id}">${f.members.length}</button>
                    </div>
                  </div>
                  ${open ? renderExpandDetail(f, st) : ''}
                </div>
              `;
            }).join('')}
          </div>
        `;
      return `
        <div class="scr">
          <div class="e-top">
            <header class="e-hd">
              <h1>Trial Manager</h1>
              <div style="display:flex;gap:6px">
                <button type="button" class="btn xs out" data-act="sheet" data-sheet="settings" aria-label="Pengaturan"><i class="ti ti-settings"></i></button>
                <button type="button" class="btn xs pri" data-act="toast" data-val="Aksi: ${hd.cta}"><i class="ti ti-${hd.ic}"></i>${hd.cta}</button>
              </div>
            </header>
            <nav class="e-tabs" aria-label="Navigasi tab">
              <button type="button" data-act="nav" data-val="families" ${st.page === 'families' ? 'aria-current="page"' : ''}>Families <span class="cnt num">11</span></button>
              <button type="button" data-act="nav" data-val="cockpit" ${st.page === 'cockpit' ? 'aria-current="page"' : ''}>Cockpit <span class="cnt al num">1!</span></button>
              <button type="button" data-act="nav" data-val="storage" ${st.page === 'storage' ? 'aria-current="page"' : ''}>Storage <span class="cnt num">4%</span></button>
            </nav>
          </div>
          <div class="e-status">
            <span>${SUMMARY.syncedLabel}</span>
            <span class="ok" style="font-weight:600">Pool ${SUMMARY.driveAvail} sisa</span>
          </div>
          <div class="e-body">${body}</div>
        </div>
      `;
    }
  },
  {
    id: 'F', name: 'Direktori Cloud & Bilah Kapasitas', th: 'dropbox', cls: 'LF has-rail',
    why: 'Berorientasi kapasitas slot & Drive (gaya Dropbox). Membuka dengan 2 ubin kapasitas berdampingan lalu kartu Family berbilah progres ganda (Slot + Drive) lengkap dengan baris 3 tombol cepat di bawah kartu.',
    render(st, isDesk) {
      const hd = pageHeading(st.page);
      const fams = getFilteredFamilies(st);
      const body = st.page === 'cockpit' ? renderCockpitContent(st, isDesk)
        : st.page === 'storage' ? renderStorageContent(st)
        : st.empty ? `<div class="empty"><i class="ti ti-cloud big-ic"></i><h3>Direktori Family kosong</h3><p>Tambahkan Family untuk mulai memantau kapasitas slot dan Google Drive.</p><button type="button" class="btn pri" data-act="toast" data-val="Membuka Tambah Family"><i class="ti ti-plus"></i>Family Baru</button></div>`
        : `
          <div class="f-tiles">
            <div class="f-tile">
              <span>Slot Tersedia</span>
              <b>${SUMMARY.slotsAvailable} / ${SUMMARY.slotsTotal}</b>
              <div class="pbar"><span style="width:53%"></span></div>
            </div>
            <div class="f-tile">
              <span>Sisa Pool Drive</span>
              <b>${SUMMARY.driveAvail}</b>
              <div class="pbar"><span class="ok" style="width:8%"></span></div>
            </div>
          </div>
          ${renderSearchAndFilters(st, 'families')}
          <div class="f-cards">
            ${fams.map(f => {
              const open = st.expId === f.id;
              return `
                <article class="f-card ${f.issue ? 'bad' : ''}">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                    <div>
                      <div style="font-weight:700;font-size:15px">${f.name}</div>
                      <div class="mu" style="font-size:12px">Berakhir ${f.expiryDate}</div>
                    </div>
                    <span class="chip ${f.expiryTone} num">${f.expiryShort}</span>
                  </div>
                  ${f.issue ? `<div class="chip dn" style="align-self:flex-start">${f.issue}</div>` : ''}
                  <div class="f-meters">
                    <div class="f-m">
                      <label><span>Slot</span><b>${f.slotsUsed}/${f.slotsMax}</b></label>
                      <div class="pbar"><span class="${f.slotsUsed >= f.slotsMax ? 'warn' : ''}" style="width:${(f.slotsUsed / f.slotsMax) * 100}%"></span></div>
                    </div>
                    <div class="f-m">
                      <label><span>Drive</span><b>${f.driveUsed}</b></label>
                      <div class="pbar"><span class="${f.driveOk ? 'ok' : 'dn'}" style="width:${Math.max(f.drivePct, 5)}%"></span></div>
                    </div>
                  </div>
                  <div class="f-foot">
                    <button type="button" class="btn xs out" data-act="copy" data-val="${f.ownerEmail}"><i class="ti ti-mail"></i>Email</button>
                    <button type="button" class="btn xs out" data-act="copy" data-val="Sandi ${f.name}"><i class="ti ti-lock"></i>Sandi</button>
                    <button type="button" class="btn xs ton" data-act="toggle" data-id="${f.id}"><i class="ti ti-users"></i>${f.members.length}</button>
                  </div>
                  ${open ? renderExpandDetail(f, st) : ''}
                </article>
              `;
            }).join('')}
          </div>
        `;
      return `
        <div class="scr">
          ${renderRail(st)}
          <div class="body-col">
            <div class="f-wrap">
              <header class="f-hd">
                <h1>${hd.t}</h1>
                <button type="button" class="btn pri sm" data-act="toast" data-val="Aksi: ${hd.cta}"><i class="ti ti-${hd.ic}"></i>${hd.cta}</button>
              </header>
              ${body}
            </div>
            <div class="grow"></div>
            ${renderBottomNav(st)}
          </div>
        </div>
      `;
    }
  }
];

/* ---------- render & wiring ---------- */
const gal = document.getElementById('gal');
const optsHtml = Object.entries(THEMES).map(([k, t]) => `<option value="${k}">${t.n} · ${t.d}</option>`).join('');
document.getElementById('allTheme').insertAdjacentHTML('beforeend', optsHtml);

let globalVp = 'hp';
const frames = new Map();

function applyTheme(fr, tid) {
  fr._tid = tid;
  const t = THEMES[tid];
  fr.style.cssText = Object.entries(t.v).map(([k, v]) => `--${k}:${v}`).join(';');
  const note = fr.closest('.it').querySelector('.src-note');
  if (note) note.textContent = `Sumber: ${t.src}`;
}

function renderFrame(fr) {
  const prevScr = fr.querySelector('.body-col') || fr.querySelector('.scr');
  const scrollTop = prevScr ? prevScr.scrollTop : 0;
  const isDesk = globalVp === 'desktop';
  fr.innerHTML = fr._L.render(fr._st, isDesk) + renderSheet(fr._st) + (fr._st.toast ? `<div class="toast" role="status">${fr._st.toast}</div>` : '');
  const nextScr = fr.querySelector('.body-col') || fr.querySelector('.scr');
  if (nextScr) nextScr.scrollTop = scrollTop;
}

function showToast(fr, msg) {
  fr._st.toast = msg;
  fr._st.sheet = null;
  renderFrame(fr);
  clearTimeout(fr._tTimer);
  fr._tTimer = setTimeout(() => { fr._st.toast = ''; renderFrame(fr); }, 2000);
}

LAYOUTS.forEach(L => {
  const it = document.createElement('article');
  it.className = 'it';
  it.id = 'layout-' + L.id;
  it.innerHTML = `
    <h2>${L.id} · ${L.name}</h2>
    <p class="why">${L.why}</p>
    <div class="pick">
      <label>Tema <select data-l="${L.id}">${optsHtml}</select></label>
      <span class="src-note"></span>
    </div>
    <div class="fr ${L.cls}" id="fr-${L.id}" role="region" aria-label="Prototype Layout ${L.id} ${L.name}"></div>
  `;
  gal.appendChild(it);
  const fr = it.querySelector('.fr');
  const sel = it.querySelector('select');
  fr._L = L;
  fr._st = { page: 'families', famFilter: 'all', cpFilter: 'all', q: '', expId: null, revealedId: null, sheet: null, empty: false, toast: '' };
  frames.set(L.id, fr);
  sel.value = L.th;
  applyTheme(fr, L.th);
  renderFrame(fr);
  sel.addEventListener('change', () => { applyTheme(fr, sel.value); renderFrame(fr); });
});

gal.addEventListener('click', e => {
  if (e.target.closest('[data-stop]')) {
    const innerBtn = e.target.closest('[data-act]');
    if (!innerBtn) return;
  }
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const fr = btn.closest('.fr');
  if (!fr) return;
  const act = btn.dataset.act;
  const st = fr._st;

  if (act === 'nav') { st.page = btn.dataset.val; st.sheet = null; renderFrame(fr); }
  else if (act === 'toggle') { st.expId = st.expId === btn.dataset.id ? null : btn.dataset.id; renderFrame(fr); }
  else if (act === 'reveal') { st.revealedId = st.revealedId === btn.dataset.id ? null : btn.dataset.id; renderFrame(fr); }
  else if (act === 'copy') { showToast(fr, 'Disalin: ' + btn.dataset.val); }
  else if (act === 'toast') { showToast(fr, btn.dataset.val); }
  else if (act === 'famFilter') { st.famFilter = btn.dataset.val; renderFrame(fr); }
  else if (act === 'cpFilter') { st.cpFilter = btn.dataset.val; renderFrame(fr); }
  else if (act === 'reset') { st.famFilter = 'all'; st.cpFilter = 'all'; st.q = ''; renderFrame(fr); }
  else if (act === 'sheet') { st.sheet = btn.dataset.sheet || 'sort'; renderFrame(fr); }
  else if (act === 'closeSheet') { st.sheet = null; renderFrame(fr); }
});

gal.addEventListener('input', e => {
  const inp = e.target.closest('[data-search]');
  if (!inp) return;
  const fr = inp.closest('.fr');
  if (!fr) return;
  const pos = inp.selectionStart;
  fr._st.q = inp.value;
  renderFrame(fr);
  const newInp = fr.querySelector('[data-search]');
  if (newInp) { newInp.focus(); newInp.setSelectionRange(pos, pos); }
});

document.getElementById('allTheme').addEventListener('change', e => {
  frames.forEach(fr => {
    const id = e.target.value || fr._L.th;
    fr.closest('.it').querySelector('select').value = id;
    applyTheme(fr, id);
    renderFrame(fr);
  });
});

document.getElementById('vp').addEventListener('click', e => {
  const b = e.target.closest('button[data-vp]');
  if (!b) return;
  globalVp = b.dataset.vp;
  gal.dataset.vp = globalVp;
  document.querySelectorAll('#vp button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  frames.forEach(renderFrame);
});

document.getElementById('pgSwitch').addEventListener('click', e => {
  const b = e.target.closest('button[data-page]');
  if (!b) return;
  const pg = b.dataset.page;
  document.querySelectorAll('#pgSwitch button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  frames.forEach(fr => { fr._st.page = pg; fr._st.sheet = null; renderFrame(fr); });
});

document.getElementById('full').addEventListener('change', e => document.body.classList.toggle('full', e.target.checked));
document.getElementById('emp').addEventListener('change', e => {
  frames.forEach(fr => { fr._st.empty = e.target.checked; renderFrame(fr); });
});

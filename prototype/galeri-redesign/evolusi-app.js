/* Trial Manager · 4 Evolusi Desain Asli Repo (Cream, Stone, Gold, Olive, Wine + Playfair & DM Sans) */

const FINISHES = {
  obsidian: {
    mode: 'dark',
    n: 'Obsidian Asli (Live Vercel)',
    d: '#0C0A09 arang pekat, #1B1816 kartu, champagne #DECBA8',
    v: {
      bg: '#0C0A09', paper: '#141210', card: '#1B1816', soft: '#282421',
      line: '#332E2A', lineStrong: '#E7E5E4',
      ink: '#F5F2EB', mu: '#B0A89F',
      gold: '#C6A87C', goldText: '#DECBA8', goldSoft: '#2D251B',
      pri: '#F5F2EB', onp: '#141210',
      ok: '#34D399', olive: '#B4CF78', warn: '#FBBF24', wine: '#FDA4AF', dn: '#FB7185',
      bdgBg: '#BE123C', bdgInk: '#FFFFFF', scrim: 'rgba(0,0,0,.72)',
      bandBg: '#1E1A15', bandInk: '#F5F2EB', bandGold: '#E6D5B8', bandMu: '#C0B6A8'
    }
  },
  espresso: {
    mode: 'dark',
    n: 'Espresso Hangat (Nyaman Malam)',
    d: '#13100E cokelat arang hangat, tombol champagne #E5D2B0',
    v: {
      bg: '#13100E', paper: '#1B1714', card: '#231E1A', soft: '#302924',
      line: '#3D342D', lineStrong: '#EFE9DD',
      ink: '#F6F1E7', mu: '#B8AEA2',
      gold: '#CFAF82', goldText: '#E5D2B0', goldSoft: '#352B1E',
      pri: '#E5D2B0', onp: '#1B1714',
      ok: '#5EEAD4', olive: '#BDD684', warn: '#FCD34D', wine: '#FCA5A5', dn: '#FDA4AF',
      bdgBg: '#BE123C', bdgInk: '#FFFFFF', scrim: 'rgba(0,0,0,.72)',
      bandBg: '#2A231C', bandInk: '#F6F1E7', bandGold: '#EAD9BA', bandMu: '#C7BDB0'
    }
  },
  graphite: {
    mode: 'dark',
    n: 'Grafit Editorial (Kontras Tajam)',
    d: '#151515 arang netral, garis tegas, hijau segar #4ADE80',
    v: {
      bg: '#151515', paper: '#1D1D1C', card: '#252422', soft: '#32302D',
      line: '#3D3A36', lineStrong: '#F0EDE6',
      ink: '#F4F2ED', mu: '#B2AEA8',
      gold: '#C9AD82', goldText: '#E0CFAF', goldSoft: '#332C22',
      pri: '#F4F2ED', onp: '#151515',
      ok: '#4ADE80', olive: '#B8D47C', warn: '#FACC15', wine: '#FDA4AF', dn: '#FB7185',
      bdgBg: '#BE123C', bdgInk: '#FFFFFF', scrim: 'rgba(0,0,0,.72)',
      bandBg: '#282520', bandInk: '#F4F2ED', bandGold: '#E6D5B8', bandMu: '#BEB9B0'
    }
  },
  cream: {
    mode: 'light',
    n: 'Krem Kertas Asli (src/index.css)',
    d: '#F5F2EB cream, #1C1917 stone, #7A6034 gold AA',
    v: {
      bg: '#F5F2EB', paper: '#FBF9F4', card: '#FFFFFF', soft: '#EAE3D6',
      line: '#DDD4C5', lineStrong: '#1C1917',
      ink: '#1C1917', mu: '#57534E',
      gold: '#C6A87C', goldText: '#7A6034', goldSoft: '#F4ECDC',
      pri: '#1C1917', onp: '#F5F2EB',
      ok: '#047857', olive: '#4A5D23', warn: '#92400E', wine: '#5D232F', dn: '#9F1239',
      bdgBg: '#5D232F', bdgInk: '#FFFFFF', scrim: 'rgba(28,25,23,.52)',
      bandBg: '#1C1917', bandInk: '#F5F2EB', bandGold: '#E3D5BA', bandMu: '#BDB5AA'
    }
  },
  alabaster: {
    mode: 'light',
    n: 'Alabaster Cerah (Light HP Outdoor)',
    d: '#FAF8F3 terang, garis hangat, kontras tajam',
    v: {
      bg: '#FAF8F3', paper: '#FFFFFF', card: '#FFFFFF', soft: '#EFEAE0',
      line: '#E2DACB', lineStrong: '#1C1917',
      ink: '#1C1917', mu: '#57534E',
      gold: '#C6A87C', goldText: '#7A6034', goldSoft: '#F6EFE0',
      pri: '#1C1917', onp: '#FAF8F3',
      ok: '#047857', olive: '#4A5D23', warn: '#92400E', wine: '#5D232F', dn: '#9F1239',
      bdgBg: '#5D232F', bdgInk: '#FFFFFF', scrim: 'rgba(28,25,23,.52)',
      bandBg: '#1C1917', bandInk: '#FAF8F3', bandGold: '#E3D5BA', bandMu: '#C2BAB0'
    }
  },
  archival: {
    mode: 'light',
    n: 'Arsip Hangat (Editorial Print)',
    d: '#EDE7DA kertas arsip + kartu gading #FBF9F4',
    v: {
      bg: '#EDE7DA', paper: '#F7F3EA', card: '#FBF9F4', soft: '#E1D9C8',
      line: '#CFC4B0', lineStrong: '#1C1917',
      ink: '#1C1917', mu: '#514D48',
      gold: '#B89768', goldText: '#6F552C', goldSoft: '#EFE5D1',
      pri: '#1C1917', onp: '#F7F3EA',
      ok: '#047857', olive: '#4A5D23', warn: '#92400E', wine: '#5D232F', dn: '#9F1239',
      bdgBg: '#5D232F', bdgInk: '#FFFFFF', scrim: 'rgba(28,25,23,.52)',
      bandBg: '#221E1B', bandInk: '#F7F3EA', bandGold: '#E3D5BA', bandMu: '#BDB5AA'
    }
  }
};

const NAV_E = [
  { id: 'families', label: 'Families', ic: 'folders', meta: '11' },
  { id: 'cockpit', label: 'Cockpit', ic: 'layers-subtract', meta: '1!', alert: true },
  { id: 'storage', label: 'Storage', ic: 'database', meta: '4%' },
  { id: 'settings', label: 'Pengaturan', ic: 'settings', meta: '' }
];

function segs(used, max, bad) {
  return `<div class="segs" aria-label="${used} dari ${max} slot">${Array.from({ length: max }).map((_, i) =>
    `<i class="${i < used ? (bad ? 'bad' : (used >= max ? 'full' : 'on')) : ''}"></i>`).join('')}</div>`;
}

function filtE(st) {
  let arr = FAMILIES_SET2.slice();
  if (st.filter === 'available') arr = arr.filter(f => f.status === 'available');
  else if (st.filter === 'full') arr = arr.filter(f => f.status === 'full');
  else if (st.filter === 'issues') arr = arr.filter(f => f.status === 'issue');
  if (st.q.trim()) {
    const q = st.q.toLowerCase();
    arr = arr.filter(f => f.name.toLowerCase().includes(q) || f.ownerEmail.toLowerCase().includes(q) || f.members.some(m => m.email.toLowerCase().includes(q)));
  }
  return arr;
}

function renderRailE(st) {
  return `
    <aside class="rail" aria-label="Navigasi desktop">
      <div class="rail-brand">
        <h2>Family <em>Manager</em></h2>
        <div class="mu" style="font-size:11.5px;margin-top:3px">Google AI · Operasional</div>
      </div>
      <nav class="rail-nav">
        ${NAV_E.filter(n => n.id !== 'settings').map(n => `
          <button type="button" data-act="nav" data-val="${n.id}" ${st.page === n.id ? 'aria-current="page"' : ''}>
            <span><i class="ti ti-${n.ic}"></i>${n.label}</span>
            <span class="tag ${n.alert ? 'dn' : 'mu'} num">${n.meta}</span>
          </button>
        `).join('')}
      </nav>
      <div style="margin-top:auto;padding-top:12px;border-top:1px dashed var(--line);display:flex;flex-direction:column;gap:8px;font-size:12px" class="mu">
        <div>${SUMMARY.syncedLabel}</div>
        <button type="button" class="btn sm out" data-act="sheet" data-sheet="settings"><i class="ti ti-settings"></i>Pengaturan &amp; PIN</button>
      </div>
    </aside>
  `;
}

function renderBNavE(st) {
  return `
    <nav class="bnav" aria-label="Navigasi utama">
      ${NAV_E.map(n => `
        <button type="button" data-act="${n.id === 'settings' ? 'sheet' : 'nav'}" data-val="${n.id}" data-sheet="settings" ${st.page === n.id ? 'aria-current="page"' : ''}>
          <i class="ti ti-${n.ic}"></i>
          ${n.alert ? `<span class="bdg">1</span>` : ''}
          <span>${n.label}</span>
        </button>
      `).join('')}
    </nav>
  `;
}

function renderHeaderE(st, subtitle) {
  const title = st.page === 'cockpit' ? 'Akun <em>Cockpit</em>'
    : st.page === 'storage' ? 'Google <em>Drive</em>'
    : 'Family <em>Manager</em>';
  const ctaLabel = st.page === 'cockpit' ? 'Impor' : st.page === 'storage' ? 'Sync Semua' : 'Family';
  const ctaAct = st.page === 'cockpit' ? 'Membuka Impor Snapshot Cockpit'
    : st.page === 'storage' ? 'Menyinkronkan seluruh akun Drive…'
    : 'Membuka formulir Family Baru';
  return `
    <header class="ed-hd">
      <div>
        <h1>${title}</h1>
        ${subtitle ? `<div class="mu num" style="font-size:11.5px;margin-top:2px">${subtitle}</div>` : ''}
      </div>
      <div style="display:flex;gap:6px;align-items:center">
        <button type="button" class="btn sm pri" data-act="toast" data-val="${ctaAct}"><i class="ti ti-${st.page === 'storage' ? 'refresh' : 'plus'}"></i>${ctaLabel}</button>
      </div>
    </header>
  `;
}

function renderCockpitE(st, isDesk) {
  if (st.empty) return `<div class="empty"><i class="ti ti-layers-subtract big-ic"></i><h3>Belum ada akun Cockpit</h3><p>Impor snapshot JSON dari Cockpit Tools untuk mulai memantau konflik Family ganda dan cooldown 12 bulan.</p><button type="button" class="btn pri" data-act="toast" data-val="Membuka Impor Snapshot">Impor Snapshot</button></div>`;
  return `
    <div class="albar">
      <div class="left"><i class="ti ti-alert-triangle" style="font-size:17px;flex:none"></i><span><b>1 Konflik Ganda</b> di Fam 2 (2 akun pribadi aktif).</span></div>
      <button type="button" class="btn xs out" data-act="toast" data-val="Menyaring akun konflik">Lihat</button>
    </div>
    ${isDesk ? `
      <div class="cp-tbl-wrap">
        <table class="cp-tbl">
          <thead><tr><th>Akun Email</th><th>Status</th><th>Family &amp; Argon</th><th>Cooldown 12 Bln</th><th class="r">Aksi</th></tr></thead>
          <tbody>
            ${COCKPIT.map(a => `
              <tr class="${a.conflict ? 'conf' : ''}">
                <td><div class="mono" style="font-weight:600">${a.email}</div>${a.conflict ? `<div class="wi" style="font-size:11.5px;font-weight:600">${a.conflict}</div>` : ''}</td>
                <td><span class="tag ${a.eligTone === 'ok' ? 'ok' : (a.eligTone === 'dn' ? 'dn' : 'warn')}">${a.elig}</span> <span class="tag ${a.tier === 'PRO' ? 'ol' : 'gold'}">${a.tier}</span></td>
                <td><b class="serif">${a.fam}</b><div class="mu" style="font-size:11.5px">${a.argon}</div></td>
                <td><span class="tag ${a.cdTone === 'ok' ? 'ok' : (a.cdTone === 'dn' ? 'dn' : 'warn')}">${a.cd}</span></td>
                <td class="r"><button type="button" class="btn xs ${a.primaryCta ? 'pri' : 'out'}" data-act="toast" data-val="${a.cta}: ${a.email}">${a.cta}</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : `
      <div class="cp-cards">
        ${COCKPIT.map(a => `
          <article class="cp-card ${a.conflict ? 'conf' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
              <div style="min-width:0">
                <div class="mono" style="font-size:12.5px;font-weight:600;word-break:break-all">${a.email}</div>
                <div style="font-size:12px;margin-top:2px" class="${a.conflict ? 'wi' : 'mu'}">${a.conflict || a.fam}</div>
              </div>
              <span class="tag ${a.tier === 'PRO' ? 'ol' : 'gold'}">${a.tier}</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:5px">
              <span class="tag ${a.eligTone === 'ok' ? 'ok' : (a.eligTone === 'dn' ? 'dn' : 'warn')}">${a.elig}</span>
              <span class="tag ${a.cdTone === 'ok' ? 'ok' : (a.cdTone === 'dn' ? 'dn' : 'warn')}">${a.cd}</span>
              <span class="tag mu">${a.argon}</span>
            </div>
            <div style="display:flex;gap:6px;padding-top:4px;border-top:1px dashed var(--line)">
              <button type="button" class="btn sm ${a.primaryCta ? 'pri' : 'out'}" style="flex:1" data-act="toast" data-val="${a.cta}: ${a.email}">${a.cta}</button>
              <button type="button" class="btn sm out" aria-label="Riwayat Cooldown" data-act="toast" data-val="Riwayat Cooldown: ${a.email}"><i class="ti ti-history"></i></button>
            </div>
          </article>
        `).join('')}
      </div>
    `}
  `;
}

function renderStorageE(st) {
  if (st.empty) return `<div class="empty"><i class="ti ti-cloud big-ic"></i><h3>Belum ada Google Drive terhubung</h3><p>Hubungkan akun Google Drive untuk memantau total kapasitas pool secara otomatis.</p><button type="button" class="btn pri" data-act="toast" data-val="Hubungkan Google Drive">Hubungkan Drive</button></div>`;
  return `
    <section class="st-pool">
      <div style="display:flex;justify-content:space-between;align-items:baseline">
        <div>
          <div class="mu" style="font-size:11.5px">Total Pool Gabungan (11 Akun)</div>
          <div class="snum" style="font-size:25px;font-weight:700;margin-top:2px">${SUMMARY.driveUsed} <span class="mu" style="font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500">/ ${SUMMARY.driveTotal}</span></div>
        </div>
        <span class="tag ok num">${SUMMARY.drivePct}% terpakai</span>
      </div>
      <div class="pbar"><span class="ok" style="width:7%"></span></div>
      <div style="display:flex;justify-content:space-between;font-size:12px" class="mu num">
        <span>Tersedia <b style="color:var(--ink)">${SUMMARY.driveAvail}</b></span>
        <span class="wi" style="font-weight:600">1 akun turun ke 15 GB</span>
      </div>
    </section>
    <div class="st-list">
      ${STORAGE.map(s => `
        <article class="st-item ${s.issue ? 'bad' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
            <div style="min-width:0">
              <div style="font-weight:700;display:flex;gap:6px;align-items:center;flex-wrap:wrap"><span class="serif" style="font-size:15px">${s.name}</span>${s.issue ? `<span class="tag dn">${s.issue}</span>` : ''}</div>
              <div class="mu mono" style="font-size:11.5px;margin-top:2px;overflow:hidden;text-overflow:ellipsis">${s.email} · ${s.fam}</div>
            </div>
            <span class="snum ${s.tone === 'dn' ? 'wi' : (s.tone === 'warn' ? 'wn' : 'ok')}" style="font-size:17px;font-weight:700">${s.pct}%</span>
          </div>
          <div class="pbar"><span class="${s.tone}" style="width:${Math.max(s.pct, 4)}%"></span></div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px" class="mu">
            <span class="num">${s.used} / ${s.total}</span>
            <button type="button" class="btn xs out" data-act="toast" data-val="Sync ${s.email}"><i class="ti ti-refresh"></i>Sync</button>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function renderSheetE(st, isDark) {
  if (!st.sheet) return '';
  if (st.sheet === 'settings') {
    return `
      <div class="sh-bg" data-act="closeSheet">
        <div class="sh-card" data-stop="1">
          <div class="sh-grip"></div>
          <div class="sh-hd"><h3>Pengaturan &amp; Aksi Cepat</h3><button type="button" class="btn xs out" data-act="closeSheet">Tutup</button></div>
          <button type="button" class="btn gold" data-act="toggleTheme"><i class="ti ti-${isDark ? 'sun' : 'moon'}"></i>Beralih ke Mode ${isDark ? 'Terang' : 'Gelap'}</button>
          <button type="button" class="btn pri" data-act="toast" data-val="Menyinkronkan semua Google Drive…"><i class="ti ti-refresh"></i>Sync Semua Google Drive</button>
          <button type="button" class="btn out" data-act="toast" data-val="Membuka pengaturan PIN /connect"><i class="ti ti-key"></i>Atur PIN Koneksi Drive</button>
          <button type="button" class="btn out" data-act="toast" data-val="Keluar dari akun admin"><i class="ti ti-logout"></i>Keluar</button>
        </div>
      </div>
    `;
  }
  const f = FAMILIES_SET2.find(x => x.id === st.sheet);
  if (!f) return '';
  const rev = st.revealedId === f.id;
  return `
    <div class="sh-bg" data-act="closeSheet">
      <div class="sh-card" data-stop="1">
        <div class="sh-grip"></div>
        <div class="sh-hd">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="mono-box ${f.issue ? 'bad' : ''}">${f.code}</span>
            <div>
              <h3>${f.name}</h3>
              <div class="mu num" style="font-size:12px;margin-top:2px">${f.slotsUsed}/${f.slotsMax} slot · Exp ${f.expiryDate}</div>
            </div>
          </div>
          <button type="button" class="btn xs out" data-act="closeSheet">Tutup</button>
        </div>
        ${f.issue ? `<div class="tag dn" style="align-self:flex-start"><i class="ti ti-alert-triangle"></i>${f.issue}</div>` : ''}
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px"><span class="serif mu" style="font-style:italic">Kapasitas Slot</span><span class="mono">${f.slotsUsed}/${f.slotsMax}</span></div>
          ${segs(f.slotsUsed, f.slotsMax, !!f.issue)}
        </div>
        <div class="sh-row">
          <div style="min-width:0"><div class="mu" style="font-size:11px">Email Owner</div><div class="mono" style="font-weight:600;overflow:hidden;text-overflow:ellipsis">${rev ? f.ownerEmail : f.ownerMasked}</div></div>
          <div style="display:flex;gap:5px;flex:none">
            <button type="button" class="btn xs out" data-act="reveal" data-id="${f.id}">${rev ? 'Tutup' : 'Lihat'}</button>
            <button type="button" class="btn xs pri" data-act="copy" data-val="${f.ownerEmail}">Salin</button>
          </div>
        </div>
        <div class="sh-row">
          <div><div class="mu" style="font-size:11px">Sandi &amp; Drive Pool</div><div class="num" style="font-weight:600">•••••••• · ${f.driveUsed} / ${f.driveTotal}</div></div>
          <button type="button" class="btn xs gold" data-act="copy" data-val="Sandi ${f.name}">Salin Sandi</button>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <b style="font-size:13px">Member (${f.members.length}/${f.slotsMax})</b>
            <button type="button" class="btn xs gold" data-act="toast" data-val="Tambah Member ke ${f.name}"><i class="ti ti-user-plus"></i>Tambah</button>
          </div>
          <div class="sh-mem">
            ${f.members.length ? f.members.map(m => `
              <div class="sh-row">
                <span class="mono" style="font-size:12px;overflow:hidden;text-overflow:ellipsis">${m.email}</span>
                ${m.cd ? `<span class="tag ${m.cdTone === 'ok' ? 'ok' : (m.cdTone === 'dn' ? 'dn' : 'warn')}">${m.cd}</span>` : `<span class="tag mu">${m.role}</span>`}
              </div>
            `).join('') : `<div class="mu" style="font-size:12.5px">Belum ada member — ${f.slotsMax - f.slotsUsed} slot kosong.</div>`}
          </div>
        </div>
        <div style="display:flex;gap:6px;padding-top:8px;border-top:1px dashed var(--line)">
          <button type="button" class="btn sm out" style="flex:1" data-act="toast" data-val="Edit ${f.name}"><i class="ti ti-pencil"></i>Edit</button>
          <button type="button" class="btn sm out" style="flex:1" data-act="toast" data-val="Sync Drive ${f.name}"><i class="ti ti-refresh"></i>Sync</button>
          <button type="button" class="btn sm out wi" data-act="toast" data-val="Konfirmasi Hapus ${f.name}" aria-label="Hapus"><i class="ti ti-trash"></i></button>
        </div>
      </div>
    </div>
  `;
}

const EVOLUTIONS = [
  {
    id: 'E1', name: 'E1 · Editorial Ringkas (Refined Original)', cls: 'E1 has-rail',
    why: 'Paling setia pada versi live sekarang: header serif Family Manager, monogram kotak F2/GM, 5 bilah kapasitas kotak, garis putus-putus emas, dan struktur kartu yang akrab. Bedanya: 4 kotak KPI raksasa diringkas jadi 1 strip tipis, tinggi kartu dipangkas drastis, tombol ramah jempol, dan 2–3 Family langsung kelihatan di layar pertama HP.',
    render(st, isDesk) {
      const fams = filtE(st);
      const body = st.page === 'cockpit' ? renderCockpitE(st, isDesk)
        : st.page === 'storage' ? renderStorageE(st)
        : st.empty ? `<div class="empty"><i class="ti ti-folders big-ic"></i><h3>Belum ada Family</h3><p>Tambahkan Family pertama untuk mulai memantau slot dan kuota Drive.</p><button type="button" class="btn pri" data-act="toast" data-val="Tambah Family">Tambah Family</button></div>`
        : `
          <div class="kpi-strip">
            <div class="kpi-cell"><span>Family</span><b>${SUMMARY.families}</b></div>
            <div class="kpi-cell"><span>Penuh</span><b>${SUMMARY.fullFamilies}/${SUMMARY.families}</b></div>
            <div class="kpi-cell hl"><span>Slot</span><b class="ok">${SUMMARY.slotsAvailable}/${SUMMARY.slotsTotal}</b></div>
            <div class="kpi-cell"><span>Member</span><b class="gt">${SUMMARY.members}</b></div>
          </div>
          <div class="sbox"><i class="ti ti-search"></i><input type="search" data-search="1" value="${st.q}" placeholder="Cari Family, email, atau member…" aria-label="Cari"></div>
          <div class="ftabs" role="group" aria-label="Saring status">
            ${[
              ['all', 'Semua (11)'],
              ['available', 'Tersedia'],
              ['issues', 'Masalah (2)'],
              ['full', 'Penuh']
            ].map(([k, lbl]) => `<button type="button" data-act="filter" data-val="${k}" aria-pressed="${st.filter === k}">${lbl}</button>`).join('')}
          </div>
          <div class="cards">
            ${fams.map(f => {
              const exp = st.expandedId === f.id;
              const rev = st.revealedId === f.id;
              return `
                <article class="fcard ${f.issue ? 'bad' : ''}">
                  <div class="fc-top">
                    <div class="fc-id">
                      <span class="mono-box ${f.issue ? 'bad' : ''}">${f.code}</span>
                      <div style="min-width:0">
                        <div class="fc-name">${f.name}</div>
                        <div class="mu" style="font-size:11.5px">${f.issue ? `<span class="wi" style="font-weight:600">${f.issue}</span>` : `${f.note} · Exp ${f.expiryDate}`}</div>
                      </div>
                    </div>
                    <span class="tag ${f.issue ? 'dn' : (f.expiryTone === 'ok' ? 'ok' : 'warn')} num">${f.expiryShort}</span>
                  </div>
                  <div class="fc-body">
                    <div>
                      <div class="fc-cap">
                        <span class="serif mu" style="font-style:italic">Kapasitas</span>
                        <span class="mono" style="font-weight:600">${f.slotsUsed}/${f.slotsMax} · <span class="mu">${f.driveUsed}</span></span>
                      </div>
                      <div style="margin-top:5px">${segs(f.slotsUsed, f.slotsMax, !!f.issue)}</div>
                    </div>
                    <div class="fc-cred">
                      <span class="mono" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${rev ? f.ownerEmail : f.ownerMasked}</span>
                      <div style="display:flex;gap:4px;flex:none">
                        <button type="button" class="btn xs out" data-act="reveal" data-id="${f.id}">${rev ? 'Tutup' : 'Lihat'}</button>
                        <button type="button" class="btn xs gold" data-act="copy" data-val="${f.ownerEmail}">Salin</button>
                      </div>
                    </div>
                  </div>
                  <div class="fc-foot">
                    <button type="button" class="btn xs ghost" style="padding:0 4px" data-act="expand" data-id="${f.id}">
                      <i class="ti ti-users"></i>${f.members.length} Member <i class="ti ti-chevron-${exp ? 'up' : 'down'}"></i>
                    </button>
                    <div style="display:flex;gap:4px">
                      <button type="button" class="btn xs out" data-act="copy" data-val="Sandi ${f.name}"><i class="ti ti-key"></i>Sandi</button>
                      <button type="button" class="btn xs out" data-act="sheet" data-sheet="${f.id}">Detail</button>
                    </div>
                  </div>
                  ${exp ? `
                    <div style="padding:8px 12px 11px;border-top:1px dashed var(--line);display:flex;flex-direction:column;gap:6px;background:var(--bg)">
                      ${f.members.length ? f.members.map(m => `
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px">
                          <span class="mono" style="overflow:hidden;text-overflow:ellipsis">${m.email}</span>
                          ${m.cd ? `<span class="tag ${m.cdTone === 'ok' ? 'ok' : 'warn'}">${m.cd}</span>` : `<span class="tag mu">${m.role}</span>`}
                        </div>
                      `).join('') : `<div class="mu" style="font-size:12px">Belum ada member.</div>`}
                      <button type="button" class="btn xs pri" style="align-self:flex-start;margin-top:2px" data-act="toast" data-val="Tambah member ke ${f.name}"><i class="ti ti-user-plus"></i>Tambah Member</button>
                    </div>
                  ` : ''}
                </article>
              `;
            }).join('')}
          </div>
        `;
      return `
        <div class="scr">
          ${renderRailE(st)}
          <div class="body-col">
            ${renderHeaderE(st)}
            <div class="wrap">${body}</div>
            <div class="grow"></div>
            ${renderBNavE(st)}
          </div>
        </div>
      `;
    }
  },
  {
    id: 'E2', name: 'E2 · Buku Besar Tajam (Archival Ledger)', cls: 'E2 has-rail',
    why: 'Menghilangkan kesan kotak-kotak besar sama sekali sambil tetap 100% berjiwa editorial Cream + Stone + Gold + Playfair. Daftar Family menyatu dalam buku besar bergaris 1px tajam sehingga 4–5 Family langsung terbaca di layar pertama HP; ketuk baris mana pun membuka Bottom Sheet Detail bergaris emas.',
    render(st, isDesk) {
      const fams = filtE(st);
      const body = st.page === 'cockpit' ? renderCockpitE(st, isDesk)
        : st.page === 'storage' ? renderStorageE(st)
        : st.empty ? `<div class="empty"><i class="ti ti-book big-ic"></i><h3>Buku besar masih kosong</h3><p>Tambahkan Family pertama untuk mulai mencatat slot &amp; Drive.</p><button type="button" class="btn pri" data-act="toast" data-val="Tambah Family">Tambah Family</button></div>`
        : `
          <div class="led-sum">
            <div>
              <div class="mu" style="font-size:11.5px">Slot Tersedia · ${SUMMARY.driveAvail} Drive</div>
              <div class="led-big"><span class="ok">${SUMMARY.slotsAvailable}</span><span class="mu" style="font-size:16px">/${SUMMARY.slotsTotal}</span></div>
            </div>
            <div style="text-align:right">
              <div class="mu" style="font-size:11.5px">${SUMMARY.families} Family · ${SUMMARY.members} Member</div>
              <span class="tag dn" style="margin-top:3px">2 perlu cek</span>
            </div>
          </div>
          <div class="sbox"><i class="ti ti-search"></i><input type="search" data-search="1" value="${st.q}" placeholder="Cari nama Family, email, member…" aria-label="Cari"></div>
          <div class="ledger">
            ${fams.map(f => `
              <button type="button" class="lrow ${f.issue ? 'bad' : ''}" data-act="sheet" data-sheet="${f.id}">
                <span class="mono-box sm ${f.issue ? 'bad' : ''}">${f.code}</span>
                <div class="lrow-mid">
                  <div class="lrow-title">
                    <strong>${f.name}</strong>
                    <span class="tag ${f.issue ? 'dn' : (f.expiryTone === 'ok' ? 'ol' : 'warn')} num">${f.expiryShort}</span>
                  </div>
                  <div class="mu num" style="font-size:12px">${f.issue ? `<span class="wi" style="font-weight:600">${f.issue}</span>` : `${f.driveUsed} / ${f.driveTotal} · ${f.members.length} member`}</div>
                  <div style="max-width:130px">${segs(f.slotsUsed, f.slotsMax, !!f.issue)}</div>
                </div>
                <div class="lrow-right">
                  <span class="lrow-slot ${f.issue ? 'wi' : (f.slotsUsed >= f.slotsMax ? 'ol' : '')}">${f.slotsUsed}<span class="mu" style="font-size:13px">/${f.slotsMax}</span></span>
                  <span class="mu" style="font-size:11px">Detail ›</span>
                </div>
              </button>
            `).join('')}
          </div>
        `;
      return `
        <div class="scr">
          ${renderRailE(st)}
          <div class="body-col">
            ${renderHeaderE(st)}
            <div class="wrap">${body}</div>
            <div class="grow"></div>
            ${renderBNavE(st)}
          </div>
        </div>
      `;
    }
  },
  {
    id: 'E3', name: 'E3 · Ubin Arsip 2-Kolom (6 Family di 1 Layar HP)', cls: 'E3 has-rail',
    why: 'Mengambil grid 1px tajam khas MetricsRow repo asli, tapi dipakai langsung untuk daftar Family! Di HP 390px langsung memuat 6 Family sekaligus dalam grid 2 kolom editorial (3–4 kolom di Desktop) tanpa terasa sesak — ketuk ubin untuk buka Bottom Sheet Detail & salin kredensial.',
    render(st, isDesk) {
      const fams = filtE(st);
      const body = st.page === 'cockpit' ? renderCockpitE(st, isDesk)
        : st.page === 'storage' ? renderStorageE(st)
        : st.empty ? `<div class="empty"><i class="ti ti-layout-grid big-ic"></i><h3>Belum ada ubin Family</h3><p>Tambahkan Family pertama untuk mengisi arsip.</p><button type="button" class="btn pri" data-act="toast" data-val="Tambah Family">Tambah Family</button></div>`
        : `
          <div class="sbox"><i class="ti ti-search"></i><input type="search" data-search="1" value="${st.q}" placeholder="Cari Family atau email…" aria-label="Cari"></div>
          <div class="grid-tiles">
            ${fams.map(f => `
              <button type="button" class="etile ${f.issue ? 'bad' : ''}" data-act="sheet" data-sheet="${f.id}">
                <div class="et-top">
                  <span class="mono-box sm ${f.issue ? 'bad' : ''}">${f.code}</span>
                  <span class="tag ${f.issue ? 'dn' : (f.expiryTone === 'ok' ? 'ol' : 'warn')} num">${f.issue ? 'Cek' : f.expiryShort}</span>
                </div>
                <div class="et-slot ${f.issue ? 'wi' : ''}">${f.slotsUsed}<span class="mu" style="font-size:14px">/${f.slotsMax}</span></div>
                <div>
                  <div class="et-name">${f.name}</div>
                  <div class="mu num" style="font-size:11.5px;margin-top:2px">${f.driveUsed} · ${f.members.length} mbr</div>
                </div>
                ${segs(f.slotsUsed, f.slotsMax, !!f.issue)}
              </button>
            `).join('')}
          </div>
        `;
      return `
        <div class="scr">
          ${renderRailE(st)}
          <div class="body-col">
            ${renderHeaderE(st, `${SUMMARY.slotsAvailable}/${SUMMARY.slotsTotal} slot kosong · ${SUMMARY.driveAvail} Drive`)}
            <div class="wrap">${body}</div>
            <div class="grow"></div>
            ${renderBNavE(st)}
          </div>
        </div>
      `;
    }
  },
  {
    id: 'E4', name: 'E4 · Pita Triage Stone + 1-Ketuk Salin', cls: 'E4',
    why: 'Menyatukan kontras Stone gelap (#1C1917) & emas hangat (#E3D5BA) sebagai pita header tipis di atas ruang baca krem terang (#F5F2EB). Daftar otomatis dipisah jadi Perlu Tindakan (Wine) → Tersedia (Olive) → Penuh, dan tiap baris punya tombol 1-ketuk salin Email & Sandi langsung tanpa buka kartu.',
    render(st, isDesk) {
      const fams = filtE(st);
      const grpIssues = fams.filter(f => f.status === 'issue');
      const grpOpen = fams.filter(f => f.status === 'available');
      const grpFull = fams.filter(f => f.status === 'full');
      const qrowHtml = f => `
        <div class="qrow ${f.issue ? 'bad' : ''}">
          <button type="button" class="qmain" data-act="sheet" data-sheet="${f.id}">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <strong class="serif" style="font-size:15px">${f.name}</strong>
              <span class="tag ${f.issue ? 'dn' : (f.slotsUsed >= f.slotsMax ? 'mu' : 'ol')} num">${f.slotsUsed}/${f.slotsMax}</span>
            </div>
            <div class="mu num" style="font-size:12px;margin-top:2px">${f.issue ? `<span class="wi" style="font-weight:600">${f.issue}</span>` : `${f.driveUsed} · ${f.expiryShort} · ${f.members.length} mbr`}</div>
          </button>
          <div class="qacts">
            <button type="button" class="btn ic out" title="Salin Email" aria-label="Salin email ${f.name}" data-act="copy" data-val="${f.ownerEmail}"><i class="ti ti-mail"></i></button>
            <button type="button" class="btn ic gold" title="Salin Sandi" aria-label="Salin sandi ${f.name}" data-act="copy" data-val="Sandi ${f.name}"><i class="ti ti-key"></i></button>
            <button type="button" class="btn ic out" title="Detail" aria-label="Detail ${f.name}" data-act="sheet" data-sheet="${f.id}"><i class="ti ti-chevron-right"></i></button>
          </div>
        </div>
      `;
      const body = st.page === 'cockpit' ? renderCockpitE(st, isDesk)
        : st.page === 'storage' ? renderStorageE(st)
        : st.empty ? `<div class="empty"><i class="ti ti-folders big-ic"></i><h3>Belum ada Family</h3><p>Ketuk + Family di pita atas untuk menambahkan akun pertama.</p></div>`
        : `
          <div class="sbox"><i class="ti ti-search"></i><input type="search" data-search="1" value="${st.q}" placeholder="Cari Family, email, member…" aria-label="Cari"></div>
          ${grpIssues.length ? `<section><div class="grp-hd wi"><span>Perlu Tindakan (${grpIssues.length})</span><span>Segera cek</span></div><div class="grp-box">${grpIssues.map(qrowHtml).join('')}</div></section>` : ''}
          ${grpOpen.length ? `<section><div class="grp-hd"><span>Masih Ada Slot (${grpOpen.length})</span><span class="ok num">${SUMMARY.slotsAvailable} slot kosong</span></div><div class="grp-box">${grpOpen.map(qrowHtml).join('')}</div></section>` : ''}
          ${grpFull.length ? `<section><div class="grp-hd"><span>Sudah Penuh (${grpFull.length})</span></div><div class="grp-box">${grpFull.map(qrowHtml).join('')}</div></section>` : ''}
        `;
      return `
        <div class="scr">
          <div class="body-col">
            <header class="band">
              <div class="band-top">
                <h1>Family <em>Manager</em></h1>
                <div style="display:flex;gap:6px;align-items:center">
                  <button type="button" class="band-ic" data-act="sheet" data-sheet="settings" aria-label="Pengaturan"><i class="ti ti-settings"></i></button>
                  <button type="button" class="band-add" data-act="toast" data-val="Membuka Family Baru"><i class="ti ti-plus"></i>Family</button>
                </div>
              </div>
              <div class="band-metrics">
                <div>
                  <span class="band-hero">${SUMMARY.slotsAvailable}/${SUMMARY.slotsTotal}</span>
                  <span style="font-size:12px;color:var(--bandMu);margin-left:6px">slot kosong · ${SUMMARY.driveAvail}</span>
                </div>
                <span style="font-size:11.5px;color:var(--bandGold);font-weight:600">${SUMMARY.families} Family</span>
              </div>
              <nav class="band-nav" aria-label="Pindah bagian">
                <button type="button" data-act="nav" data-val="families" ${st.page === 'families' ? 'aria-current="page"' : ''}>Families (11)</button>
                <button type="button" data-act="nav" data-val="cockpit" ${st.page === 'cockpit' ? 'aria-current="page"' : ''}>Cockpit · 1!</button>
                <button type="button" data-act="nav" data-val="storage" ${st.page === 'storage' ? 'aria-current="page"' : ''}>Drive (${SUMMARY.driveAvail})</button>
              </nav>
            </header>
            <div class="wrap">${body}</div>
          </div>
        </div>
      `;
    }
  }
];

/* ---------- render & wiring ---------- */
const gal = document.getElementById('gal');
const darkEntries = Object.entries(FINISHES).filter(([, f]) => f.mode === 'dark');
const lightEntries = Object.entries(FINISHES).filter(([, f]) => f.mode === 'light');
const opts = `<optgroup label="Dark Mode (3 Nuansa Asli)">${darkEntries.map(([k, f]) => `<option value="${k}">${f.n}</option>`).join('')}</optgroup><optgroup label="Light Mode (3 Nuansa Asli)">${lightEntries.map(([k, f]) => `<option value="${k}">${f.n}</option>`).join('')}</optgroup>`;
const allFinishEl = document.getElementById('allFinish');
allFinishEl.insertAdjacentHTML('beforeend', opts);
allFinishEl.value = 'obsidian';

let globalVp = 'hp';
let lastDark = 'obsidian';
let lastLight = 'cream';
const frames = new Map();

function syncModeButtons(mode) {
  for (const x of document.querySelectorAll('#modeSwitch button')) {
    x.setAttribute('aria-pressed', x.dataset.mode === mode);
  }
}

function applyFinish(fr, fid) {
  fr._fid = fid;
  const f = FINISHES[fid];
  const isDark = f.mode === 'dark';
  fr.style.cssText = Object.entries(f.v).map(([k, val]) => `--${k}:${val}`).join(';');
  fr.dataset.mode = f.mode;
  const it = fr.closest('.it');
  const note = it.querySelector('.src-note');
  if (note) note.textContent = f.d;
  const mini = it.querySelector('.mode-mini');
  if (mini) mini.innerHTML = isDark ? '<i class="ti ti-sun"></i> Ke Terang' : '<i class="ti ti-moon"></i> Ke Gelap';
}

function renderFrame(fr) {
  const prevScr = fr.querySelector('.body-col') || fr.querySelector('.scr');
  const scrollTop = prevScr ? prevScr.scrollTop : 0;
  const isDesk = globalVp === 'desktop';
  const isDark = FINISHES[fr._fid]?.mode === 'dark';
  fr.innerHTML = fr._E.render(fr._st, isDesk) + renderSheetE(fr._st, isDark) + (fr._st.toast ? `<div class="toast" role="status">${fr._st.toast}</div>` : '');
  const nextScr = fr.querySelector('.body-col') || fr.querySelector('.scr');
  if (nextScr) nextScr.scrollTop = scrollTop;
}

function showToast(fr, msg) {
  fr._st.toast = msg;
  renderFrame(fr);
  clearTimeout(fr._tTimer);
  fr._tTimer = setTimeout(() => { fr._st.toast = ''; renderFrame(fr); }, 1900);
}

for (const E of EVOLUTIONS) {
  const sec = document.createElement('section');
  sec.className = 'it';
  sec.id = 'evo-' + E.id;
  sec.innerHTML = `
    <h2>${E.name}</h2>
    <p class="why">${E.why}</p>
    <div class="pick">
      <button type="button" class="mode-mini" aria-label="Ganti Terang atau Gelap"></button>
      <label>Nuansa <select class="f-pick">${opts}</select></label>
      <span class="src-note"></span>
    </div>
    <div class="fr ${E.cls}"></div>
  `;
  gal.appendChild(sec);
  const fr = sec.querySelector('.fr');
  const sel = sec.querySelector('.f-pick');
  const mini = sec.querySelector('.mode-mini');
  fr._E = E;
  fr._st = { page: 'families', q: '', filter: 'all', expandedId: null, revealedId: null, sheet: null, empty: false, toast: '' };
  sel.value = 'obsidian';
  applyFinish(fr, 'obsidian');
  renderFrame(fr);
  frames.set(E.id, { fr, sel });

  sel.addEventListener('change', () => {
    applyFinish(fr, sel.value);
    renderFrame(fr);
  });

  mini.addEventListener('click', () => {
    const next = FINISHES[fr._fid].mode === 'dark' ? lastLight : lastDark;
    sel.value = next;
    applyFinish(fr, next);
    renderFrame(fr);
  });

  fr.addEventListener('click', e => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    if (btn.classList.contains('sh-bg') && e.target.closest('[data-stop]')) return;
    const act = btn.dataset.act;
    const st = fr._st;
    if (act === 'nav') { st.page = btn.dataset.val; st.sheet = null; renderFrame(fr); }
    else if (act === 'filter') { st.filter = btn.dataset.val; renderFrame(fr); }
    else if (act === 'expand') { st.expandedId = st.expandedId === btn.dataset.id ? null : btn.dataset.id; renderFrame(fr); }
    else if (act === 'reveal') { st.revealedId = st.revealedId === btn.dataset.id ? null : btn.dataset.id; renderFrame(fr); }
    else if (act === 'sheet') { st.sheet = btn.dataset.sheet; renderFrame(fr); }
    else if (act === 'closeSheet') { st.sheet = null; renderFrame(fr); }
    else if (act === 'toggleTheme') {
      const next = FINISHES[fr._fid].mode === 'dark' ? lastLight : lastDark;
      sel.value = next;
      applyFinish(fr, next);
      st.sheet = null;
      showToast(fr, `Mode ${FINISHES[next].mode === 'dark' ? 'Gelap' : 'Terang'} aktif`);
    }
    else if (act === 'copy') {
      navigator.clipboard?.writeText(btn.dataset.val).catch(() => {});
      showToast(fr, `Disalin: ${btn.dataset.val}`);
    }
    else if (act === 'toast') { showToast(fr, btn.dataset.val); }
  });

  fr.addEventListener('input', e => {
    if (e.target.matches('[data-search]')) {
      fr._st.q = e.target.value;
      const pos = e.target.selectionStart;
      renderFrame(fr);
      const inp = fr.querySelector('[data-search]');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    }
  });
}

document.getElementById('modeSwitch').addEventListener('click', e => {
  const b = e.target.closest('button[data-mode]');
  if (!b) return;
  const targetMode = b.dataset.mode;
  const fid = targetMode === 'dark' ? lastDark : lastLight;
  syncModeButtons(targetMode);
  allFinishEl.value = fid;
  for (const { fr, sel } of frames.values()) {
    sel.value = fid;
    applyFinish(fr, fid);
    renderFrame(fr);
  }
});

allFinishEl.addEventListener('change', e => {
  const val = e.target.value;
  const mode = FINISHES[val].mode;
  if (mode === 'dark') lastDark = val;
  else lastLight = val;
  syncModeButtons(mode);
  for (const { fr, sel } of frames.values()) {
    sel.value = val;
    applyFinish(fr, val);
    renderFrame(fr);
  }
});

document.getElementById('vp').addEventListener('click', e => {
  const b = e.target.closest('button[data-vp]');
  if (!b) return;
  globalVp = b.dataset.vp;
  gal.dataset.vp = globalVp;
  for (const x of document.querySelectorAll('#vp button')) x.setAttribute('aria-pressed', x === b);
  for (const { fr } of frames.values()) renderFrame(fr);
});

document.getElementById('pgSwitch').addEventListener('click', e => {
  const b = e.target.closest('button[data-page]');
  if (!b) return;
  const pg = b.dataset.page;
  for (const x of document.querySelectorAll('#pgSwitch button')) x.setAttribute('aria-pressed', x === b);
  for (const { fr } of frames.values()) { fr._st.page = pg; fr._st.sheet = null; renderFrame(fr); }
});

document.getElementById('full').addEventListener('change', e => {
  document.body.classList.toggle('full', e.target.checked);
});

document.getElementById('emp').addEventListener('change', e => {
  for (const { fr } of frames.values()) { fr._st.empty = e.target.checked; renderFrame(fr); }
});

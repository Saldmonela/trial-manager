/* Trial Manager · Galeri Set 2 (Layouts G–L × 8 Tema Baru + 8 Tema Set 1) */

const ALL_THEMES = { ...THEMES_SET2, ...THEMES };
const NAV2 = [
  { id: 'families', label: 'Families', ic: 'layout-grid', meta: '11' },
  { id: 'cockpit', label: 'Cockpit', ic: 'layers-subtract', meta: '1!', alert: true },
  { id: 'storage', label: 'Storage', ic: 'database', meta: '4%' },
  { id: 'settings', label: 'Pengaturan', ic: 'settings', meta: '' }
];

function pips2(used, max) {
  return `<span class="pips">${Array.from({ length: max }).map((_, i) =>
    `<i class="${i < used ? (used >= max ? 'full' : 'on') : ''}"></i>`).join('')}</span>`;
}

function filtFam2(st) {
  let arr = FAMILIES_SET2.slice();
  if (st.q.trim()) {
    const q = st.q.toLowerCase();
    arr = arr.filter(f => f.name.toLowerCase().includes(q) || f.ownerEmail.toLowerCase().includes(q) || f.members.some(m => m.email.toLowerCase().includes(q)));
  }
  return arr;
}

function renderRail2(st) {
  return `
    <aside class="rail" aria-label="Navigasi desktop">
      <div class="rail-brand"><i class="ti ti-folders"></i><span>Trial Manager</span></div>
      <nav class="rail-nav">
        ${NAV2.filter(n => n.id !== 'settings').map(n => `
          <button type="button" data-act="nav" data-val="${n.id}" ${st.page === n.id ? 'aria-current="page"' : ''}>
            <span><i class="ti ti-${n.ic}"></i>${n.label}</span>
            <span class="chip ${n.alert ? 'dn' : 'mu'} num">${n.meta}</span>
          </button>
        `).join('')}
      </nav>
      <div style="margin-top:auto;padding-top:10px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:8px;font-size:12px" class="mu">
        <div>${SUMMARY.syncedLabel}</div>
        <button type="button" class="btn sm out" data-act="sheet" data-sheet="settings"><i class="ti ti-settings"></i>Pengaturan &amp; PIN</button>
      </div>
    </aside>
  `;
}

function renderBNav2(st, isM3 = false) {
  if (isM3) {
    return `
      <nav class="m3nav" aria-label="Navigasi Material">
        ${NAV2.map(n => `
          <button type="button" data-act="${n.id === 'settings' ? 'sheet' : 'nav'}" data-val="${n.id}" data-sheet="settings" ${st.page === n.id ? 'aria-current="page"' : ''}>
            <span class="pill"><i class="ti ti-${n.ic}"></i></span>
            ${n.alert ? `<span class="bdg">1</span>` : ''}
            <span>${n.label}</span>
          </button>
        `).join('')}
      </nav>
    `;
  }
  return `
    <nav class="bnav" aria-label="Navigasi utama">
      ${NAV2.map(n => `
        <button type="button" data-act="${n.id === 'settings' ? 'sheet' : 'nav'}" data-val="${n.id}" data-sheet="settings" ${st.page === n.id ? 'aria-current="page"' : ''}>
          <i class="ti ti-${n.ic}"></i>
          ${n.alert ? `<span class="bdg">1</span>` : ''}
          <span>${n.label}</span>
        </button>
      `).join('')}
    </nav>
  `;
}

function renderCockpit2(st, isDesk) {
  if (st.empty) return `<div class="empty"><i class="ti ti-layers-subtract big-ic"></i><h3>Belum ada akun Cockpit</h3><p>Impor snapshot JSON dari Cockpit Tools untuk mulai memantau konflik dan cooldown 12 bulan.</p><button type="button" class="btn pri" data-act="toast" data-val="Membuka Impor Snapshot">Impor Snapshot</button></div>`;
  return `
    <div class="albar">
      <div class="left"><i class="ti ti-alert-triangle" style="font-size:18px;flex:none"></i><span><b>1 Konflik Ganda</b> di Fam 2 (2 akun pribadi aktif).</span></div>
      <button type="button" class="btn xs out" data-act="toast" data-val="Menyaring akun konflik">Lihat</button>
    </div>
    ${isDesk ? `
      <div class="cp-tbl-wrap">
        <table class="cp-tbl">
          <thead><tr><th>Akun Email</th><th>Status</th><th>Family</th><th>Cooldown 12 Bln</th><th class="r">Aksi</th></tr></thead>
          <tbody>
            ${COCKPIT.map(a => `
              <tr class="${a.conflict ? 'conf' : ''}">
                <td><div class="mono" style="font-weight:600">${a.email}</div>${a.conflict ? `<div class="dn" style="font-size:11.5px;font-weight:600">${a.conflict}</div>` : ''}</td>
                <td><span class="chip ${a.eligTone}">${a.elig}</span> <span class="chip ${a.tier === 'PRO' ? 'ok' : 'acc'}">${a.tier}</span></td>
                <td><b>${a.fam}</b><div class="mu" style="font-size:11.5px">${a.argon}</div></td>
                <td><span class="chip ${a.cdTone}">${a.cd}</span></td>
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
                <div class="mono" style="font-size:13px;font-weight:600;word-break:break-all">${a.email}</div>
                <div style="font-size:12px;margin-top:2px" class="${a.conflict ? 'dn' : 'mu'}">${a.conflict || a.fam}</div>
              </div>
              <span class="chip ${a.tier === 'PRO' ? 'ok' : 'acc'}">${a.tier}</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:5px">
              <span class="chip ${a.eligTone}">${a.elig}</span>
              <span class="chip ${a.cdTone}">${a.cd}</span>
              <span class="chip mu">${a.argon}</span>
            </div>
            <div style="display:flex;gap:8px">
              <button type="button" class="btn sm ${a.primaryCta ? 'pri' : 'out'}" style="flex:1" data-act="toast" data-val="${a.cta}: ${a.email}">${a.cta}</button>
              <button type="button" class="btn sm out" aria-label="Riwayat" data-act="toast" data-val="Riwayat Cooldown: ${a.email}"><i class="ti ti-history"></i></button>
            </div>
          </article>
        `).join('')}
      </div>
    `}
  `;
}

function renderStorage2(st) {
  if (st.empty) return `<div class="empty"><i class="ti ti-cloud big-ic"></i><h3>Belum ada Google Drive terhubung</h3><p>Hubungkan akun Drive untuk memantau total kapasitas pool secara otomatis.</p><button type="button" class="btn pri" data-act="toast" data-val="Hubungkan Google Drive">Hubungkan Drive</button></div>`;
  return `
    <section class="st-pool">
      <div style="display:flex;justify-content:space-between;align-items:baseline">
        <div><div class="mu" style="font-size:12px">Total Pool (11 Akun)</div><div class="num" style="font-size:23px;font-weight:800">${SUMMARY.driveUsed} <span class="mu" style="font-size:13px;font-weight:500">/ ${SUMMARY.driveTotal}</span></div></div>
        <span class="chip ok num">${SUMMARY.drivePct}% terpakai</span>
      </div>
      <div class="pbar"><span class="ok" style="width:7%"></span></div>
      <div style="display:flex;justify-content:space-between;font-size:12px" class="mu num"><span>Tersedia <b style="color:var(--ink)">${SUMMARY.driveAvail}</b></span><span class="dn" style="font-weight:600">1 akun 15 GB</span></div>
    </section>
    <div class="st-list">
      ${STORAGE.map(s => `
        <article class="st-item ${s.issue ? 'bad' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
            <div style="min-width:0">
              <div style="font-weight:700;display:flex;gap:6px;align-items:center;flex-wrap:wrap"><span>${s.name}</span>${s.issue ? `<span class="chip dn">${s.issue}</span>` : ''}</div>
              <div class="mu mono" style="font-size:11.5px;margin-top:2px;overflow:hidden;text-overflow:ellipsis">${s.email} · ${s.fam}</div>
            </div>
            <span class="num ${s.tone}" style="font-weight:700">${s.pct}%</span>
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

function renderSheet2(st) {
  if (!st.sheet) return '';
  if (st.sheet === 'settings') {
    return `
      <div class="sh-bg" data-act="closeSheet">
        <div class="sh-card" data-stop="1">
          <div class="sh-grip"></div>
          <div class="sh-hd"><h3>Pengaturan &amp; Aksi Cepat</h3><button type="button" class="btn xs out" data-act="closeSheet">Tutup</button></div>
          <button type="button" class="btn pri" data-act="toast" data-val="Menyinkronkan semua Drive…"><i class="ti ti-refresh"></i>Sync Semua Google Drive</button>
          <button type="button" class="btn out" data-act="toast" data-val="Membuka pengaturan PIN /connect"><i class="ti ti-key"></i>Atur PIN Koneksi Drive</button>
          <button type="button" class="btn out" data-act="toast" data-val="Keluar akun admin"><i class="ti ti-logout"></i>Keluar</button>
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
          <div>
            <h3>${f.name}</h3>
            <div class="mu num" style="font-size:12.5px;margin-top:2px">${f.slotsUsed}/${f.slotsMax} slot · Exp ${f.expiryDate}</div>
          </div>
          <button type="button" class="btn xs out" data-act="closeSheet">Tutup</button>
        </div>
        ${f.issue ? `<div class="chip dn" style="align-self:flex-start"><i class="ti ti-alert-triangle"></i>${f.issue}</div>` : ''}
        <div class="sh-row">
          <div style="min-width:0"><div class="mu" style="font-size:11px">Email Owner</div><div class="mono" style="font-weight:600;overflow:hidden;text-overflow:ellipsis">${rev ? f.ownerEmail : f.ownerMasked}</div></div>
          <div style="display:flex;gap:6px;flex:none">
            <button type="button" class="btn xs out" data-act="reveal" data-id="${f.id}">${rev ? 'Tutup' : 'Lihat'}</button>
            <button type="button" class="btn xs pri" data-act="copy" data-val="${f.ownerEmail}">Salin</button>
          </div>
        </div>
        <div class="sh-row">
          <div><div class="mu" style="font-size:11px">Sandi &amp; Drive Pool</div><div class="num" style="font-weight:600">•••••••• · ${f.driveUsed} / ${f.driveTotal}</div></div>
          <button type="button" class="btn xs ton" data-act="copy" data-val="Sandi ${f.name}">Salin Sandi</button>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <b style="font-size:13px">Member (${f.members.length}/${f.slotsMax})</b>
            <button type="button" class="btn xs ton" data-act="toast" data-val="Tambah Member ke ${f.name}"><i class="ti ti-user-plus"></i>Tambah</button>
          </div>
          <div class="sh-mem">
            ${f.members.length ? f.members.map(m => `
              <div class="sh-row">
                <span class="mono" style="font-size:12px;overflow:hidden;text-overflow:ellipsis">${m.email}</span>
                ${m.cd ? `<span class="chip ${m.cdTone}">${m.cd}</span>` : `<span class="chip mu">${m.role}</span>`}
              </div>
            `).join('') : `<div class="mu" style="font-size:12.5px">Belum ada member — ${f.slotsMax - f.slotsUsed} slot kosong.</div>`}
          </div>
        </div>
        <div style="display:flex;gap:8px;padding-top:6px;border-top:1px solid var(--line)">
          <button type="button" class="btn sm out" style="flex:1" data-act="toast" data-val="Edit ${f.name}"><i class="ti ti-pencil"></i>Edit</button>
          <button type="button" class="btn sm out" style="flex:1" data-act="toast" data-val="Sync Drive ${f.name}"><i class="ti ti-refresh"></i>Sync</button>
          <button type="button" class="btn sm out dn" data-act="toast" data-val="Konfirmasi Hapus ${f.name}" aria-label="Hapus"><i class="ti ti-trash"></i></button>
        </div>
      </div>
    </div>
  `;
}

const LAYOUTS2 = [
  {
    id: 'G', name: 'Kartu Dompet + Laci Bawah', th: 'starbucks', cls: 'LG has-rail',
    why: 'Daftar selalu ramping dan rapi karena detail kredensial & member dibuka di Bottom Sheet saat kartu diketuk (bukan memanjang di halaman). Di atas cukup satu kapsul ringkasan berwarna + kolom cari.',
    render(st, isDesk) {
      const fams = filtFam2(st);
      const body = st.page === 'cockpit' ? renderCockpit2(st, isDesk)
        : st.page === 'storage' ? renderStorage2(st)
        : st.empty ? `<div class="empty"><i class="ti ti-wallet big-ic"></i><h3>Belum ada Family</h3><p>Tambahkan Family pertama untuk mulai memantau slot dan kuota.</p><button type="button" class="btn pri" data-act="toast" data-val="Tambah Family">Tambah Family</button></div>`
        : `
          <div class="g-pill-sum">
            <span><b>${SUMMARY.slotsAvailable}/${SUMMARY.slotsTotal}</b> slot kosong · <b>${SUMMARY.driveAvail}</b></span>
            <button type="button" class="btn xs pri" style="min-height:28px" data-act="toast" data-val="Membuka Tambah Family">+ Family</button>
          </div>
          <div class="sbox"><i class="ti ti-search"></i><input type="search" data-search="1" value="${st.q}" placeholder="Cari Family atau email…" aria-label="Cari"></div>
          <div class="g-passes">
            ${fams.map(f => `
              <button type="button" class="pass ${f.issue ? 'bad' : ''}" data-act="sheet" data-sheet="${f.id}">
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:15px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span>${f.name}</span>
                    <span class="chip ${f.expiryTone} num">${f.expiryShort}</span>
                  </div>
                  <div class="mu num" style="font-size:12px;margin-top:4px">${f.issue ? `<span class="dn" style="font-weight:600">${f.issue}</span>` : `Drive ${f.driveUsed}/${f.driveTotal} · ${f.members.length} member`}</div>
                  <div style="margin-top:6px">${pips2(f.slotsUsed, f.slotsMax)}</div>
                </div>
                <div class="pass-slot">
                  ${f.slotsUsed}/${f.slotsMax}
                  <small>Ketuk detail</small>
                </div>
              </button>
            `).join('')}
          </div>
        `;
      return `
        <div class="scr">
          ${renderRail2(st)}
          <div class="body-col">
            <div class="g-wrap">${body}</div>
            <div class="grow"></div>
            ${renderBNav2(st)}
          </div>
        </div>
      `;
    }
  },
  {
    id: 'H', name: 'Pita Cari & Grup Status Otomatis', th: 'slack', cls: 'LH',
    why: 'Kolom pencarian menyatu di dalam pita header berwarna (hemat ruang vertikal HP), dan daftar Family langsung dikelompokkan otomatis: Perlu Tindakan → Masih Ada Slot → Penuh. Nol klik filter untuk cek cepat.',
    render(st, isDesk) {
      const fams = filtFam2(st);
      const grpIssues = fams.filter(f => f.status === 'issue');
      const grpOpen = fams.filter(f => f.status === 'available');
      const grpFull = fams.filter(f => f.status === 'full');
      const rowHtml = f => `
        <button type="button" class="h-row" data-act="sheet" data-sheet="${f.id}">
          <div style="min-width:0;text-align:left">
            <div style="font-weight:700;font-size:14px">${f.name}</div>
            <div class="mu num" style="font-size:12px;margin-top:2px">${f.issue || `${f.driveUsed}/${f.driveTotal} · Exp ${f.expiryDate}`}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex:none">
            <span class="chip ${f.issue ? 'dn' : (f.slotsUsed >= f.slotsMax ? 'mu' : 'ok')} num">${f.slotsUsed}/${f.slotsMax}</span>
            <i class="ti ti-chevron-right mu"></i>
          </div>
        </button>
      `;
      const body = st.page === 'cockpit' ? renderCockpit2(st, isDesk)
        : st.page === 'storage' ? renderStorage2(st)
        : st.empty ? `<div class="empty"><i class="ti ti-folders big-ic"></i><h3>Belum ada Family</h3><p>Ketuk + di pojok kanan atas untuk menambahkan Family.</p></div>`
        : `
          ${grpIssues.length ? `<section class="h-grp"><h3 class="dn"><span>Perlu Tindakan (${grpIssues.length})</span><span>Segera cek</span></h3><div class="h-list">${grpIssues.map(rowHtml).join('')}</div></section>` : ''}
          ${grpOpen.length ? `<section class="h-grp"><h3><span>Masih Ada Slot (${grpOpen.length})</span><span class="ok num">${SUMMARY.slotsAvailable} slot kosong</span></h3><div class="h-list">${grpOpen.map(rowHtml).join('')}</div></section>` : ''}
          ${grpFull.length ? `<section class="h-grp"><h3><span>Sudah Penuh (${grpFull.length})</span></h3><div class="h-list">${grpFull.map(rowHtml).join('')}</div></section>` : ''}
        `;
      return `
        <div class="scr">
          <header class="h-bar">
            <div class="h-srow">
              <div class="h-sbox"><i class="ti ti-search"></i><input type="search" data-search="1" value="${st.q}" placeholder="Cari di Trial Manager…" aria-label="Cari"></div>
              <button type="button" class="btn ic h-icbtn" data-act="sheet" data-sheet="settings" aria-label="Pengaturan"><i class="ti ti-settings"></i></button>
              <button type="button" class="btn sm pri" style="min-height:38px" data-act="toast" data-val="Membuka Tambah Family" aria-label="Tambah Family"><i class="ti ti-plus"></i></button>
            </div>
            <nav class="h-pills" aria-label="Pindah halaman">
              <button type="button" data-act="nav" data-val="families" ${st.page === 'families' ? 'aria-current="page"' : ''}>Families (11)</button>
              <button type="button" data-act="nav" data-val="cockpit" ${st.page === 'cockpit' ? 'aria-current="page"' : ''}>Cockpit · 1!</button>
              <button type="button" data-act="nav" data-val="storage" ${st.page === 'storage' ? 'aria-current="page"' : ''}>Storage (${SUMMARY.driveAvail})</button>
            </nav>
          </header>
          <div class="h-body">${body}</div>
        </div>
      `;
    }
  },
  {
    id: 'I', name: 'Material Tonal Android', th: 'gmail', cls: 'LI has-rail',
    why: 'Terasa seperti aplikasi Android asli (Material You 3): bar pencarian kapsul di paling atas, permukaan tonal lembut tanpa banyak garis batas, Extended FAB di kanan bawah, dan indikator pil di Bottom Nav.',
    render(st, isDesk) {
      const fams = filtFam2(st);
      const body = st.page === 'cockpit' ? renderCockpit2(st, isDesk)
        : st.page === 'storage' ? renderStorage2(st)
        : st.empty ? `<div class="empty"><i class="ti ti-folders big-ic"></i><h3>Belum ada Family</h3><p>Ketuk tombol Family Baru di kanan bawah untuk memulai.</p></div>`
        : `
          <div class="i-tonal-row num">
            <div class="i-stat"><span>Slot Kosong</span><b class="ok">${SUMMARY.slotsAvailable}/${SUMMARY.slotsTotal}</b></div>
            <div class="i-stat"><span>Sisa Drive</span><b>${SUMMARY.driveAvail}</b></div>
            <div class="i-stat"><span>Masalah</span><b class="dn">${SUMMARY.issues}</b></div>
          </div>
          <div class="i-list">
            ${fams.map(f => `
              <button type="button" class="i-card ${f.issue ? 'bad' : ''}" data-act="sheet" data-sheet="${f.id}">
                <span class="i-badge">${f.slotsUsed}/${f.slotsMax}</span>
                <div style="flex:1;min-width:0">
                  <div style="font-weight:700;font-size:14.5px;display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f.name}</span>
                    <span class="chip ${f.expiryTone} num">${f.expiryShort}</span>
                  </div>
                  <div class="mu num" style="font-size:12px;margin-top:3px">${f.issue ? `<span class="dn" style="font-weight:600">${f.issue}</span>` : `${f.driveUsed}/${f.driveTotal} · ${f.members.length} member · ${f.expiryDate}`}</div>
                </div>
              </button>
            `).join('')}
          </div>
        `;
      return `
        <div class="scr">
          ${renderRail2(st)}
          <div class="body-col">
            <div class="i-wrap">
              <div class="i-searchpill">
                <i class="ti ti-search mu" style="font-size:18px"></i>
                <input type="search" data-search="1" value="${st.q}" placeholder="Telusuri Family, email, member…" aria-label="Cari">
                <button type="button" class="i-av" data-act="sheet" data-sheet="settings" aria-label="Pengaturan">SL</button>
              </div>
              ${body}
            </div>
            <div class="grow"></div>
            ${renderBNav2(st, true)}
          </div>
        </div>
        <button type="button" class="i-efab" data-act="toast" data-val="Membuka Tambah Family"><i class="ti ti-plus" style="font-size:18px"></i>Family Baru</button>
      `;
    }
  },
  {
    id: 'J', name: 'Catatan Grup Lipat', th: 'notes', cls: 'LJ has-rail',
    why: 'Hangat dan tenang seperti Apple Notes. Daftar Family dikelompokkan dalam folder/grup yang bisa dilipat-buka sehingga lo bisa menyembunyikan Family yang sudah penuh dan fokus hanya pada yang aktif.',
    render(st, isDesk) {
      const fams = filtFam2(st);
      const groups = [
        { k: 'issue', label: 'Perlu Tindakan', ic: 'alert-triangle', items: fams.filter(f => f.status === 'issue') },
        { k: 'available', label: 'Ada Slot Kosong', ic: 'folder-open', items: fams.filter(f => f.status === 'available') },
        { k: 'full', label: 'Sudah Penuh', ic: 'folder-check', items: fams.filter(f => f.status === 'full') }
      ];
      const body = st.page === 'cockpit' ? renderCockpit2(st, isDesk)
        : st.page === 'storage' ? renderStorage2(st)
        : st.empty ? `<div class="empty"><i class="ti ti-notes big-ic"></i><h3>Belum ada catatan Family</h3><p>Tambahkan Family pertama untuk mulai mencatat slot &amp; cooldown.</p><button type="button" class="btn pri" data-act="toast" data-val="Tambah Family">Tambah Family</button></div>`
        : `
          <div class="sbox"><i class="ti ti-search"></i><input type="search" data-search="1" value="${st.q}" placeholder="Cari di semua grup…" aria-label="Cari"></div>
          <div class="j-acc">
            ${groups.filter(g => g.items.length).map(g => {
              const closed = st.closedGrps[g.k];
              return `
                <section>
                  <button type="button" class="j-grp-hd" data-act="toggleGrp" data-val="${g.k}">
                    <span class="${g.k === 'issue' ? 'dn' : ''}">${g.label} (${g.items.length})</span>
                    <i class="ti ti-chevron-${closed ? 'right' : 'down'} mu"></i>
                  </button>
                  ${!closed ? `
                    <div class="j-box">
                      ${g.items.map(f => `
                        <button type="button" class="j-row" data-act="sheet" data-sheet="${f.id}">
                          <div style="display:flex;align-items:center;gap:10px;min-width:0;text-align:left">
                            <span class="j-ico"><i class="ti ti-${g.ic}"></i></span>
                            <div style="min-width:0">
                              <div style="font-weight:700;font-size:14px">${f.name}</div>
                              <div class="mu num" style="font-size:12px">${f.issue || `${f.slotsUsed}/${f.slotsMax} slot · ${f.driveUsed}`}</div>
                            </div>
                          </div>
                          <span class="chip ${f.expiryTone} num">${f.expiryShort}</span>
                        </button>
                      `).join('')}
                    </div>
                  ` : ''}
                </section>
              `;
            }).join('')}
          </div>
        `;
      return `
        <div class="scr">
          ${renderRail2(st)}
          <div class="body-col">
            <div class="j-wrap">
              <header class="j-hd">
                <h1>${st.page === 'cockpit' ? 'Cockpit' : st.page === 'storage' ? 'Drive' : 'Families'}</h1>
                <button type="button" class="btn sm pri" data-act="toast" data-val="Tambah Family Baru"><i class="ti ti-plus"></i>Baru</button>
              </header>
              ${body}
            </div>
            <div class="grow"></div>
            ${renderBNav2(st)}
          </div>
        </div>
      `;
    }
  },
  {
    id: 'K', name: 'Ubin Mini 2-Kolom (6 Family Sekaligus)', th: 'airbnb', cls: 'LK has-rail',
    why: 'Jawaban langsung untuk keluhan kotak terlalu besar di HP: setiap Family tampil sebagai ubin kompak 2 kolom sehingga 6 Family langsung terbaca sekaligus tanpa scroll. Ketuk ubin untuk buka detail lengkap & salin di Bottom Sheet.',
    render(st, isDesk) {
      const fams = filtFam2(st);
      const body = st.page === 'cockpit' ? renderCockpit2(st, isDesk)
        : st.page === 'storage' ? renderStorage2(st)
        : st.empty ? `<div class="empty"><i class="ti ti-layout-grid big-ic"></i><h3>Belum ada ubin Family</h3><p>Tambahkan Family pertama untuk mulai mengisi grid.</p><button type="button" class="btn pri" data-act="toast" data-val="Tambah Family">Tambah Family</button></div>`
        : `
          <div class="sbox"><i class="ti ti-search"></i><input type="search" data-search="1" value="${st.q}" placeholder="Cari ubin Family atau email…" aria-label="Cari"></div>
          <div class="k-tiles">
            ${fams.map(f => `
              <button type="button" class="ktile ${f.issue ? 'bad' : ''}" data-act="sheet" data-sheet="${f.id}">
                <div class="kt-top">
                  <span class="chip ${f.issue ? 'dn' : f.expiryTone} num">${f.issue ? 'Cek!' : f.expiryShort}</span>
                  <i class="ti ti-chevron-right mu" style="font-size:14px"></i>
                </div>
                <div class="kt-slot">${f.slotsUsed}<span class="mu" style="font-size:13px;font-weight:600">/${f.slotsMax}</span></div>
                <div>
                  <div class="kt-name">${f.name}</div>
                  <div class="kt-meta num">${f.driveUsed} · ${f.members.length} mbr</div>
                </div>
                <div class="pbar"><span class="${f.issue ? 'dn' : (f.slotsUsed >= f.slotsMax ? 'warn' : '')}" style="width:${Math.max((f.slotsUsed / f.slotsMax) * 100, 8)}%"></span></div>
              </button>
            `).join('')}
          </div>
        `;
      return `
        <div class="scr">
          ${renderRail2(st)}
          <div class="body-col">
            <div class="k-wrap">
              <header class="k-hd">
                <div>
                  <h1>${st.page === 'cockpit' ? 'Cockpit' : st.page === 'storage' ? 'Google Drive' : 'Families'}</h1>
                  <div class="mu num" style="font-size:12px">${SUMMARY.slotsAvailable}/${SUMMARY.slotsTotal} slot · ${SUMMARY.driveAvail} sisa</div>
                </div>
                <button type="button" class="btn sm pri" data-act="toast" data-val="Tambah Family"><i class="ti ti-plus"></i>Baru</button>
              </header>
              ${body}
            </div>
            <div class="grow"></div>
            ${renderBNav2(st)}
          </div>
        </div>
      `;
    }
  },
  {
    id: 'L', name: 'Monokrom Presisi + 1-Ketuk Salin', th: 'cal', cls: 'LL',
    why: 'Paling cepat buat skenario salin email/sandi saat di luar rumah: tombol salin Email & Sandi langsung hadir di kanan setiap baris tanpa perlu membuka kartu. Warna hanya muncul pada status data (aman/warning/konflik).',
    render(st, isDesk) {
      const fams = filtFam2(st);
      const body = st.page === 'cockpit' ? renderCockpit2(st, isDesk)
        : st.page === 'storage' ? renderStorage2(st)
        : st.empty ? `<div class="empty"><i class="ti ti-list big-ic"></i><h3>Daftar kosong</h3><p>Tambahkan Family pertama untuk mulai mengelola akun.</p></div>`
        : `
          <div class="sbox"><i class="ti ti-search"></i><input type="search" data-search="1" value="${st.q}" placeholder="Cari Family, email, member…" aria-label="Cari"></div>
          <div class="l-rows">
            ${fams.map(f => `
              <div class="l-row">
                <button type="button" class="l-main" data-act="sheet" data-sheet="${f.id}">
                  <div style="font-weight:700;font-size:14px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span>${f.name}</span>
                    ${f.issue ? `<span class="chip dn">Cek</span>` : `<span class="chip ${f.expiryTone} num">${f.expiryShort}</span>`}
                  </div>
                  <div class="mu num" style="font-size:12px;margin-top:2px">${f.slotsUsed}/${f.slotsMax} slot · ${f.driveUsed} · ${f.members.length} mbr</div>
                </button>
                <div class="l-qacts">
                  <button type="button" class="btn ic out" title="Salin Email Owner" aria-label="Salin email ${f.name}" data-act="copy" data-val="${f.ownerEmail}"><i class="ti ti-mail"></i></button>
                  <button type="button" class="btn ic out" title="Salin Sandi" aria-label="Salin sandi ${f.name}" data-act="copy" data-val="Sandi ${f.name}"><i class="ti ti-key"></i></button>
                  <button type="button" class="btn ic ton" title="Detail & Member" aria-label="Detail ${f.name}" data-act="sheet" data-sheet="${f.id}"><i class="ti ti-chevron-right"></i></button>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      return `
        <div class="scr">
          <div class="body-col">
            <div class="l-wrap">
              <div class="l-top">
                <div>
                  <div class="mu" style="font-size:12px">Trial Manager · ${SUMMARY.driveAvail} sisa</div>
                  <div class="l-hero num">${SUMMARY.slotsAvailable} <span class="mu" style="font-size:15px;font-weight:500">slot kosong</span></div>
                </div>
                <div style="display:flex;gap:6px">
                  <button type="button" class="btn ic out" data-act="sheet" data-sheet="settings" aria-label="Pengaturan"><i class="ti ti-settings"></i></button>
                  <button type="button" class="btn sm pri" data-act="toast" data-val="Tambah Family"><i class="ti ti-plus"></i>Baru</button>
                </div>
              </div>
              <nav class="l-seg" aria-label="Pindah bagian">
                <button type="button" data-act="nav" data-val="families" ${st.page === 'families' ? 'aria-current="page"' : ''}>Families</button>
                <button type="button" data-act="nav" data-val="cockpit" ${st.page === 'cockpit' ? 'aria-current="page"' : ''}>Cockpit <span class="dn">•</span></button>
                <button type="button" data-act="nav" data-val="storage" ${st.page === 'storage' ? 'aria-current="page"' : ''}>Storage</button>
              </nav>
              ${body}
            </div>
          </div>
        </div>
      `;
    }
  }
];

/* ---------- render & wiring ---------- */
const gal = document.getElementById('gal');
const opts2 = `<optgroup label="8 Tema Baru (Set 2)">${Object.entries(THEMES_SET2).map(([k, t]) => `<option value="${k}">${t.n} · ${t.d}</option>`).join('')}</optgroup><optgroup label="8 Tema Set 1">${Object.entries(THEMES).map(([k, t]) => `<option value="${k}">${t.n} · ${t.d}</option>`).join('')}</optgroup>`;
document.getElementById('allTheme').insertAdjacentHTML('beforeend', opts2);

let globalVp = 'hp';
const frames = new Map();

function applyTheme(fr, tid) {
  fr._tid = tid;
  const t = ALL_THEMES[tid];
  const v = { tonal: `color-mix(in srgb, ${t.v.acc} 12%, ${t.v.card})`, tonalInk: t.v.acc, ...t.v };
  fr.style.cssText = Object.entries(v).map(([k, val]) => `--${k}:${val}`).join(';');
  const note = fr.closest('.it').querySelector('.src-note');
  if (note) note.textContent = `Sumber: ${t.src}`;
}

function renderFrame(fr) {
  const prevScr = fr.querySelector('.body-col') || fr.querySelector('.scr');
  const scrollTop = prevScr ? prevScr.scrollTop : 0;
  const isDesk = globalVp === 'desktop';
  fr.innerHTML = fr._L.render(fr._st, isDesk) + renderSheet2(fr._st) + (fr._st.toast ? `<div class="toast" role="status">${fr._st.toast}</div>` : '');
  const nextScr = fr.querySelector('.body-col') || fr.querySelector('.scr');
  if (nextScr) nextScr.scrollTop = scrollTop;
}

function showToast(fr, msg) {
  fr._st.toast = msg;
  renderFrame(fr);
  clearTimeout(fr._tTimer);
  fr._tTimer = setTimeout(() => { fr._st.toast = ''; renderFrame(fr); }, 1900);
}

LAYOUTS2.forEach(L => {
  const it = document.createElement('article');
  it.className = 'it';
  it.id = 'layout-' + L.id;
  it.innerHTML = `
    <h2>${L.id} · ${L.name}</h2>
    <p class="why">${L.why}</p>
    <div class="pick">
      <label>Tema <select data-l="${L.id}">${opts2}</select></label>
      <span class="src-note"></span>
    </div>
    <div class="fr ${L.cls}" id="fr-${L.id}" role="region" aria-label="Prototype Layout ${L.id} ${L.name}"></div>
  `;
  gal.appendChild(it);
  const fr = it.querySelector('.fr');
  const sel = it.querySelector('select');
  fr._L = L;
  fr._st = { page: 'families', q: '', sheet: null, revealedId: null, closedGrps: {}, empty: false, toast: '' };
  frames.set(L.id, fr);
  sel.value = L.th;
  applyTheme(fr, L.th);
  renderFrame(fr);
  sel.addEventListener('change', () => { applyTheme(fr, sel.value); renderFrame(fr); });
});

gal.addEventListener('click', e => {
  if (e.target.closest('[data-stop]') && !e.target.closest('[data-act]')) return;
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const fr = btn.closest('.fr');
  if (!fr) return;
  const act = btn.dataset.act;
  const st = fr._st;

  if (act === 'nav') { st.page = btn.dataset.val; st.sheet = null; renderFrame(fr); }
  else if (act === 'sheet') { st.sheet = btn.dataset.sheet; renderFrame(fr); }
  else if (act === 'closeSheet') { st.sheet = null; renderFrame(fr); }
  else if (act === 'reveal') { st.revealedId = st.revealedId === btn.dataset.id ? null : btn.dataset.id; renderFrame(fr); }
  else if (act === 'copy') { showToast(fr, 'Disalin: ' + btn.dataset.val); }
  else if (act === 'toast') { st.sheet = null; showToast(fr, btn.dataset.val); }
  else if (act === 'toggleGrp') { st.closedGrps[btn.dataset.val] = !st.closedGrps[btn.dataset.val]; renderFrame(fr); }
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

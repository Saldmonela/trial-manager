/* Trial Manager · 8 tema Light Mode dari file DESIGN.md produk nyata + data representatif
   Sumber token:
   - meliwat/awesome-ios-design-md: Things 3, Dropbox, Todoist, Monzo
   - VoltAgent/awesome-design-md:   Wise, Airtable, PostHog, Coinbase
   Seluruh pasangan kontras teks utama, sekunder, aksen, dan tombol sudah dicek >= 4.5:1 (WCAG 2.1 AA). */

const FONT = {
  inter: 'Inter, system-ui, -apple-system, sans-serif',
  tight: '"Inter Tight", Inter, system-ui, sans-serif',
  jakarta: '"Plus Jakarta Sans", Inter, system-ui, sans-serif',
  plex: '"IBM Plex Sans", system-ui, sans-serif',
  pub: '"Public Sans", system-ui, sans-serif',
  source: '"Source Sans 3", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace'
};

const THEMES = {
  things: {
    n: 'Things 3',
    src: 'meliwat/awesome-ios-design-md (iOS Productivity)',
    d: 'putih tenang, biru ramah',
    v: {
      bg: '#FFFFFF', cv: '#F5F6F8', card: '#FFFFFF', soft: '#ECEEF2',
      line: '#E6E7EB', cb: '1px solid #E6E7EB',
      ink: '#1D1D1F', mu: '#5F6066',
      acc: '#1F62D6', pri: '#1F62D6', onp: '#FFFFFF',
      hb: '#1F62D6', hf: '#FFFFFF', hm: '#EBF2FF',
      ok: '#146C3C', warn: '#9A5200', dn: '#C5221F',
      cr: '12px', br: '10px', f: FONT.inter, nf: FONT.inter, nw: '700'
    }
  },
  wise: {
    n: 'Wise',
    src: 'VoltAgent/awesome-design-md',
    d: 'kanvas sage, kartu putih 24px, limau',
    v: {
      bg: '#FFFFFF', cv: '#E8EBE6', card: '#FFFFFF', soft: '#E3E7E0',
      line: '#E2E5DF', cb: '1px solid transparent',
      ink: '#0E0F0C', mu: '#454745',
      acc: '#163300', pri: '#9FE870', onp: '#163300',
      hb: '#163300', hf: '#FFFFFF', hm: '#CFE3C0',
      ok: '#054D28', warn: '#6E4E00', dn: '#A72027',
      cr: '24px', br: '24px', f: FONT.inter, nf: FONT.inter, nw: '800'
    }
  },
  monzo: {
    n: 'Monzo',
    src: 'meliwat/awesome-ios-design-md (iOS Finance)',
    d: 'pita navy, abu sejuk, hot coral',
    v: {
      bg: '#F6F7F9', cv: '#EEF0F3', card: '#FFFFFF', soft: '#E6E9EE',
      line: '#E1E5EA', cb: '1px solid #E1E5EA',
      ink: '#14233C', mu: '#526178',
      acc: '#C4123D', pri: '#FF4D73', onp: '#14233C',
      hb: '#14233C', hf: '#FFFFFF', hm: '#B8C4D6',
      ok: '#136F5B', warn: '#945200', dn: '#B91C32',
      cr: '16px', br: '14px', f: FONT.jakarta, nf: FONT.jakarta, nw: '700'
    }
  },
  todoist: {
    n: 'Todoist',
    src: 'meliwat/awesome-ios-design-md (iOS Tasks)',
    d: 'putih bersih, merah carmine aksi',
    v: {
      bg: '#FFFFFF', cv: '#FAFAFA', card: '#FFFFFF', soft: '#F0F0F0',
      line: '#EAEAEA', cb: '1px solid #EAEAEA',
      ink: '#202020', mu: '#616161',
      acc: '#C43B2E', pri: '#C43B2E', onp: '#FFFFFF',
      hb: '#B83326', hf: '#FFFFFF', hm: '#FFEAE8',
      ok: '#057A24', warn: '#9C5700', dn: '#B82E24',
      cr: '10px', br: '10px', f: FONT.inter, nf: FONT.inter, nw: '700'
    }
  },
  airtable: {
    n: 'Airtable',
    src: 'VoltAgent/awesome-design-md',
    d: 'putih kerja, tombol tinta gelap',
    v: {
      bg: '#FFFFFF', cv: '#F5F7FA', card: '#FFFFFF', soft: '#E8ECF2',
      line: '#DDDDDD', cb: '1px solid #DDDDDD',
      ink: '#181D26', mu: '#505662',
      acc: '#1B61C9', pri: '#181D26', onp: '#FFFFFF',
      hb: '#181D26', hf: '#FFFFFF', hm: '#C3C9D4',
      ok: '#006400', warn: '#8F5200', dn: '#AA2D00',
      cr: '10px', br: '10px', f: FONT.pub, nf: FONT.pub, nw: '700'
    }
  },
  dropbox: {
    n: 'Dropbox',
    src: 'meliwat/awesome-ios-design-md (iOS Cloud)',
    d: 'putih, grup krem, biru #0061FF',
    v: {
      bg: '#FFFFFF', cv: '#F7F5F2', card: '#FFFFFF', soft: '#ECE8E1',
      line: '#E6E1DA', cb: '1px solid #E6E1DA',
      ink: '#1E1919', mu: '#5C5752',
      acc: '#0061FF', pri: '#0061FF', onp: '#FFFFFF',
      hb: '#1E1919', hf: '#FFFFFF', hm: '#C9C3BC',
      ok: '#0E6B3A', warn: '#9B5100', dn: '#C2252A',
      cr: '12px', br: '10px', f: FONT.plex, nf: FONT.plex, nw: '600'
    }
  },
  posthog: {
    n: 'PostHog',
    src: 'VoltAgent/awesome-design-md',
    d: 'tulang hangat, garis 1px, amber',
    v: {
      bg: '#EEEFE9', cv: '#E5E7E0', card: '#FFFFFF', soft: '#E1E3DB',
      line: '#C5C7BD', cb: '1px solid #C5C7BD',
      ink: '#23251D', mu: '#54564B',
      acc: '#1D4ED8', pri: '#F7A501', onp: '#23251D',
      hb: '#F7A501', hf: '#23251D', hm: '#4A3908',
      ok: '#146B38', warn: '#8A4D00', dn: '#B42318',
      cr: '8px', br: '8px', f: FONT.plex, nf: FONT.tight, nw: '700'
    }
  },
  coinbase: {
    n: 'Coinbase',
    src: 'VoltAgent/awesome-design-md',
    d: 'putih bersih, biru #0052FF, mono',
    v: {
      bg: '#FFFFFF', cv: '#F4F5F7', card: '#FFFFFF', soft: '#EEF0F3',
      line: '#DEE1E6', cb: '1px solid #DEE1E6',
      ink: '#0A0B0D', mu: '#565C68',
      acc: '#0052FF', pri: '#0052FF', onp: '#FFFFFF',
      hb: '#0052FF', hf: '#FFFFFF', hm: '#E8F0FF',
      ok: '#066E43', warn: '#8F5500', dn: '#CF202F',
      cr: '14px', br: '999px', f: FONT.inter, nf: FONT.mono, nw: '600'
    }
  }
};

/* ---------- data representatif sesuai layar aktual Owner ---------- */
const SUMMARY = {
  families: 11,
  fullFamilies: 3,
  slotsAvailable: 29,
  slotsTotal: 55,
  members: 26,
  issues: 2,
  conflicts: 1,
  cockpitTotal: 17,
  cockpitFreeReady: 5,
  cockpitUniquePct: 50,
  cockpitCooldown: 1,
  driveUsed: '2,6 TB',
  driveAvail: '57,5 TB',
  driveTotal: '60,1 TB',
  drivePct: 4,
  syncedLabel: 'Disinkron 2 mnt lalu'
};

const FAMILIES = [
  {
    id: 'fam-25', code: 'F25', name: 'Family 25', note: 'Google AI Pro',
    slotsUsed: 1, slotsMax: 5, expiryShort: '2 thn', expiryDate: '20 Nov 2028', expiryTone: 'ok',
    driveUsed: '20,2 GB', driveTotal: '5,0 TB', drivePct: 1, driveOk: true,
    ownerEmail: 'qulhu969@gmail.com', ownerMasked: 'qu••••••@gmail.com',
    status: 'available', issue: null,
    members: [
      { email: 'qulhu999@gmail.com', role: 'Pribadi', cd: 'Aman · 1x pindah', cdTone: 'ok' }
    ]
  },
  {
    id: 'fam-plan-25', code: 'FP', name: 'Family plan 25', note: 'Google AI Pro',
    slotsUsed: 0, slotsMax: 5, expiryShort: '2 thn', expiryDate: '19 Nov 2028', expiryTone: 'ok',
    driveUsed: '219,9 GB', driveTotal: '5,0 TB', drivePct: 5, driveOk: true,
    ownerEmail: 'wilino846@gmail.com', ownerMasked: 'wi••••••@gmail.com',
    status: 'available', issue: null,
    members: []
  },
  {
    id: 'fam-2', code: 'F2', name: 'Fam 2', note: 'Google AI Pro',
    slotsUsed: 4, slotsMax: 5, expiryShort: '12 hari', expiryDate: '02 Des 2026', expiryTone: 'warn',
    driveUsed: '922,4 GB', driveTotal: '5,0 TB', drivePct: 18, driveOk: true,
    ownerEmail: 'jermanaxis14@gmail.com', ownerMasked: 'je••••••@gmail.com',
    status: 'issue', issue: 'Konflik ganda (2 akun pribadi)',
    members: [
      { email: 'qulhu969@gmail.com', role: 'Pribadi', cd: 'Aman · 1x pindah', cdTone: 'ok' },
      { email: 'salmanlukman0302@gmail.com', role: 'Pribadi', cd: 'Aman · 1x pindah', cdTone: 'ok' },
      { email: 'share.user1@gmail.com', role: 'Pembeli', cd: null, cdTone: null }
    ]
  },
  {
    id: 'fam-04', code: 'GM', name: 'Family Plan #04', note: 'Google AI Pro',
    slotsUsed: 5, slotsMax: 5, expiryShort: '1 thn', expiryDate: '14 Okt 2027', expiryTone: 'ok',
    driveUsed: '1,4 TB', driveTotal: '5,0 TB', drivePct: 28, driveOk: true,
    ownerEmail: 'marina.ops@gmail.com', ownerMasked: 'ma••••••@gmail.com',
    status: 'full', issue: null,
    members: [
      { email: 'danarrizky92@gmail.com', role: 'Pribadi', cd: 'Cooldown · 280h', cdTone: 'dn' }
    ]
  },
  {
    id: 'fam-old', code: 'F9', name: 'Family 09', note: 'Turun ke FREE · 15 GB',
    slotsUsed: 2, slotsMax: 5, expiryShort: 'FREE', expiryDate: '15 Nov 2026', expiryTone: 'dn',
    driveUsed: '14,2 GB', driveTotal: '15,0 GB', drivePct: 95, driveOk: false,
    ownerEmail: 'arsip.old@gmail.com', ownerMasked: 'ar••••••@gmail.com',
    status: 'issue', issue: 'PRO hilang (kuota 15 GB)',
    members: [
      { email: 'qulhu09@gmail.com', role: 'Pribadi', cd: 'Aman dipindah', cdTone: 'ok' }
    ]
  }
];

const COCKPIT = [
  {
    email: 'qulhu969@gmail.com', elig: 'Bisa', eligTone: 'ok', tier: 'PRO',
    fam: 'Fam 2', days: '12h tersisa', argon: 'Ada Argon · 80%',
    cd: 'Aman · 1x pindah', cdTone: 'ok', conflict: 'Konflik Family Ganda (Fam 2)',
    cta: 'Pindahkan', primaryCta: true
  },
  {
    email: 'salmanlukman0302@gmail.com', elig: 'Bisa', eligTone: 'ok', tier: 'PRO',
    fam: 'Fam 2', days: '12h tersisa', argon: 'Ada Argon · 100%',
    cd: 'Aman · 1x pindah', cdTone: 'ok', conflict: 'Konflik Family Ganda (Fam 2)',
    cta: 'Pindahkan', primaryCta: true
  },
  {
    email: 'qulhu09@gmail.com', elig: 'Bisa', eligTone: 'ok', tier: 'FREE',
    fam: 'Belum masuk Family', days: '', argon: 'Belum Dicek',
    cd: 'Aman · 1x pindah', cdTone: 'ok', conflict: null,
    cta: 'Cari Family PRO', primaryCta: true
  },
  {
    email: 'danarrizky92@gmail.com', elig: 'Belum Ditandai', eligTone: 'mu', tier: 'PRO',
    fam: 'Family Plan #04', days: '1 thn tersisa', argon: 'Belum Dicek',
    cd: 'Cooldown · 280h', cdTone: 'dn', conflict: null,
    cta: 'Riwayat', primaryCta: false
  },
  {
    email: 'qulhu404@gmail.com', elig: 'Need Verif', eligTone: 'warn', tier: 'FREE',
    fam: 'Belum masuk Family', days: '', argon: 'No Argon',
    cd: 'Belum Gabung', cdTone: 'mu', conflict: null,
    cta: 'Riwayat', primaryCta: false
  }
];

const STORAGE = [
  { name: 'Backup Old', email: 'arsip.old@gmail.com', used: '14,2 GB', total: '15,0 GB', pct: 95, fam: 'Family 09', synced: '1 jam lalu', tone: 'dn', issue: 'Bermasalah · 15 GB' },
  { name: 'Qulhu', email: 'qulhu969@gmail.com', used: '922,4 GB', total: '5,0 TB', pct: 18, fam: 'Fam 2', synced: 'Baru saja', tone: 'ok', issue: null },
  { name: 'Kustinah Sulistio', email: 'jermanaxis14@gmail.com', used: '734,0 GB', total: '5,0 TB', pct: 14, fam: 'Family 25', synced: '2 mnt lalu', tone: 'ok', issue: null },
  { name: 'Wilino Drive', email: 'wilino846@gmail.com', used: '219,9 GB', total: '5,0 TB', pct: 5, fam: 'Family plan 25', synced: '5 mnt lalu', tone: 'ok', issue: null }
];

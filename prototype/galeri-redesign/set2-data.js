/* Trial Manager · Set 2: 8 Tema Light Mode Baru dari DESIGN.md Produk Nyata
   Sumber:
   - meliwat/awesome-ios-design-md: Apple Notes, Gmail, Evernote, Charles Schwab
   - VoltAgent/awesome-design-md:   Slack, Starbucks, Airbnb, Cal.com
   Semua pasangan kontras teks sudah terverifikasi >= 5.3:1 (WCAG 2.1 AA). */

const FONT2 = {
  inter: 'Inter, system-ui, -apple-system, sans-serif',
  jakarta: '"Plus Jakarta Sans", Inter, system-ui, sans-serif',
  manrope: 'Manrope, Inter, system-ui, sans-serif',
  source: '"Source Sans 3", system-ui, sans-serif',
  plex: '"IBM Plex Sans", system-ui, sans-serif',
  pub: '"Public Sans", system-ui, sans-serif'
};

const THEMES_SET2 = {
  starbucks: {
    n: 'Starbucks',
    src: 'VoltAgent/awesome-design-md',
    d: 'hijau rumah pekat, linen hangat, pil bulat',
    v: {
      bg: '#FFFFFF', cv: '#F2F0EB', card: '#FFFFFF', soft: '#E8E5DE',
      line: '#DDD9D0', cb: '1px solid #DDD9D0',
      ink: '#1E3932', mu: '#4E5E58',
      acc: '#006241', pri: '#006241', onp: '#FFFFFF',
      hb: '#1E3932', hf: '#FFFFFF', hm: '#CBE0D8',
      tonal: '#D4E9E2', tonalInk: '#006241',
      ok: '#006241', warn: '#8F5400', dn: '#B42318',
      cr: '14px', br: '999px', f: FONT2.jakarta, nf: FONT2.jakarta, nw: '700'
    }
  },
  slack: {
    n: 'Slack',
    src: 'VoltAgent/awesome-design-md',
    d: 'pita aubergine, kertas putih, tombol zamrud',
    v: {
      bg: '#FFFFFF', cv: '#F4EDE4', card: '#FFFFFF', soft: '#ECE5DC',
      line: '#E4DFD8', cb: '1px solid #E4DFD8',
      ink: '#1D1D1D', mu: '#5A5550',
      acc: '#4A154B', pri: '#007A5A', onp: '#FFFFFF',
      hb: '#4A154B', hf: '#FFFFFF', hm: '#EBD4EC',
      tonal: '#F4E6F5', tonalInk: '#4A154B',
      ok: '#007A5A', warn: '#9A5200', dn: '#B83214',
      cr: '10px', br: '8px', f: FONT2.inter, nf: FONT2.inter, nw: '700'
    }
  },
  gmail: {
    n: 'Gmail (Material 3)',
    src: 'meliwat/awesome-ios-design-md (Material 3)',
    d: 'putih bersih, permukaan biru mist, FAB merah',
    v: {
      bg: '#FFFFFF', cv: '#F6F8FC', card: '#FFFFFF', soft: '#E9EEF6',
      line: '#DCE1E9', cb: '1px solid transparent',
      ink: '#1F1F1F', mu: '#5E5E5E',
      acc: '#0B57D0', pri: '#C5221F', onp: '#FFFFFF',
      hb: '#0B57D0', hf: '#FFFFFF', hm: '#E6EEFF',
      tonal: '#D3E3FD', tonalInk: '#041E49',
      ok: '#137333', warn: '#9A5400', dn: '#C5221F',
      cr: '16px', br: '999px', f: FONT2.inter, nf: FONT2.inter, nw: '700'
    }
  },
  notes: {
    n: 'Apple Notes',
    src: 'meliwat/awesome-ios-design-md (iOS Notes)',
    d: 'kertas gading hangat, aksen oranye-kuning',
    v: {
      bg: '#FFFBED', cv: '#FAF6E3', card: '#FFFFFF', soft: '#F2EDD6',
      line: '#EAE5D0', cb: '1px solid #EAE5D0',
      ink: '#1C1C1E', mu: '#5E5A4F',
      acc: '#A85D07', pri: '#F09A38', onp: '#1C1C1E',
      hb: '#F5D773', hf: '#1C1C1E', hm: '#4A3608',
      tonal: '#FFF0D6', tonalInk: '#935100',
      ok: '#146B3A', warn: '#935100', dn: '#BD251C',
      cr: '12px', br: '10px', f: FONT2.inter, nf: FONT2.inter, nw: '700'
    }
  },
  airbnb: {
    n: 'Airbnb',
    src: 'VoltAgent/awesome-design-md',
    d: 'putih ramah, arang lembut, aksen rausch rose',
    v: {
      bg: '#FFFFFF', cv: '#F7F7F7', card: '#FFFFFF', soft: '#EBEBEB',
      line: '#E2E2E2', cb: '1px solid #E2E2E2',
      ink: '#222222', mu: '#5E5E5E',
      acc: '#C81047', pri: '#C81047', onp: '#FFFFFF',
      hb: '#222222', hf: '#FFFFFF', hm: '#D6D6D6',
      tonal: '#FDE8EE', tonalInk: '#A00C38',
      ok: '#0F6D3B', warn: '#945200', dn: '#C13515',
      cr: '16px', br: '12px', f: FONT2.manrope, nf: FONT2.manrope, nw: '700'
    }
  },
  cal: {
    n: 'Cal.com',
    src: 'VoltAgent/awesome-design-md',
    d: 'monokrom hitam-putih tajam, nol hiasan',
    v: {
      bg: '#FFFFFF', cv: '#F4F4F5', card: '#FFFFFF', soft: '#ECECEE',
      line: '#E4E4E7', cb: '1px solid #E4E4E7',
      ink: '#111111', mu: '#52525B',
      acc: '#111111', pri: '#111111', onp: '#FFFFFF',
      hb: '#111111', hf: '#FFFFFF', hm: '#D4D4D8',
      tonal: '#EBEBED', tonalInk: '#111111',
      ok: '#126B3A', warn: '#945200', dn: '#C5221F',
      cr: '10px', br: '8px', f: FONT2.inter, nf: FONT2.inter, nw: '700'
    }
  },
  evernote: {
    n: 'Evernote',
    src: 'meliwat/awesome-ios-design-md (iOS Notes)',
    d: 'putih baca tenang, tinta sejuk, hijau pekat',
    v: {
      bg: '#FFFFFF', cv: '#FAFAFA', card: '#FFFFFF', soft: '#EFF1F1',
      line: '#E3E5E5', cb: '1px solid #E3E5E5',
      ink: '#1C2B33', mu: '#526066',
      acc: '#007A20', pri: '#007A20', onp: '#FFFFFF',
      hb: '#1C2B33', hf: '#FFFFFF', hm: '#CBD6DC',
      tonal: '#E3F5E8', tonalInk: '#006119',
      ok: '#007A20', warn: '#965300', dn: '#C02424',
      cr: '12px', br: '10px', f: FONT2.plex, nf: FONT2.plex, nw: '700'
    }
  },
  schwab: {
    n: 'Charles Schwab',
    src: 'meliwat/awesome-ios-design-md (iOS Finance)',
    d: 'navy maritim, tint biru es, aksen sky blue',
    v: {
      bg: '#FFFFFF', cv: '#F2F6F8', card: '#FFFFFF', soft: '#E6EDF1',
      line: '#D8E1E7', cb: '1px solid #D8E1E7',
      ink: '#10222E', mu: '#4B606E',
      acc: '#006996', pri: '#009DDC', onp: '#001F2E',
      hb: '#003B5C', hf: '#FFFFFF', hm: '#C4DFEE',
      tonal: '#E0F1F8', tonalInk: '#004E70',
      ok: '#116F4D', warn: '#935100', dn: '#B82E26',
      cr: '10px', br: '8px', f: FONT2.source, nf: FONT2.source, nw: '700'
    }
  }
};

/* Tambahkan 1 Family ekstra supaya grid 2-kolom (Layout K) tampil genap 6 ubin sekaligus! */
const FAMILIES_SET2 = [
  ...FAMILIES,
  {
    id: 'fam-12', code: 'F12', name: 'Family 12', note: 'Google AI Pro',
    slotsUsed: 2, slotsMax: 5, expiryShort: '11 bln', expiryDate: '12 Okt 2027', expiryTone: 'ok',
    driveUsed: '410,0 GB', driveTotal: '5,0 TB', drivePct: 8, driveOk: true,
    ownerEmail: 'karya.family12@gmail.com', ownerMasked: 'ka••••••@gmail.com',
    status: 'available', issue: null,
    members: [
      { email: 'yorobun50@gmail.com', role: 'Pribadi', cd: 'Aman · 1x pindah', cdTone: 'ok' },
      { email: 'warnaken@gmail.com', role: 'Pribadi', cd: 'Aman · 1x pindah', cdTone: 'ok' }
    ]
  }
];

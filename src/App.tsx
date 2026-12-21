import React, { useState, useEffect, useMemo } from 'react';

// Penjaga keamanan runtime untuk sandbox preview jika host belum menyuntikkan global tersebut
try {
  const g = typeof globalThis !== 'undefined' ? globalThis : window;
  if (g && !g.React) g.React = React;
  if (g && !g.ReactDOM) {
    g.ReactDOM = {
      render: () => {},
      createRoot: () => ({ render: () => {}, unmount: () => {} }),
    };
  }
  if (g && !g.tailwind) {
    g.tailwind = { config: { darkMode: 'class', theme: { extend: {} } } };
  }
} catch {
  // Abaikan jika lingkungan tidak mengizinkan mutasi global
}

if (typeof tailwind === 'undefined') {
  var tailwind =
    (typeof globalThis !== 'undefined' && globalThis.tailwind) ||
    { config: { darkMode: 'class', theme: { extend: {} } } };
}

// Komponen ikon SVG ringan inline agar tidak bergantung pada `lucide-react` / `forwardRef` di sandbox
const makeSvgIcon = (paths, viewBox = '0 0 24 24') => {
  const IconComponent = ({ className = 'w-4 h-4' }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths.map((d, idx) => (
        <path key={idx} d={d} />
      ))}
    </svg>
  );
  return IconComponent;
};

const Wallet = makeSvgIcon([
  'M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1',
  'M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4',
]);
const Building2 = makeSvgIcon([
  'M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z',
  'M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2',
  'M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2',
  'M10 6h4',
  'M10 10h4',
  'M10 14h4',
  'M10 18h4',
]);
const Smartphone = makeSvgIcon([
  'M12 18h.01',
  'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z',
]);
const Banknote = makeSvgIcon([
  'M2 6h20v12H2z',
  'M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  'M6 12h.01',
  'M18 12h.01',
]);
const Plus = makeSvgIcon(['M12 5v14', 'M5 12h14']);
const ArrowLeftRight = makeSvgIcon([
  'M8 3 4 7l4 4',
  'M4 7h16',
  'm16 21 4-4-4-4',
  'M20 17H4',
]);
const Calendar = makeSvgIcon([
  'M8 2v4',
  'M16 2v4',
  'M3 10h18',
  'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
]);
const BarChart3 = makeSvgIcon([
  'M3 3v18h18',
  'M18 17V9',
  'M13 17V5',
  'M8 17v-3',
]);
const Trash2 = makeSvgIcon([
  'M3 6h18',
  'M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6',
  'M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2',
  'M10 11v6',
  'M14 11v6',
]);
const Edit3 = makeSvgIcon([
  'M12 20h9',
  'M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z',
]);
const Download = makeSvgIcon([
  'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4',
  'm7 10 5 5 5-5',
  'M12 15V3',
]);
const RotateCcw = makeSvgIcon([
  'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8',
  'M3 3v5h5',
]);
const CheckCircle2 = makeSvgIcon([
  'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z',
  'm9 12 2 2 4-4',
]);
const AlertCircle = makeSvgIcon([
  'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z',
  'M12 8v4',
  'M12 16h.01',
]);
const X = makeSvgIcon(['M18 6 6 18', 'm6 6 12 12']);
const Eye = makeSvgIcon([
  'M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z',
  'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
]);
const EyeOff = makeSvgIcon([
  'M9.88 9.88a3 3 0 1 0 4.24 4.24',
  'M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68',
  'M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61',
  'M2 2l20 20',
]);
const ChevronLeft = makeSvgIcon(['m15 18-6-6 6-6']);
const ChevronRight = makeSvgIcon(['m9 18 6-6-6-6']);
const ChevronDown = makeSvgIcon(['m6 9 6 6 6-6']);
const CreditCard = makeSvgIcon([
  'M2 5h20v14H2z',
  'M2 10h20',
]);
const RefreshCw = makeSvgIcon([
  'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8',
  'M21 3v5h-5',
  'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16',
  'M8 16H3v5',
]);

// ==========================================
// KONSTANTA & DATA AWAL REALISTIS
// ==========================================

const STORAGE_KEY_ACCOUNTS = 'dompetku_accounts_v1';
const STORAGE_KEY_TRANSACTIONS = 'dompetku_transactions_v1';
const STORAGE_KEY_BALANCE_UPDATES = 'dompetku_balance_updates_v1';
const STORAGE_KEY_DEBTS = 'dompetku_debts_v1';
const STORAGE_KEY_EXPENSES = 'dompetku_expenses_v1';
const STORAGE_KEY_PROFILES = 'dompetku_profiles_v1';
const STORAGE_KEY_ACTIVE_PROFILE = 'dompetku_active_profile_v1';
const STORAGE_KEY_LOCKED = 'dompetku_locked_v1';

const DEFAULT_PROFILES = [
  {
    id: 'prof_default',
    name: 'Profil Utama',
    pin: '1234',
    avatarColor: 'from-emerald-500 to-teal-700',
  },
];

const PROFILE_AVATAR_COLORS = [
  'from-emerald-500 to-teal-700',
  'from-blue-600 to-indigo-700',
  'from-amber-500 to-orange-600',
  'from-purple-600 to-fuchsia-700',
  'from-rose-500 to-pink-700',
  'from-slate-700 to-slate-900',
];

const getProfileStorageKey = (baseKey, profileId) => `${baseKey}__${profileId || 'prof_default'}`;

const LockIcon = makeSvgIcon([
  'M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Z',
  'M7 11V7a5 5 0 0 1 10 0v4',
]);

const UserPlusIcon = makeSvgIcon([
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
  'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  'M19 8v6',
  'M22 11h-6',
]);

const UsersIcon = makeSvgIcon([
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
  'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  'M22 21v-2a4 4 0 0 0-3-3.87',
  'M16 3.13a4 4 0 0 1 0 7.75',
]);

const ACCOUNT_TYPES = [
  { id: 'bank', label: 'Rekening Bank', icon: Building2, badgeClass: 'bg-blue-100 text-blue-700 border-blue-200' },
  { id: 'ewallet', label: 'E-Wallet', icon: Smartphone, badgeClass: 'bg-purple-100 text-purple-700 border-purple-200' },
  { id: 'cash', label: 'Dompet Tunai', icon: Banknote, badgeClass: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
];

const ACCOUNT_COLORS = [
  { id: 'blue', name: 'Biru BCA', gradient: 'from-blue-600 to-indigo-700', ring: 'ring-blue-500', dot: 'bg-blue-600' },
  { id: 'amber', name: 'Kuning Mandiri', gradient: 'from-amber-500 to-orange-600', ring: 'ring-amber-500', dot: 'bg-amber-500' },
  { id: 'emerald', name: 'Hijau GoPay/Tunai', gradient: 'from-emerald-500 to-teal-700', ring: 'ring-emerald-500', dot: 'bg-emerald-500' },
  { id: 'purple', name: 'Ungu OVO', gradient: 'from-purple-600 to-fuchsia-700', ring: 'ring-purple-500', dot: 'bg-purple-600' },
  { id: 'rose', name: 'Merah Muda', gradient: 'from-rose-500 to-pink-700', ring: 'ring-rose-500', dot: 'bg-rose-500' },
  { id: 'slate', name: 'Hitam Elegan', gradient: 'from-slate-700 to-slate-900', ring: 'ring-slate-600', dot: 'bg-slate-700' },
];

const BCA_LOGO_URL =
  'https://png.pngtree.com/png-vector/20221121/ourmid/pngtree-bca-bank-logo-png-image_6472275.png';

const BNI_LOGO_URL =
  'https://w7.pngwing.com/pngs/326/856/png-transparent-bank-negara-indonesia-bank-rakyat-indonesia-bank-permata-sms-banking-bank-text-logo-online-banking-thumbnail.png';

const MANDIRI_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmMrN0JxmeBXlMbOUgYhUU8O7X2iVLySiRqJ0neeSIeA&s=10';

const BRI_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDBA8KYIiSrmYTtfWc_f79I7C2Ei6-7bzVo4MxfJhh3w&s=10';

const JAGO_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6KXZPYAdlvfExKWAPIorML1n___-FwtGevAkUCVITog&s';

const GOPAY_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQUtuyvi1s1Vl7qvmRiw_iayoKbJLUBRbbhQlTj3wX6Q&s=10';

const OVO_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRznWkrwxZPufjK6aXRPVwRHfqTBjYB8XA1TPAqviTKA&s=10';

const LINKAJA_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx7UqSSiUxg3lAGNqgjFXlcTo087mBdiJm_9sWS3ZXnQ&s=10';

const DANA_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9UR6rMDdur2a5XJsl3tVM8ooPljex7TINlvIxbdJu7Q&s=10';

const SEABANK_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy2LImuHr6rl39h96n2EnMM_TYdT5YgiQPVx4-BN5yXg&s=10';

const BANK_LAMPUNG_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtVaxututdRUY1RMUji47AC6LD7B2D5wTz_98NFv58vjDr5zrNzSXWNkU&s=10';

const SHOPEEPAY_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4fZcY-J4trf91DCKYHCJJBNnIlHguvbg6ngjDEhKyWw&s';

const YUP_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa1BfieS_epSraiGNMvJVF9QxqMKoTdVK9vp7wX-ojhA&s=10';

// Helper logo SVG inline (data URI) sebagai cadangan jika URL eksternal gagal dimuat
const svgLogo = (bg, label, textColor = '#ffffff') =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="22" fill="${bg}"/><text x="48" y="56" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" font-weight="800" fill="${textColor}">${label}</text></svg>`
  )}`;

const ACCOUNT_LOGOS = {
  mandiri: MANDIRI_LOGO_URL || svgLogo('#003d79', 'MDR', '#ffcb05'),
  bri: BRI_LOGO_URL || svgLogo('#00529c', 'BRI', '#ffffff'),
  seabank: SEABANK_LOGO_URL || svgLogo('#ee4d2d', 'SEA', '#ffffff'),
  jago: JAGO_LOGO_URL || svgLogo('#f59e0b', 'JAGO', '#111827'),
  gopay: GOPAY_LOGO_URL || svgLogo('#00aa13', 'GP', '#ffffff'),
  ovo: OVO_LOGO_URL || svgLogo('#4c3494', 'OVO', '#ffffff'),
  linkaja: LINKAJA_LOGO_URL || svgLogo('#e31e25', 'LA', '#ffffff'),
  dana: DANA_LOGO_URL || svgLogo('#108ee9', 'DANA', '#ffffff'),
  shopeepay: SHOPEEPAY_LOGO_URL || svgLogo('#ee4d2d', 'SPay', '#ffffff'),
  banklampung: BANK_LAMPUNG_LOGO_URL || svgLogo('#0f766e', 'LPG', '#ffffff'),
  yup: YUP_LOGO_URL || svgLogo('#111827', 'YUP', '#ffffff'),
};

const getAccountLogoUrl = (acc) => {
  if (acc?.customLogo) return acc.customLogo;
  const name = String(acc?.name || '').toLowerCase();
  if (name.includes('bca')) return BCA_LOGO_URL;
  if (name.includes('bni')) return BNI_LOGO_URL;
  if (name.includes('mandiri')) return ACCOUNT_LOGOS.mandiri;
  if (name.includes('bri')) return ACCOUNT_LOGOS.bri;
  if (name.includes('seabank')) return ACCOUNT_LOGOS.seabank;
  if (name.includes('jago')) return ACCOUNT_LOGOS.jago;
  if (name.includes('gopay')) return ACCOUNT_LOGOS.gopay;
  if (name.includes('ovo')) return ACCOUNT_LOGOS.ovo;
  if (name.includes('linkaja') || name.includes('link aja')) return ACCOUNT_LOGOS.linkaja;
  if (name.includes('dana')) return ACCOUNT_LOGOS.dana;
  if (name.includes('shopeepay') || name.includes('shopee')) return ACCOUNT_LOGOS.shopeepay;
  if (name.includes('lampung')) return ACCOUNT_LOGOS.banklampung;
  if (name.includes('yup')) return ACCOUNT_LOGOS.yup;
  return '';
};

const INCOME_CATEGORIES = [
  'Gaji Utama',
  'Bonus & THR',
  'Freelance / Proyek',
  'Hasil Usaha',
  'Investasi & Dividen',
  'Hadiah / Cashback',
  'Pemasukan Lainnya'
];

const EXPENSE_CATEGORIES = [
  'Makan & Minum',
  'Belanja Bulanan',
  'Transportasi & BBM',
  'Tagihan & Listrik/Air',
  'Internet & Pulsa',
  'Tempat Tinggal / Kos',
  'Hiburan & Langganan',
  'Kesehatan',
  'Pendidikan',
  'Keluarga & Sosial',
  'Pengeluaran Lainnya'
];

// Fungsi pembuat data contoh yang selalu relevan dengan bulan berjalan
const generateSampleData = () => {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth(); // 0-indexed

  const prevDate = new Date(currentYear, currentMonth - 1, 1);
  const prevYear = prevDate.getFullYear();
  const prevMonth = prevDate.getMonth();

  const fmtDate = (y, m, d) => {
    const mm = String(m + 1).padStart(2, '0');
    const dd = String(Math.min(d, 28)).padStart(2, '0');
    return `${y}-${mm}-${dd}`;
  };

  const sampleAccounts = [
    {
      id: 'acc_bca',
      name: 'Bank BCA',
      type: 'bank',
      color: 'blue',
      accountNumber: '**** 8821'
    },
    {
      id: 'acc_mandiri',
      name: 'Bank Mandiri',
      type: 'bank',
      color: 'amber',
      accountNumber: '**** 4019'
    },
    {
      id: 'acc_gopay',
      name: 'GoPay',
      type: 'ewallet',
      color: 'emerald',
      accountNumber: '0812-****-990'
    },
    {
      id: 'acc_tunai',
      name: 'Dompet Tunai',
      type: 'cash',
      color: 'slate',
      accountNumber: 'Uang Pegangan'
    }
  ];

  const sampleTransactions = [
    // Bulan Lalu
    {
      id: 'tx_prev_1',
      type: 'income',
      amount: 9500000,
      date: fmtDate(prevYear, prevMonth, 1),
      accountId: 'acc_bca',
      toAccountId: '',
      category: 'Gaji Utama',
      note: 'Gaji bulanan kantor'
    },
    {
      id: 'tx_prev_2',
      type: 'expense',
      amount: 1850000,
      date: fmtDate(prevYear, prevMonth, 5),
      accountId: 'acc_bca',
      toAccountId: '',
      category: 'Belanja Bulanan',
      note: 'Belanja kebutuhan rumah di supermarket'
    },
    {
      id: 'tx_prev_3',
      type: 'expense',
      amount: 650000,
      date: fmtDate(prevYear, prevMonth, 10),
      accountId: 'acc_mandiri',
      toAccountId: '',
      category: 'Tagihan & Listrik/Air',
      note: 'Token listrik & PDAM'
    },
    {
      id: 'tx_prev_4',
      type: 'expense',
      amount: 1200000,
      date: fmtDate(prevYear, prevMonth, 15),
      accountId: 'acc_gopay',
      toAccountId: '',
      category: 'Makan & Minum',
      note: 'Makan siang & pesan antar bulan lalu'
    },
    {
      id: 'tx_prev_5',
      type: 'income',
      amount: 1500000,
      date: fmtDate(prevYear, prevMonth, 22),
      accountId: 'acc_mandiri',
      toAccountId: '',
      category: 'Freelance / Proyek',
      note: 'Desain landing page klien'
    },

    // Bulan Ini
    {
      id: 'tx_curr_1',
      type: 'income',
      amount: 9500000,
      date: fmtDate(currentYear, currentMonth, 1),
      accountId: 'acc_bca',
      toAccountId: '',
      category: 'Gaji Utama',
      note: 'Gaji bulanan masuk BCA'
    },
    {
      id: 'tx_curr_2',
      type: 'transfer',
      amount: 1000000,
      date: fmtDate(currentYear, currentMonth, 2),
      accountId: 'acc_bca',
      toAccountId: 'acc_gopay',
      category: 'Top Up E-Wallet',
      note: 'Top up saldo GoPay untuk operasional'
    },
    {
      id: 'tx_curr_3',
      type: 'transfer',
      amount: 600000,
      date: fmtDate(currentYear, currentMonth, 3),
      accountId: 'acc_bca',
      toAccountId: 'acc_tunai',
      category: 'Tarik Tunai ATM',
      note: 'Tarik tunai di ATM BCA'
    },
    {
      id: 'tx_curr_4',
      type: 'expense',
      amount: 1450000,
      date: fmtDate(currentYear, currentMonth, 4),
      accountId: 'acc_bca',
      toAccountId: '',
      category: 'Belanja Bulanan',
      note: 'Stok sembako & kebutuhan dapur'
    },
    {
      id: 'tx_curr_5',
      type: 'expense',
      amount: 425000,
      date: fmtDate(currentYear, currentMonth, 6),
      accountId: 'acc_mandiri',
      toAccountId: '',
      category: 'Internet & Pulsa',
      note: 'WiFi rumah & paket data'
    },
    {
      id: 'tx_curr_6',
      type: 'expense',
      amount: 320000,
      date: fmtDate(currentYear, currentMonth, 8),
      accountId: 'acc_gopay',
      toAccountId: '',
      category: 'Transportasi & BBM',
      note: 'Bensin Pertamax & parkir'
    },
    {
      id: 'tx_curr_7',
      type: 'expense',
      amount: 275000,
      date: fmtDate(currentYear, currentMonth, 10),
      accountId: 'acc_tunai',
      toAccountId: '',
      category: 'Makan & Minum',
      note: 'Makan warung, kopi & jajanan pasar'
    },
    {
      id: 'tx_curr_8',
      type: 'income',
      amount: 2250000,
      date: fmtDate(currentYear, currentMonth, 12),
      accountId: 'acc_mandiri',
      toAccountId: '',
      category: 'Freelance / Proyek',
      note: 'Honor proyek konsultasi'
    },
    {
      id: 'tx_curr_9',
      type: 'expense',
      amount: 550000,
      date: fmtDate(currentYear, currentMonth, 14),
      accountId: 'acc_mandiri',
      toAccountId: '',
      category: 'Tagihan & Listrik/Air',
      note: 'Bayar listrik bulanan'
    }
  ];

  return { sampleAccounts, sampleTransactions };
};

// ==========================================
// FUNGSI UTILITAS FORMAT RUPIAH & TANGGAL
// ==========================================

const formatIDR = (number, hide = false) => {
  if (hide) return 'Rp ••••••••';
  const val = Number(number) || 0;
  const isNegative = val < 0;
  const formatted = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.abs(val));
  return isNegative ? `-${formatted}` : formatted;
};

// Format angka input ribuan dengan titik (contoh: 1.250.000)
const formatThousandInput = (rawString) => {
  const digits = String(rawString).replace(/\D/g, '');
  if (!digits) return '';
  return new Intl.NumberFormat('id-ID').format(Number(digits));
};

const parseThousandInput = (formattedString) => {
  const digits = String(formattedString).replace(/\D/g, '');
  return digits ? Number(digits) : 0;
};

const MONTH_NAMES_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const SHORT_MONTH_NAMES_ID = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
];

const formatDateID = (dateStr) => {
  if (!dateStr) return '-';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const year = parts[0];
  const monthIdx = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  return `${day} ${MONTH_NAMES_ID[monthIdx] || ''} ${year}`;
};

const getTodayString = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

// ==========================================
// KOMPONEN UTAMA APLIKASI
// ==========================================

export default function App() {
  // State Profil & Kunci PIN
  const [profiles, setProfiles] = useState(DEFAULT_PROFILES);
  const [activeProfileId, setActiveProfileId] = useState('prof_default');
  const [isLocked, setIsLocked] = useState(true);
  const [pendingProfileId, setPendingProfileId] = useState('prof_default');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [editingProfileId, setEditingProfileId] = useState(null);
  const [profileForm, setProfileForm] = useState({
    name: '',
    pin: '',
    confirmPin: '',
    avatarColor: PROFILE_AVATAR_COLORS[0],
    copyCurrentData: false,
  });

  // State Data Utama
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [balanceUpdates, setBalanceUpdates] = useState([]);
  const [debts, setDebts] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // State UI & Navigasi
  const [activeTab, setActiveTab] = useState('accounts'); // 'accounts' | 'debts' | 'expenses'
  const [debtFilter, setDebtFilter] = useState('all'); // 'all' | 'active' | 'paid'
  const [expenseCategoryFilter, setExpenseCategoryFilter] = useState('all');
  const [expenseSearchQuery, setExpenseSearchQuery] = useState('');
  const [hideBalance, setHideBalance] = useState(false);
  const [toast, setToast] = useState(null);
  const [updateHistoryAccountFilter, setUpdateHistoryAccountFilter] = useState('all');
  const [expandedAccountIds, setExpandedAccountIds] = useState({});
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth());
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());

  // Filter Riwayat Transaksi
  const [filterType, setFilterType] = useState('all'); // 'all' | 'transfer'
  const [filterAccount, setFilterAccount] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal Tambah/Edit Transaksi
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [editingTxId, setEditingTxId] = useState(null);
  const [txForm, setTxForm] = useState({
    type: 'transfer',
    amountFormatted: '',
    date: getTodayString(),
    accountId: '',
    toAccountId: '',
    category: 'Transfer Antar Rekening',
    note: ''
  });

  // Modal Tambah/Edit Rekening & Dompet
  const [isAccModalOpen, setIsAccModalOpen] = useState(false);
  const [editingAccId, setEditingAccId] = useState(null);
  const [accForm, setAccForm] = useState({
    name: '',
    type: 'bank',
    color: 'blue',
    accountNumber: '',
    customLogo: ''
  });

  // Modal Update Nilai / Saldo Langsung per Rekening & Dompet
  const [isUpdateBalanceModalOpen, setIsUpdateBalanceModalOpen] = useState(false);
  const [updatingAccount, setUpdatingAccount] = useState(null);
  const [editingUpdateEntry, setEditingUpdateEntry] = useState(null);
  const [updateBalanceForm, setUpdateBalanceForm] = useState({
    newBalanceFormatted: '',
    note: '',
    recordAsAdjustment: true
  });

  // Modal Konfirmasi Custom (Pengganti confirm/alert)
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmLabel: 'Ya, Lanjutkan',
    danger: true,
    onConfirm: null
  });

  // Peringatan saldo tidak cukup / akan minus saat menyimpan transaksi
  const [balanceWarning, setBalanceWarning] = useState(null);

  // State Modal Hutang & Cicilan
  const [isDebtModalOpen, setIsDebtModalOpen] = useState(false);
  const [editingDebtId, setEditingDebtId] = useState(null);
  const [debtForm, setDebtForm] = useState({
    title: '',
    lender: '',
    category: 'Cicilan',
    totalAmountFormatted: '',
    monthlyInstallmentFormatted: '',
    paidAmountFormatted: '',
    tenorMonths: '12',
    transactionDate: getTodayString(),
    dueDate: getTodayString(),
    note: '',
  });

  // State Modal Catatan Pengeluaran
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [editingExpenseId, setEditingExpenseId] = useState(null);
  const [expenseForm, setExpenseForm] = useState({
    category: EXPENSE_CATEGORIES[0],
    amountFormatted: '',
    date: getTodayString(),
    accountId: '',
    note: '',
  });

  // Notifikasi Toast
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  };

  // Load dari LocalStorage saat pertama kali dijalankan
  useEffect(() => {
    try {
      const savedAccounts = localStorage.getItem(STORAGE_KEY_ACCOUNTS);
      const savedTransactions = localStorage.getItem(STORAGE_KEY_TRANSACTIONS);
      const savedUpdates = localStorage.getItem(STORAGE_KEY_BALANCE_UPDATES);
      const savedDebts = localStorage.getItem(STORAGE_KEY_DEBTS);
      const savedExpenses = localStorage.getItem(STORAGE_KEY_EXPENSES);

      if (savedAccounts && savedTransactions) {
        setAccounts(JSON.parse(savedAccounts));
        setTransactions(JSON.parse(savedTransactions));
        setBalanceUpdates(savedUpdates ? JSON.parse(savedUpdates) : []);
        setDebts(savedDebts ? JSON.parse(savedDebts) : []);
        setExpenses(savedExpenses ? JSON.parse(savedExpenses) : []);
      } else {
        const { sampleAccounts, sampleTransactions } = generateSampleData();
        setAccounts(sampleAccounts);
        setTransactions(sampleTransactions);
        setBalanceUpdates([]);
        setDebts([]);
        setExpenses([]);
        localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify(sampleAccounts));
        localStorage.setItem(STORAGE_KEY_TRANSACTIONS, JSON.stringify(sampleTransactions));
        localStorage.setItem(STORAGE_KEY_BALANCE_UPDATES, JSON.stringify([]));
        localStorage.setItem(STORAGE_KEY_DEBTS, JSON.stringify([]));
        localStorage.setItem(STORAGE_KEY_EXPENSES, JSON.stringify([]));
      }
    } catch (err) {
      const { sampleAccounts, sampleTransactions } = generateSampleData();
      setAccounts(sampleAccounts);
      setTransactions(sampleTransactions);
      setBalanceUpdates([]);
      setDebts([]);
      setExpenses([]);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Simpan otomatis ke LocalStorage setiap ada perubahan
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify(accounts));
      localStorage.setItem(STORAGE_KEY_TRANSACTIONS, JSON.stringify(transactions));
      localStorage.setItem(STORAGE_KEY_BALANCE_UPDATES, JSON.stringify(balanceUpdates));
      localStorage.setItem(STORAGE_KEY_DEBTS, JSON.stringify(debts));
      localStorage.setItem(STORAGE_KEY_EXPENSES, JSON.stringify(expenses));
    } catch (err) {
      console.error('Gagal menyimpan ke localStorage:', err);
    }
  }, [accounts, transactions, balanceUpdates, debts, expenses, isLoaded]);
  // Menggunakan normalisasi ID & tipe agar tidak ada mutasi yang terlewat saat tambah/edit/hapus
  const accountsWithBalance = useMemo(() => {
    const map = {};
    accounts.forEach((acc) => {
      const key = String(acc.id);
      map[key] = {
        ...acc,
        id: key,
        currentBalance: Math.max(0, Number(acc.balance) || 0),
        hasDirectUpdate: false,
        totalIn: 0,
        totalOut: 0,
        txCount: 0,
      };
    });

    // Urutkan riwayat update saldo secara kronologis agar update terbaru berada di akhir
    const sortedUpdates = [...balanceUpdates].sort((a, b) =>
      String(a.timestamp || a.date || '').localeCompare(String(b.timestamp || b.date || ''))
    );

    sortedUpdates.forEach((upd) => {
      const key = String(upd.accountId || '');
      if (map[key] && upd.newBalance !== undefined && upd.newBalance !== null) {
        map[key].currentBalance = Math.max(0, Number(upd.newBalance) || 0);
        map[key].hasDirectUpdate = true;
        map[key].txCount += 1;
      }
    });

    // Transfer antar rekening hanya memindahkan saldo antar akun yang belum di-override di update yang sama
    transactions.forEach((tx) => {
      const amt = Math.abs(Number(tx.amount) || 0);
      const fromKey = String(tx.accountId || '');
      const toKey = String(tx.toAccountId || '');

      if (tx.type === 'transfer') {
        if (map[fromKey]) {
          map[fromKey].currentBalance = Math.max(0, map[fromKey].currentBalance - amt);
          map[fromKey].totalOut += amt;
          map[fromKey].txCount += 1;
        }
        if (map[toKey]) {
          map[toKey].currentBalance += amt;
          map[toKey].totalIn += amt;
          map[toKey].txCount += 1;
        }
      }
    });

    return Object.values(map);
  }, [accounts, transactions, balanceUpdates]);

  // Riwayat update saldo per rekening untuk mini indikator pada kartu akun
  const balanceUpdatesByAccount = useMemo(() => {
    const grouped = {};
    balanceUpdates.forEach((upd) => {
      const key = String(upd.accountId || '');
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(upd);
    });

    Object.keys(grouped).forEach((key) => {
      grouped[key].sort((a, b) =>
        String(b.timestamp || b.date || '').localeCompare(String(a.timestamp || a.date || ''))
      );
    });
    return grouped;
  }, [balanceUpdates]);

  // Seluruh riwayat update saldo (diakumulasikan per tanggal untuk keseluruhan total rekening & dompet)
  const allBalanceUpdates = useMemo(() => {
    const byDate = {};

    balanceUpdates.forEach((upd) => {
      const dateKey = upd.date || getTodayString();
      const delta = Number(upd.delta) || 0;
      const prevBal = Number(upd.previousBalance) || 0;
      const newBal = Number(upd.newBalance) || 0;

      if (!byDate[dateKey]) {
        byDate[dateKey] = {
          id: `upd_date_${dateKey}`,
          date: dateKey,
          timestamp: upd.timestamp || `${dateKey}T23:59:59.999Z`,
          delta: 0,
          count: 0,
          totalNewBalance: 0,
          accounts: [],
        };
      }

      byDate[dateKey].delta += delta;
      byDate[dateKey].count += 1;
      byDate[dateKey].totalNewBalance = Math.max(byDate[dateKey].totalNewBalance, newBal || prevBal);
      if (upd.accountName && !byDate[dateKey].accounts.includes(upd.accountName)) {
        byDate[dateKey].accounts.push(upd.accountName);
      }
    });

    return Object.values(byDate).sort((a, b) => b.date.localeCompare(a.date));
  }, [balanceUpdates]);

  // Load profil & data aktif dari LocalStorage saat pertama kali dijalankan
  useEffect(() => {
    let loadedProfiles = DEFAULT_PROFILES;
    let currentProfileId = 'prof_default';

    try {
      const savedProfiles = localStorage.getItem(STORAGE_KEY_PROFILES);
      if (savedProfiles) {
        const parsed = JSON.parse(savedProfiles);
        if (Array.isArray(parsed) && parsed.length > 0) {
          loadedProfiles = parsed;
        }
      }
      const savedActiveProfile = localStorage.getItem(STORAGE_KEY_ACTIVE_PROFILE);
      if (savedActiveProfile && loadedProfiles.some((p) => p.id === savedActiveProfile)) {
        currentProfileId = savedActiveProfile;
      } else {
        currentProfileId = loadedProfiles[0].id;
      }
      const savedLocked = localStorage.getItem(STORAGE_KEY_LOCKED);
      setIsLocked(savedLocked === null ? true : savedLocked === 'true');
    } catch {
      loadedProfiles = DEFAULT_PROFILES;
      currentProfileId = 'prof_default';
      setIsLocked(true);
    }

    setProfiles(loadedProfiles);
    setActiveProfileId(currentProfileId);
    setPendingProfileId(currentProfileId);

    const loadProfileData = (profileId) => {
      try {
        const accKey = getProfileStorageKey(STORAGE_KEY_ACCOUNTS, profileId);
        const txKey = getProfileStorageKey(STORAGE_KEY_TRANSACTIONS, profileId);
        const updKey = getProfileStorageKey(STORAGE_KEY_BALANCE_UPDATES, profileId);
        const debtKey = getProfileStorageKey(STORAGE_KEY_DEBTS, profileId);
        const expKey = getProfileStorageKey(STORAGE_KEY_EXPENSES, profileId);

        const savedAccounts = localStorage.getItem(accKey) ?? localStorage.getItem(STORAGE_KEY_ACCOUNTS);
        const savedTransactions = localStorage.getItem(txKey) ?? localStorage.getItem(STORAGE_KEY_TRANSACTIONS);
        const savedUpdates = localStorage.getItem(updKey) ?? localStorage.getItem(STORAGE_KEY_BALANCE_UPDATES);
        const savedDebts = localStorage.getItem(debtKey) ?? localStorage.getItem(STORAGE_KEY_DEBTS);
        const savedExpenses = localStorage.getItem(expKey) ?? localStorage.getItem(STORAGE_KEY_EXPENSES);

        if (savedAccounts && savedTransactions) {
          setAccounts(JSON.parse(savedAccounts));
          setTransactions(JSON.parse(savedTransactions));
          setBalanceUpdates(savedUpdates ? JSON.parse(savedUpdates) : []);
          setDebts(savedDebts ? JSON.parse(savedDebts) : []);
          setExpenses(savedExpenses ? JSON.parse(savedExpenses) : []);
        } else {
          const { sampleAccounts, sampleTransactions } = generateSampleData();
          setAccounts(sampleAccounts);
          setTransactions(sampleTransactions);
          setBalanceUpdates([]);
          setDebts([]);
          setExpenses([]);
        }
      } catch {
        const { sampleAccounts, sampleTransactions } = generateSampleData();
        setAccounts(sampleAccounts);
        setTransactions(sampleTransactions);
        setBalanceUpdates([]);
        setDebts([]);
        setExpenses([]);
      } finally {
        setIsLoaded(true);
      }
    };

    loadProfileData(currentProfileId);
  }, []);

  // Simpan daftar profil & status kunci ke LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROFILES, JSON.stringify(profiles));
      localStorage.setItem(STORAGE_KEY_ACTIVE_PROFILE, activeProfileId);
      localStorage.setItem(STORAGE_KEY_LOCKED, String(isLocked));
    } catch (err) {
      console.error('Gagal menyimpan profil:', err);
    }
  }, [profiles, activeProfileId, isLocked]);

  // Simpan otomatis ke LocalStorage per profil setiap ada perubahan
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_ACCOUNTS, activeProfileId), JSON.stringify(accounts));
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_TRANSACTIONS, activeProfileId), JSON.stringify(transactions));
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_BALANCE_UPDATES, activeProfileId), JSON.stringify(balanceUpdates));
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_DEBTS, activeProfileId), JSON.stringify(debts));
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_EXPENSES, activeProfileId), JSON.stringify(expenses));
    } catch (err) {
      console.error('Gagal menyimpan ke localStorage:', err);
    }
  }, [accounts, transactions, balanceUpdates, debts, expenses, isLoaded, activeProfileId]);

  const activeProfile = useMemo(
    () => profiles.find((p) => p.id === activeProfileId) || profiles[0] || DEFAULT_PROFILES[0],
    [profiles, activeProfileId]
  );

  const pendingProfile = useMemo(
    () => profiles.find((p) => p.id === pendingProfileId) || activeProfile,
    [profiles, pendingProfileId, activeProfile]
  );

  const switchToProfileData = (profileId) => {
    try {
      const savedAccounts = localStorage.getItem(getProfileStorageKey(STORAGE_KEY_ACCOUNTS, profileId));
      const savedTransactions = localStorage.getItem(getProfileStorageKey(STORAGE_KEY_TRANSACTIONS, profileId));
      const savedUpdates = localStorage.getItem(getProfileStorageKey(STORAGE_KEY_BALANCE_UPDATES, profileId));
      const savedDebts = localStorage.getItem(getProfileStorageKey(STORAGE_KEY_DEBTS, profileId));
      const savedExpenses = localStorage.getItem(getProfileStorageKey(STORAGE_KEY_EXPENSES, profileId));

      if (savedAccounts && savedTransactions) {
        setAccounts(JSON.parse(savedAccounts));
        setTransactions(JSON.parse(savedTransactions));
        setBalanceUpdates(savedUpdates ? JSON.parse(savedUpdates) : []);
        setDebts(savedDebts ? JSON.parse(savedDebts) : []);
        setExpenses(savedExpenses ? JSON.parse(savedExpenses) : []);
      } else {
        const { sampleAccounts, sampleTransactions } = generateSampleData();
        setAccounts(sampleAccounts);
        setTransactions(sampleTransactions);
        setBalanceUpdates([]);
        setDebts([]);
        setExpenses([]);
      }
    } catch {
      const { sampleAccounts, sampleTransactions } = generateSampleData();
      setAccounts(sampleAccounts);
      setTransactions(sampleTransactions);
      setBalanceUpdates([]);
      setDebts([]);
      setExpenses([]);
    }
    setActiveProfileId(profileId);
    setExpandedAccountIds({});
  };

  const handleUnlockWithPin = (e) => {
    e.preventDefault();
    const targetProfile = pendingProfile;
    const cleanPin = String(pinInput || '').replace(/\D/g, '');
    if (!targetProfile) return;

    if (targetProfile.pin && cleanPin !== String(targetProfile.pin)) {
      setPinError('PIN salah. Silakan coba lagi.');
      return;
    }

    switchToProfileData(targetProfile.id);
    setIsLocked(false);
    setPinInput('');
    setPinError('');
    showToast(`Masuk ke profil "${targetProfile.name}".`);
  };

  const handleLockApp = () => {
    setPendingProfileId(activeProfileId);
    setPinInput('');
    setPinError('');
    setIsLocked(true);
  };

  const openAddProfileModal = () => {
    setEditingProfileId(null);
    setProfileForm({
      name: '',
      pin: '',
      confirmPin: '',
      avatarColor: PROFILE_AVATAR_COLORS[profiles.length % PROFILE_AVATAR_COLORS.length],
      copyCurrentData: false,
    });
    setIsProfileModalOpen(true);
  };

  const openEditProfileModal = (profile) => {
    setEditingProfileId(profile.id);
    setProfileForm({
      name: profile.name || '',
      pin: profile.pin || '',
      confirmPin: profile.pin || '',
      avatarColor: profile.avatarColor || PROFILE_AVATAR_COLORS[0],
      copyCurrentData: false,
    });
    setIsProfileModalOpen(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const cleanName = profileForm.name.trim();
    const cleanPin = String(profileForm.pin || '').replace(/\D/g, '');
    const cleanConfirm = String(profileForm.confirmPin || '').replace(/\D/g, '');

    if (!cleanName) {
      showToast('Nama profil wajib diisi.', 'error');
      return;
    }
    if (cleanPin.length < 4 || cleanPin.length > 6) {
      showToast('PIN harus terdiri dari 4 sampai 6 digit angka.', 'error');
      return;
    }
    if (cleanPin !== cleanConfirm) {
      showToast('Konfirmasi PIN tidak cocok.', 'error');
      return;
    }

    if (editingProfileId) {
      setProfiles((prev) =>
        prev.map((p) =>
          p.id === editingProfileId
            ? { ...p, name: cleanName, pin: cleanPin, avatarColor: profileForm.avatarColor }
            : p
        )
      );
      setIsProfileModalOpen(false);
      showToast(`Profil "${cleanName}" berhasil diperbarui.`);
      return;
    }

    const newId = 'prof_' + Date.now();
    const newProfile = {
      id: newId,
      name: cleanName,
      pin: cleanPin,
      avatarColor: profileForm.avatarColor,
    };

    if (profileForm.copyCurrentData) {
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_ACCOUNTS, newId), JSON.stringify(accounts));
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_TRANSACTIONS, newId), JSON.stringify(transactions));
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_BALANCE_UPDATES, newId), JSON.stringify(balanceUpdates));
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_DEBTS, newId), JSON.stringify(debts));
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_EXPENSES, newId), JSON.stringify(expenses));
    } else {
      const { sampleAccounts, sampleTransactions } = generateSampleData();
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_ACCOUNTS, newId), JSON.stringify(sampleAccounts));
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_TRANSACTIONS, newId), JSON.stringify(sampleTransactions));
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_BALANCE_UPDATES, newId), JSON.stringify([]));
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_DEBTS, newId), JSON.stringify([]));
      localStorage.setItem(getProfileStorageKey(STORAGE_KEY_EXPENSES, newId), JSON.stringify([]));
    }

    setProfiles((prev) => [...prev, newProfile]);
    setPendingProfileId(newId);
    setPinInput('');
    setPinError('');
    setIsProfileModalOpen(false);
    setIsLocked(true);
    showToast(`Profil "${cleanName}" dibuat. Masukkan PIN untuk masuk.`);
  };

  const handleDeleteProfile = (profile) => {
    if (profiles.length <= 1) {
      showToast('Minimal harus ada 1 profil tersisa.', 'error');
      return;
    }

    setConfirmDialog({
      isOpen: true,
      title: `Hapus profil "${profile.name}"?`,
      message: 'Data saldo, cicilan, dan pengeluaran milik profil ini akan dihapus dari penyimpanan lokal.',
      confirmLabel: 'Hapus Profil',
      danger: true,
      onConfirm: () => {
        const remaining = profiles.filter((p) => p.id !== profile.id);
        setProfiles(remaining);
        [
          STORAGE_KEY_ACCOUNTS,
          STORAGE_KEY_TRANSACTIONS,
          STORAGE_KEY_BALANCE_UPDATES,
          STORAGE_KEY_DEBTS,
          STORAGE_KEY_EXPENSES,
        ].forEach((baseKey) => {
          localStorage.removeItem(getProfileStorageKey(baseKey, profile.id));
        });

        if (activeProfileId === profile.id) {
          const nextId = remaining[0].id;
          setPendingProfileId(nextId);
          setPinInput('');
          setPinError('');
          setIsLocked(true);
        }
        setConfirmDialog((c) => ({ ...c, isOpen: false }));
        showToast(`Profil "${profile.name}" dihapus.`);
      },
    });
  };

  // ==========================================
  // HANDLER UPDATE SALDO LANGSUNG (RECONCILIATION)
  // ==========================================

  const openUpdateBalanceModal = (acc) => {
    const currentBal = Math.max(0, Number(acc.currentBalance) || 0);
    setUpdatingAccount(acc);
    setEditingUpdateEntry(null);
    setUpdateBalanceForm({
      newBalanceFormatted: formatThousandInput(currentBal),
      note: '',
      recordAsAdjustment: true,
    });
    setIsUpdateBalanceModalOpen(true);
  };

  const openEditBalanceUpdateModal = (acc, upd) => {
    const currentBal = Math.max(0, Number(acc.currentBalance) || 0);
    const oldDelta = Number(upd.delta) || 0;
    const inferredNewBalance =
      upd.newBalance !== null && upd.newBalance !== undefined
        ? Math.max(0, Number(upd.newBalance) || 0)
        : Math.max(0, currentBal - oldDelta + Math.abs(oldDelta));

    setUpdatingAccount(acc);
    setEditingUpdateEntry(upd);
    setUpdateBalanceForm({
      newBalanceFormatted: formatThousandInput(inferredNewBalance),
      note: upd.note || '',
      recordAsAdjustment: upd.recordedAsAdjustment !== false,
    });
    setIsUpdateBalanceModalOpen(true);
  };

  const handleDeleteBalanceUpdate = (acc, upd) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Hapus Riwayat Update?',
      message: `Riwayat update pada ${formatDateID(upd.date)} sebesar ${formatIDR(
        Math.abs(Number(upd.delta) || 0)
      )} akan dihapus dan saldo ${acc.name} otomatis disesuaikan kembali.`,
      confirmLabel: 'Hapus Riwayat',
      danger: true,
      onConfirm: () => {
        const isTransferHistory =
          upd.kind === 'transfer' ||
          String(upd.id || '').startsWith('tx_out_') ||
          String(upd.id || '').startsWith('tx_in_');

        if (isTransferHistory && upd.sourceTxId) {
          setTransactions((prev) =>
            prev.filter((tx) => String(tx.id) !== String(upd.sourceTxId))
          );
        } else {
          setBalanceUpdates((prev) =>
            prev.filter((u) => String(u.id) !== String(upd.id))
          );
          if (upd.sourceTxId) {
            setTransactions((prev) =>
              prev.filter((tx) => String(tx.id) !== String(upd.sourceTxId))
            );
          }
        }

        setConfirmDialog((c) => ({ ...c, isOpen: false }));
        showToast('Riwayat update dihapus & saldo disesuaikan.');
      },
    });
  };

  const handleSaveBalanceUpdate = (e) => {
    e.preventDefault();
    if (!updatingAccount) return;

    const accKey = String(updatingAccount.id);
    const liveAccount = accountsWithBalance.find((a) => String(a.id) === accKey);
    const currentBalance = Math.max(
      0,
      Number(liveAccount ? liveAccount.currentBalance : updatingAccount.currentBalance) || 0
    );
    const newBalance = Math.max(0, parseThousandInput(updateBalanceForm.newBalanceFormatted));

    const nowIso = new Date().toISOString();
    const todayStr = getTodayString();
    const cleanNote =
      updateBalanceForm.note.trim() ||
      (newBalance >= currentBalance
        ? 'Penyesuaian saldo lebih (update langsung)'
        : 'Penyesuaian saldo kurang (update langsung)');

    // Mode Edit Riwayat Update yang sudah ada
    if (editingUpdateEntry) {
      const oldDelta = Number(editingUpdateEntry.delta) || 0;
      const isTransferHistory =
        editingUpdateEntry.kind === 'transfer' ||
        String(editingUpdateEntry.id || '').startsWith('tx_out_') ||
        String(editingUpdateEntry.id || '').startsWith('tx_in_');

      if (isTransferHistory && editingUpdateEntry.sourceTxId) {
        const updatedAmt = Math.max(1, newBalance);
        setTransactions((prev) =>
          prev.map((tx) =>
            String(tx.id) === String(editingUpdateEntry.sourceTxId)
              ? {
                  ...tx,
                  amount: updatedAmt,
                  note: cleanNote,
                }
              : tx
          )
        );
      } else {
        const previousBalance = Math.max(0, currentBalance - oldDelta);
        const nextDelta = newBalance - previousBalance;

        if (nextDelta === 0) {
          setBalanceUpdates((prev) =>
            prev.filter((u) => String(u.id) !== String(editingUpdateEntry.id))
          );
          if (editingUpdateEntry.sourceTxId) {
            setTransactions((prev) =>
              prev.filter((tx) => String(tx.id) !== String(editingUpdateEntry.sourceTxId))
            );
          }
        } else {
          const targetTxId = editingUpdateEntry.sourceTxId || 'tx_adj_' + Date.now();
          setBalanceUpdates((prev) =>
            prev.map((u) =>
              String(u.id) === String(editingUpdateEntry.id)
                ? {
                    ...u,
                    timestamp: nowIso,
                    previousBalance,
                    newBalance,
                    delta: nextDelta,
                    note: cleanNote,
                    recordedAsAdjustment: Boolean(updateBalanceForm.recordAsAdjustment),
                    sourceTxId: targetTxId,
                  }
                : u
            )
          );

          setTransactions((prev) => {
            const exists = prev.some((tx) => String(tx.id) === String(targetTxId));
            const nextTx = {
              id: targetTxId,
              type: 'adjustment',
              delta: nextDelta,
              amount: Math.abs(nextDelta),
              date: editingUpdateEntry.date || todayStr,
              accountId: accKey,
              toAccountId: '',
              category: updateBalanceForm.recordAsAdjustment ? 'Penyesuaian Saldo' : 'Update Saldo',
              note: cleanNote,
              isAdjustment: Boolean(updateBalanceForm.recordAsAdjustment),
            };
            return exists
              ? prev.map((tx) => (String(tx.id) === String(targetTxId) ? nextTx : tx))
              : [nextTx, ...prev];
          });
        }
      }

      setExpandedAccountIds((prev) => ({ ...prev, [accKey]: true }));
      setIsUpdateBalanceModalOpen(false);
      setUpdatingAccount(null);
      setEditingUpdateEntry(null);
      showToast(`Riwayat update ${updatingAccount.name} berhasil diperbarui.`);
      return;
    }

    // Mode Tambah Update Saldo Baru
    const delta = newBalance - currentBalance;

    if (delta === 0) {
      showToast('Nilai saldo baru sama dengan saldo saat ini (selisih Rp 0).', 'error');
      return;
    }

    const adjId = 'tx_adj_' + Date.now();
    const updateEntry = {
      id: 'upd_' + Date.now(),
      timestamp: nowIso,
      date: todayStr,
      accountId: accKey,
      accountName: updatingAccount.name,
      previousBalance: currentBalance,
      newBalance,
      delta,
      note: cleanNote,
      recordedAsAdjustment: Boolean(updateBalanceForm.recordAsAdjustment),
      sourceTxId: adjId,
    };

    // Bersihkan transfer lama pada akun ini jika user mengupdate saldo langsung agar tidak menimpa nilai baru
    setTransactions((prev) =>
      prev.filter(
        (tx) =>
          !(
            tx.type === 'transfer' &&
            (String(tx.accountId) === accKey || String(tx.toAccountId) === accKey)
          )
      )
    );
    setAccounts((prev) =>
      prev.map((a) => (String(a.id) === accKey ? { ...a, balance: newBalance } : a))
    );
    setBalanceUpdates((prev) => [updateEntry, ...prev]);
    setExpandedAccountIds((prev) => ({
      ...prev,
      [accKey]: true,
    }));
    setIsUpdateBalanceModalOpen(false);
    setUpdatingAccount(null);
    showToast(
      `Saldo ${updatingAccount.name} diperbarui menjadi ${formatIDR(newBalance)} (${
        delta > 0 ? '+' : ''
      }${formatIDR(delta)}).`
    );
  };

  // ==========================================
  // HANDLER KELOLA TRANSFER
  // ==========================================

  const openAddTransactionModal = () => {
    if (accounts.length < 2) {
      showToast('Butuh minimal 2 rekening/dompet untuk melakukan transfer.', 'error');
      openAddAccountModal();
      return;
    }

    const firstAcc = accounts[0]?.id || '';
    const secondAcc = accounts[1]?.id || firstAcc;

    setEditingTxId(null);
    setBalanceWarning(null);
    setTxForm({
      type: 'transfer',
      amountFormatted: '',
      date: getTodayString(),
      accountId: firstAcc,
      toAccountId: secondAcc,
      category: 'Transfer Antar Rekening',
      note: '',
    });
    setIsTxModalOpen(true);
  };

  const openEditTransactionModal = (tx) => {
    setEditingTxId(tx.id);
    setBalanceWarning(null);
    setTxForm({
      type: 'transfer',
      amountFormatted: formatThousandInput(tx.amount),
      date: tx.date,
      accountId: tx.accountId,
      toAccountId: tx.toAccountId || (accounts[1]?.id || accounts[0]?.id || ''),
      category: tx.category || 'Transfer Antar Rekening',
      note: tx.note || '',
    });
    setIsTxModalOpen(true);
  };

  // Fungsi penyimpanan transfer atomik dengan pengecekan saldo minus
  const commitTransactionSave = (payload) => {
    setTransactions((prev) => {
      const next = editingTxId
        ? prev.map((t) => (String(t.id) === String(editingTxId) ? payload : t))
        : [payload, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY_TRANSACTIONS, JSON.stringify(next));
      } catch (err) {
        console.error('Gagal menyimpan transfer:', err);
      }
      return next;
    });

    showToast(
      editingTxId
        ? `Transfer diperbarui (${formatIDR(payload.amount)}) & saldo tersinkronisasi.`
        : `Transfer ${formatIDR(payload.amount)} berhasil dicatat!`
    );

    const [y, m] = payload.date.split('-').map(Number);
    if (y && m) {
      setSelectedYear(y);
      setSelectedMonth(m - 1);
    }

    setIsTxModalOpen(false);
  };

  const handleSaveTransaction = (e, bypassWarning = false) => {
    e.preventDefault();
    const amount = parseThousandInput(txForm.amountFormatted);

    if (!amount || amount <= 0) {
      showToast('Masukkan nominal Rupiah lebih dari 0.', 'error');
      return;
    }
    if (!txForm.accountId) {
      showToast('Pilih rekening atau dompet asal terlebih dahulu.', 'error');
      return;
    }
    if (accounts.length < 2) {
      showToast('Butuh minimal 2 rekening/dompet untuk melakukan transfer.', 'error');
      return;
    }
    if (!txForm.toAccountId || txForm.accountId === txForm.toAccountId) {
      showToast('Rekening asal dan tujuan transfer tidak boleh sama.', 'error');
      return;
    }

    const payload = {
      id: editingTxId || 'tx_' + Date.now(),
      type: 'transfer',
      amount,
      date: txForm.date || getTodayString(),
      accountId: String(txForm.accountId),
      toAccountId: String(txForm.toAccountId),
      category: txForm.category.trim() || 'Transfer Antar Rekening',
      note: txForm.note.trim(),
    };

    if (!bypassWarning) {
      const availableBalance = Math.max(0, effectiveBalancesForForm[payload.accountId] ?? 0);
      const projectedBalance = availableBalance - payload.amount;

      if (projectedBalance < 0) {
        const accObj = accountsWithBalance.find((a) => a.id === payload.accountId);
        showToast(
          `Saldo ${accObj?.name || 'rekening'} tidak cukup (${formatIDR(availableBalance)}). Saldo tidak boleh minus.`,
          'error'
        );
        return;
      }
    }

    commitTransactionSave(payload);
  };

  const handleDeleteTransaction = (tx) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Hapus Catatan Transaksi?',
      message: `Transaksi "${tx.category}" sebesar ${formatIDR(tx.amount)} pada ${formatDateID(tx.date)} akan dihapus dan saldo rekening otomatis disesuaikan kembali.`,
      confirmLabel: 'Hapus Transaksi',
      danger: true,
      onConfirm: () => {
        setTransactions((prev) => prev.filter((t) => t.id !== tx.id));
        setConfirmDialog((c) => ({ ...c, isOpen: false }));
        showToast('Transaksi dihapus & saldo disesuaikan.');
      },
    });
  };

  // ==========================================
  // EKSPOR CSV & RESET DATA
  // ==========================================

  const handleExportCSV = () => {
    const accountNameById = (id) => accounts.find((a) => a.id === id)?.name || '-';

    const headers = [
      'Tanggal',
      'Jenis',
      'Rekening/Dompet Asal',
      'Rekening/Dompet Tujuan',
      'Kategori',
      'Nominal (IDR)',
      'Catatan'
    ];

    const sortedTx = [...transactions].sort((a, b) => b.date.localeCompare(a.date));

    const rows = sortedTx.map((tx) => {
      const jenisLabel = 'Transfer';
      const asal = accountNameById(tx.accountId);
      const tujuan = accountNameById(tx.toAccountId);
      const safeNote = `"${(tx.note || '').replace(/"/g, '""')}"`;
      const safeCat = `"${(tx.category || '').replace(/"/g, '""')}"`;
      return [tx.date, jenisLabel, `"${asal}"`, `"${tujuan}"`, safeCat, tx.amount, safeNote].join(',');
    });

    // Tambahkan ringkasan saldo rekening di bagian bawah CSV
    const summarySection = [
      '',
      'RINGKASAN SALDO REKENING & DOMPET',
      'Nama Rekening/Dompet,Jenis,Saldo Saat Ini (IDR)',
      ...accountsWithBalance.map((acc) => {
        const typeObj = ACCOUNT_TYPES.find((t) => t.id === acc.type);
        return `"${acc.name}","${typeObj?.label || acc.type}",${acc.currentBalance}`;
      }),
      `"TOTAL GABUNGAN","",${balanceSummary.totalAll}`
    ];

    const csvContent = '\uFEFF' + [headers.join(','), ...rows, ...summarySection].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Rekap-DompetKu-${getTodayString()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('File CSV berhasil diunduh!');
  };

  const handleResetData = () => {
    setConfirmDialog({
      isOpen: true,
      title: 'Atur Ulang Data Aplikasi?',
      message:
        'Pilih ini untuk mengembalikan seluruh daftar rekening dan transaksi ke data contoh awal (BCA, Mandiri, GoPay, Dompet Tunai). Data yang sudah Anda input akan terganti.',
      confirmLabel: 'Reset ke Data Contoh',
      danger: true,
      onConfirm: () => {
        const { sampleAccounts, sampleTransactions } = generateSampleData();
        setAccounts(sampleAccounts);
        setTransactions(sampleTransactions);
        const today = new Date();
        setSelectedMonth(today.getMonth());
        setSelectedYear(today.getFullYear());
        setConfirmDialog((c) => ({ ...c, isOpen: false }));
        showToast('Data berhasil dikembalikan ke contoh awal.');
      },
    });
  };

  const handleClearEmptyData = () => {
    setConfirmDialog({
      isOpen: true,
      title: 'Kosongkan Semua Data (Mulai dari Nol)?',
      message:
        'Semua rekening, dompet, riwayat transaksi, riwayat update saldo, hutang/cicilan, dan catatan pengeluaran akan dihapus bersih.',
      confirmLabel: 'Kosongkan Semua',
      danger: true,
      onConfirm: () => {
        setAccounts([]);
        setTransactions([]);
        setBalanceUpdates([]);
        setDebts([]);
        setExpenses([]);
        setConfirmDialog((c) => ({ ...c, isOpen: false }));
        showToast('Semua data dikosongkan. Silakan tambah rekening pertama Anda!');
      },
    });
  };

  // ==========================================
  // HANDLER HUTANG & CICILAN
  // ==========================================

  const openAddDebtModal = () => {
    setEditingDebtId(null);
    setDebtForm({
      title: '',
      lender: '',
      category: 'Cicilan',
      totalAmountFormatted: '',
      monthlyInstallmentFormatted: '',
      paidAmountFormatted: '',
      tenorMonths: '12',
      transactionDate: getTodayString(),
      dueDate: getTodayString(),
      note: '',
    });
    setIsDebtModalOpen(true);
  };

  const openEditDebtModal = (debt) => {
    const inferredTenor = Math.max(1, Math.min(120, Number(debt.tenorMonths) || 12));
    const inferredMonthly =
      Number(debt.monthlyInstallment) > 0
        ? Number(debt.monthlyInstallment)
        : Number(debt.totalAmount) > 0
        ? Math.round(Number(debt.totalAmount) / inferredTenor)
        : 0;
    setEditingDebtId(debt.id);
    setDebtForm({
      title: debt.title || '',
      lender: debt.lender || '',
      category: debt.category || 'Cicilan',
      totalAmountFormatted: formatThousandInput(debt.totalAmount || 0),
      monthlyInstallmentFormatted: inferredMonthly > 0 ? formatThousandInput(inferredMonthly) : '',
      paidAmountFormatted: formatThousandInput(debt.paidAmount || 0),
      tenorMonths: String(inferredTenor),
      transactionDate: debt.transactionDate || getTodayString(),
      dueDate: debt.dueDate || getTodayString(),
      note: debt.note || '',
    });
    setIsDebtModalOpen(true);
  };

  const handleSaveDebt = (e) => {
    e.preventDefault();
    const tenorMonths = Math.max(1, Math.min(120, parseInt(debtForm.tenorMonths, 10) || 12));
    const monthlyInstallment = Math.max(0, parseThousandInput(debtForm.monthlyInstallmentFormatted));
    const totalAmount = monthlyInstallment * tenorMonths;

    const existingDebt = editingDebtId ? debts.find((d) => d.id === editingDebtId) : null;
    const rawPaid = Math.min(totalAmount, Math.max(0, parseThousandInput(debtForm.paidAmountFormatted)));

    // Sinkronkan jumlah bulan terceklist jika tenor berubah
    const prevPaidMonths = Array.isArray(existingDebt?.paidMonths)
      ? existingDebt.paidMonths.filter((m) => m >= 1 && m <= tenorMonths)
      : [];
    const paidMonths =
      prevPaidMonths.length > 0
        ? prevPaidMonths
        : monthlyInstallment > 0
        ? Array.from({ length: Math.min(tenorMonths, Math.floor(rawPaid / monthlyInstallment)) }, (_, i) => i + 1)
        : [];

    if (!debtForm.title.trim()) {
      showToast('Judul hutang atau cicilan wajib diisi.', 'error');
      return;
    }
    if (monthlyInstallment <= 0) {
      showToast('Isi nilai cicilan perbulan lebih dari 0.', 'error');
      return;
    }

    const payload = {
      id: editingDebtId || 'debt_' + Date.now(),
      title: debtForm.title.trim(),
      lender: debtForm.lender.trim(),
      category: debtForm.category || 'Cicilan',
      totalAmount,
      monthlyInstallment,
      paidAmount: rawPaid,
      tenorMonths,
      paidMonths,
      transactionDate: debtForm.transactionDate || getTodayString(),
      dueDate: debtForm.dueDate || getTodayString(),
      note: debtForm.note.trim(),
    };

    setDebts((prev) =>
      editingDebtId ? prev.map((d) => (d.id === editingDebtId ? payload : d)) : [payload, ...prev]
    );
    setIsDebtModalOpen(false);
    showToast(editingDebtId ? 'Hutang/cicilan diperbarui.' : 'Hutang/cicilan ditambahkan.');
  };

  const handleToggleDebtMonth = (debt, monthNumber) => {
    const tenor = Math.max(1, Math.min(120, Number(debt.tenorMonths) || 12));
    const total = Math.max(0, Number(debt.totalAmount) || 0);
    const currentMonths = Array.isArray(debt.paidMonths) ? debt.paidMonths : [];
    const isChecked = currentMonths.includes(monthNumber);

    const nextMonths = isChecked
      ? currentMonths.filter((m) => m !== monthNumber)
      : [...currentMonths, monthNumber].sort((a, b) => a - b);

    const customMonthly = Number(debt.monthlyInstallment) || 0;
    const nextPaidAmount =
      nextMonths.length >= tenor && customMonthly <= 0
        ? total
        : customMonthly > 0
        ? Math.min(total, nextMonths.length * customMonthly)
        : Math.min(total, Math.round(nextMonths.length * (total / tenor)));

    setDebts((prev) =>
      prev.map((d) =>
        d.id === debt.id
          ? {
              ...d,
              tenorMonths: tenor,
              paidMonths: nextMonths,
              paidAmount: nextPaidAmount,
            }
          : d
      )
    );

    showToast(
      !isChecked
        ? `Bulan ke-${monthNumber} pada "${debt.title}" diceklis lunas.`
        : `Ceklis bulan ke-${monthNumber} pada "${debt.title}" dibatalkan.`
    );
  };

  const handlePayInstallment = (debt, stepAmount = 100000) => {
    const total = Math.max(0, Number(debt.totalAmount) || 0);
    const remaining = Math.max(0, total - (Number(debt.paidAmount) || 0));
    if (remaining <= 0) {
      showToast('Hutang/cicilan ini sudah lunas.', 'error');
      return;
    }
    const addPaid = Math.min(remaining, stepAmount);
    const nextPaid = (Number(debt.paidAmount) || 0) + addPaid;
    const tenor = Math.max(1, Math.min(120, Number(debt.tenorMonths) || 12));
    const completedCount =
      nextPaid >= total
        ? tenor
        : Math.min(tenor, Math.floor(nextPaid / Math.max(1, total / tenor)));
    const nextMonths = Array.from({ length: completedCount }, (_, i) => i + 1);

    setDebts((prev) =>
      prev.map((d) =>
        d.id === debt.id ? { ...d, paidAmount: nextPaid, tenorMonths: tenor, paidMonths: nextMonths } : d
      )
    );
    showToast(`Pembayaran ${formatIDR(addPaid)} dicatat untuk "${debt.title}".`);
  };

  const handleDeleteDebt = (debt) => {
    setConfirmDialog({
      isOpen: true,
      title: `Hapus "${debt.title}"?`,
      message: 'Catatan hutang/cicilan ini akan dihapus secara permanen.',
      confirmLabel: 'Hapus',
      danger: true,
      onConfirm: () => {
        setDebts((prev) => prev.filter((d) => d.id !== debt.id));
        setConfirmDialog((c) => ({ ...c, isOpen: false }));
        showToast('Hutang/cicilan dihapus.');
      },
    });
  };

  const handleMarkAllDebtMonthsPaid = (debt) => {
    const tenor = Math.max(1, Math.min(120, Number(debt.tenorMonths) || 12));
    const monthlyAmt =
      Number(debt.monthlyInstallment) > 0
        ? Number(debt.monthlyInstallment)
        : Math.round((Number(debt.totalAmount) || 0) / tenor);
    const totalAmt = monthlyAmt * tenor;
    const allMonths = Array.from({ length: tenor }, (_, i) => i + 1);

    setDebts((prev) =>
      prev.map((d) =>
        d.id === debt.id
          ? {
              ...d,
              tenorMonths: tenor,
              monthlyInstallment: monthlyAmt,
              totalAmount: totalAmt,
              paidMonths: allMonths,
              paidAmount: totalAmt,
            }
          : d
      )
    );
    showToast(`Semua ${tenor} bulan pada "${debt.title}" ditandai lunas.`);
  };

  const handleResetDebtMonths = (debt) => {
    setDebts((prev) =>
      prev.map((d) =>
        d.id === debt.id
          ? {
              ...d,
              paidMonths: [],
              paidAmount: 0,
            }
          : d
      )
    );
    showToast(`Ceklis cicilan "${debt.title}" direset.`);
  };

  // ==========================================
  // HANDLER CATATAN PENGELUARAN
  // ==========================================

  const openAddExpenseModal = () => {
    setEditingExpenseId(null);
    setExpenseForm({
      category: EXPENSE_CATEGORIES[0],
      amountFormatted: '',
      date: getTodayString(),
      accountId: accounts[0]?.id || '',
      note: '',
    });
    setIsExpenseModalOpen(true);
  };

  const openEditExpenseModal = (exp) => {
    setEditingExpenseId(exp.id);
    setExpenseForm({
      category: exp.category || EXPENSE_CATEGORIES[0],
      amountFormatted: formatThousandInput(exp.amount || 0),
      date: exp.date || getTodayString(),
      accountId: exp.accountId || accounts[0]?.id || '',
      note: exp.note || '',
    });
    setIsExpenseModalOpen(true);
  };

  const handleSaveExpense = (e) => {
    e.preventDefault();
    const amount = Math.max(0, parseThousandInput(expenseForm.amountFormatted));
    if (amount <= 0) {
      showToast('Nominal pengeluaran harus lebih dari 0.', 'error');
      return;
    }

    const payload = {
      id: editingExpenseId || 'exp_' + Date.now(),
      category: expenseForm.category || EXPENSE_CATEGORIES[0],
      amount,
      date: expenseForm.date || getTodayString(),
      accountId: expenseForm.accountId || '',
      note: expenseForm.note.trim(),
    };

    setExpenses((prev) =>
      editingExpenseId ? prev.map((x) => (x.id === editingExpenseId ? payload : x)) : [payload, ...prev]
    );
    setIsExpenseModalOpen(false);
    showToast(editingExpenseId ? 'Catatan pengeluaran diperbarui.' : 'Catatan pengeluaran disimpan.');
  };

  const handleDeleteExpense = (exp) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Hapus Catatan Pengeluaran?',
      message: `Pengeluaran "${exp.category}" sebesar ${formatIDR(exp.amount)} akan dihapus.`,
      confirmLabel: 'Hapus',
      danger: true,
      onConfirm: () => {
        setExpenses((prev) => prev.filter((x) => x.id !== exp.id));
        setConfirmDialog((c) => ({ ...c, isOpen: false }));
        showToast('Catatan pengeluaran dihapus.');
      },
    });
  };

  const debtSummary = useMemo(() => {
    let totalDebt = 0;
    let totalPaid = 0;
    let paidOffCount = 0;
    debts.forEach((d) => {
      const tenor = Math.max(1, Number(d.tenorMonths) || 12);
      const monthlyAmt =
        Number(d.monthlyInstallment) > 0
          ? Number(d.monthlyInstallment)
          : Math.round((Number(d.totalAmount) || 0) / tenor);
      const total = monthlyAmt * tenor;
      const paid = Math.min(total, Math.max(0, Number(d.paidAmount) || 0));
      totalDebt += total;
      totalPaid += paid;
      if (total > 0 && paid >= total) paidOffCount += 1;
    });
    return {
      totalDebt,
      totalPaid,
      remaining: Math.max(0, totalDebt - totalPaid),
      count: debts.length,
      paidOffCount,
    };
  }, [debts]);

  const filteredDebts = useMemo(() => {
    return debts.filter((debt) => {
      const tenor = Math.max(1, Number(debt.tenorMonths) || 12);
      const monthlyAmt =
        Number(debt.monthlyInstallment) > 0
          ? Number(debt.monthlyInstallment)
          : Math.round((Number(debt.totalAmount) || 0) / tenor);
      const total = monthlyAmt * tenor;
      const isPaidOff = total > 0 && (Number(debt.paidAmount) || 0) >= total;
      if (debtFilter === 'paid') return isPaidOff;
      if (debtFilter === 'active') return !isPaidOff;
      return true;
    });
  }, [debts, debtFilter]);

  const monthlyExpenses = useMemo(() => {
    return expenses
      .filter((exp) => {
        if (!exp.date) return false;
        const [y, m] = exp.date.split('-').map(Number);
        return y === selectedYear && m - 1 === selectedMonth;
      })
      .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  }, [expenses, selectedMonth, selectedYear]);

  const monthlyExpenseTotal = useMemo(
    () => monthlyExpenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0),
    [monthlyExpenses]
  );

  // Ringkasan kategori pengeluaran bulan terpilih untuk breakdown & filter
  const expenseCategoryBreakdown = useMemo(() => {
    const map = {};
    monthlyExpenses.forEach((exp) => {
      const cat = exp.category || 'Pengeluaran Lainnya';
      if (!map[cat]) {
        map[cat] = { category: cat, total: 0, count: 0 };
      }
      map[cat].total += Number(exp.amount) || 0;
      map[cat].count += 1;
    });
    return Object.values(map).sort((a, b) => b.total - a.total);
  }, [monthlyExpenses]);

  const filteredMonthlyExpenses = useMemo(() => {
    return monthlyExpenses.filter((exp) => {
      if (expenseCategoryFilter !== 'all' && exp.category !== expenseCategoryFilter) {
        return false;
      }
      if (expenseSearchQuery.trim()) {
        const q = expenseSearchQuery.toLowerCase();
        const accName = accounts.find((a) => a.id === exp.accountId)?.name?.toLowerCase() || '';
        const matchCat = (exp.category || '').toLowerCase().includes(q);
        const matchNote = (exp.note || '').toLowerCase().includes(q);
        return matchCat || matchNote || accName.includes(q);
      }
      return true;
    });
  }, [monthlyExpenses, expenseCategoryFilter, expenseSearchQuery, accounts]);

  const filteredExpenseTotal = useMemo(
    () => filteredMonthlyExpenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0),
    [filteredMonthlyExpenses]
  );

  // Rekap grafik garis naik-turun jumlah transaksi pengeluaran per tanggal pada bulan terpilih
  const expenseCountLineChartData = useMemo(() => {
    const byDate = {};
    filteredMonthlyExpenses.forEach((exp) => {
      const dateKey = exp.date || getTodayString();
      if (!byDate[dateKey]) {
        byDate[dateKey] = { date: dateKey, count: 0, totalAmount: 0 };
      }
      byDate[dateKey].count += 1;
      byDate[dateKey].totalAmount += Number(exp.amount) || 0;
    });

    const points = Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date));
    const maxCount = points.reduce((max, p) => Math.max(max, p.count), 1);
    const minCount = points.reduce((min, p) => Math.min(min, p.count), 0);

    return {
      points,
      minCount,
      maxCount: maxCount === minCount ? minCount + 1 : maxCount,
    };
  }, [filteredMonthlyExpenses]);

  // Rekap grafik garis total pengeluaran per bulan dalam setahun (Jan - Des)
  const yearlyExpenseLineChartData = useMemo(() => {
    const monthlyTotals = Array.from({ length: 12 }, (_, monthIdx) => ({
      monthIdx,
      label: SHORT_MONTH_NAMES_ID[monthIdx],
      totalAmount: 0,
      count: 0,
    }));

    expenses.forEach((exp) => {
      if (!exp.date) return;
      const [y, m] = exp.date.split('-').map(Number);
      if (y !== selectedYear || !m || m < 1 || m > 12) return;

      if (expenseCategoryFilter !== 'all' && exp.category !== expenseCategoryFilter) {
        return;
      }

      if (expenseSearchQuery.trim()) {
        const q = expenseSearchQuery.toLowerCase();
        const accName = accounts.find((a) => a.id === exp.accountId)?.name?.toLowerCase() || '';
        const matchCat = (exp.category || '').toLowerCase().includes(q);
        const matchNote = (exp.note || '').toLowerCase().includes(q);
        if (!matchCat && !matchNote && !accName.includes(q)) return;
      }

      const bucket = monthlyTotals[m - 1];
      bucket.totalAmount += Number(exp.amount) || 0;
      bucket.count += 1;
    });

    const yearlyTotal = monthlyTotals.reduce((sum, item) => sum + item.totalAmount, 0);
    const minVal = monthlyTotals.reduce((min, item) => Math.min(min, item.totalAmount), 0);
    const maxVal = monthlyTotals.reduce((max, item) => Math.max(max, item.totalAmount), 1);

    return {
      points: monthlyTotals,
      yearlyTotal,
      minVal,
      maxVal: maxVal === minVal ? minVal + 1 : maxVal,
    };
  }, [expenses, selectedYear, expenseCategoryFilter, expenseSearchQuery, accounts]);

  // Helper mencari info rekening & warna
  const getAccountById = (id) => accountsWithBalance.find((a) => String(a.id) === String(id));
  const getColorMeta = (colorId) =>
    ACCOUNT_COLORS.find((c) => c.id === colorId) || ACCOUNT_COLORS[0];
  const getTypeMeta = (typeId) =>
    ACCOUNT_TYPES.find((t) => t.id === typeId) || ACCOUNT_TYPES[0];

  const balanceSummary = useMemo(() => {
    let totalAll = 0;
    let totalBank = 0;
    let totalEwallet = 0;
    let totalCash = 0;

    accountsWithBalance.forEach((acc) => {
      const bal = Math.max(0, Number(acc.currentBalance) || 0);
      totalAll += bal;
      if (acc.type === 'bank') totalBank += bal;
      else if (acc.type === 'ewallet') totalEwallet += bal;
      else totalCash += bal;
    });

    return { totalAll, totalBank, totalEwallet, totalCash };
  }, [accountsWithBalance]);

  const balanceUpdateSummary = useMemo(() => {
    const netDelta = balanceUpdates.reduce((sum, u) => sum + (Number(u.delta) || 0), 0);
    return { netDelta, count: balanceUpdates.length };
  }, [balanceUpdates]);

  const effectiveBalancesForForm = useMemo(() => {
    const map = {};
    accountsWithBalance.forEach((acc) => {
      map[String(acc.id)] = Math.max(0, Number(acc.currentBalance) || 0);
    });
    if (editingTxId) {
      const existing = transactions.find((t) => String(t.id) === String(editingTxId));
      if (existing && existing.type === 'transfer' && existing.accountId) {
        const key = String(existing.accountId);
        map[key] = (map[key] || 0) + (Number(existing.amount) || 0);
      }
    }
    return map;
  }, [accountsWithBalance, transactions, editingTxId]);

  const sixMonthsChartData = useMemo(() => {
    const result = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(selectedYear, selectedMonth - i, 1);
      const y = d.getFullYear();
      const m = d.getMonth();
      const transfer = transactions
        .filter((tx) => {
          if (tx.type !== 'transfer' || !tx.date) return false;
          const [ty, tm] = tx.date.split('-').map(Number);
          return ty === y && tm - 1 === m;
        })
        .reduce((sum, tx) => sum + (Number(tx.amount) || 0), 0);
      result.push({ label: SHORT_MONTH_NAMES_ID[m], transfer });
    }
    return result;
  }, [transactions, selectedMonth, selectedYear]);

  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear((y) => y - 1);
    } else {
      setSelectedMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear((y) => y + 1);
    } else {
      setSelectedMonth((m) => m + 1);
    }
  };

  const openAddAccountModal = () => {
    setEditingAccId(null);
    setAccForm({
      name: '',
      type: 'bank',
      color: 'blue',
      accountNumber: '',
      customLogo: '',
    });
    setIsAccModalOpen(true);
  };

  const openEditAccountModal = (acc) => {
    setEditingAccId(acc.id);
    setAccForm({
      name: acc.name || '',
      type: acc.type || 'bank',
      color: acc.color || 'blue',
      accountNumber: acc.accountNumber || '',
      customLogo: acc.customLogo || '',
    });
    setIsAccModalOpen(true);
  };

  const handleSaveAccount = (e) => {
    e.preventDefault();
    const cleanName = accForm.name.trim();
    if (!cleanName) {
      showToast('Nama rekening/dompet wajib diisi.', 'error');
      return;
    }

    if (editingAccId) {
      setAccounts((prev) =>
        prev.map((a) =>
          String(a.id) === String(editingAccId)
            ? {
                ...a,
                name: cleanName,
                type: accForm.type,
                color: accForm.color,
                accountNumber: accForm.accountNumber.trim(),
                customLogo: accForm.customLogo || '',
              }
            : a
        )
      );
      setIsAccModalOpen(false);
      showToast(`Rekening "${cleanName}" diperbarui.`);
      return;
    }

    const newAcc = {
      id: 'acc_' + Date.now(),
      name: cleanName,
      type: accForm.type,
      color: accForm.color,
      accountNumber: accForm.accountNumber.trim(),
      customLogo: accForm.customLogo || '',
      balance: 0,
    };
    setAccounts((prev) => [...prev, newAcc]);
    setIsAccModalOpen(false);
    showToast(`Rekening "${cleanName}" ditambahkan.`);
  };

  const handleDeleteAccount = (acc) => {
    setConfirmDialog({
      isOpen: true,
      title: `Hapus "${acc.name}"?`,
      message: 'Rekening/dompet ini akan dihapus dari daftar.',
      confirmLabel: 'Hapus Rekening',
      danger: true,
      onConfirm: () => {
        setAccounts((prev) => prev.filter((a) => String(a.id) !== String(acc.id)));
        setBalanceUpdates((prev) => prev.filter((u) => String(u.accountId) !== String(acc.id)));
        setConfirmDialog((c) => ({ ...c, isOpen: false }));
        showToast(`Rekening "${acc.name}" dihapus.`);
      },
    });
  };

  const handleUploadLogoFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAccForm((prev) => ({ ...prev, customLogo: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleAccountExpand = (accountId) => {
    const key = String(accountId);
    setExpandedAccountIds((prev) => {
      const nextValue = !prev[key];
      return {
        ...prev,
        [key]: nextValue,
      };
    });
  };

  // Nilai maksimum grafik 6 bulan untuk skala tinggi batang
  const maxChartValue = useMemo(() => {
    let max = 100000;
    sixMonthsChartData.forEach((d) => {
      if (d.transfer > max) max = d.transfer;
    });
    return max;
  }, [sixMonthsChartData]);

  // Data grafik batang divergen untuk akumulasi update saldo per tanggal
  const divergenceChartData = useMemo(() => {
    const filtered =
      updateHistoryAccountFilter === 'all'
        ? allBalanceUpdates
        : allBalanceUpdates.filter((u) =>
            (u.accounts || []).some((name) => name === updateHistoryAccountFilter)
          );
    const items = [...filtered].slice(0, 10).reverse();
    const maxAbs = items.reduce(
      (acc, item) => Math.max(acc, Math.abs(Number(item.delta) || 0)),
      1
    );
    return { items, maxAbs };
  }, [allBalanceUpdates, updateHistoryAccountFilter]);

  // Data grafik garis pergerakan naik-turun total saldo keseluruhan per update tanggal
  const balanceLineChartData = useMemo(() => {
    const filtered =
      updateHistoryAccountFilter === 'all'
        ? allBalanceUpdates
        : allBalanceUpdates.filter((u) =>
            (u.accounts || []).some((name) => name === updateHistoryAccountFilter)
          );

    const chronological = [...filtered].sort((a, b) => a.date.localeCompare(b.date));
    let runningTotal = 0;

    const points = chronological.map((item) => {
      const delta = Number(item.delta) || 0;
      const explicitTotal = Number(item.totalNewBalance) || 0;
      runningTotal = explicitTotal > 0 ? explicitTotal : Math.max(0, runningTotal + delta);

      return {
        id: item.id,
        date: item.date,
        count: item.count,
        delta,
        totalBalance: runningTotal,
      };
    });

    const minVal = points.reduce((min, p) => Math.min(min, p.totalBalance), 0);
    const maxVal = points.reduce((max, p) => Math.max(max, p.totalBalance), 1);

    return {
      points,
      minVal,
      maxVal: maxVal === minVal ? minVal + 1 : maxVal,
    };
  }, [allBalanceUpdates, updateHistoryAccountFilter]);

  // Rekap grafik garis total saldo per bulan dalam setahun (Jan - Des)
  const yearlyBalanceLineChartData = useMemo(() => {
    const filtered =
      updateHistoryAccountFilter === 'all'
        ? allBalanceUpdates
        : allBalanceUpdates.filter((u) =>
            (u.accounts || []).some((name) => name === updateHistoryAccountFilter)
          );

    const sortedAll = [...filtered].sort((a, b) => a.date.localeCompare(b.date));
    const monthlyBuckets = Array.from({ length: 12 }, (_, monthIdx) => ({
      monthIdx,
      label: SHORT_MONTH_NAMES_ID[monthIdx],
      totalBalance: 0,
      delta: 0,
      updateCount: 0,
      hasData: false,
    }));

    let carryBalance =
      updateHistoryAccountFilter === 'all'
        ? balanceSummary.totalAll
        : accountsWithBalance
            .filter((acc) => acc.name === updateHistoryAccountFilter)
            .reduce((sum, acc) => sum + (Number(acc.currentBalance) || 0), 0);

    // Hitung saldo akhir tiap bulan pada tahun terpilih dari riwayat update kronologis
    const yearCutoff = `${selectedYear}-12-31`;
    const priorUpdates = sortedAll.filter((u) => u.date < `${selectedYear}-01-01`);
    let runningBalance = 0;

    if (priorUpdates.length > 0) {
      const lastPrior = priorUpdates[priorUpdates.length - 1];
      runningBalance = Number(lastPrior.totalNewBalance) || 0;
    }

    for (let m = 0; m < 12; m++) {
      const monthPrefix = `${selectedYear}-${String(m + 1).padStart(2, '0')}-`;
      const monthUpdates = sortedAll.filter(
        (u) => u.date >= `${monthPrefix}01` && u.date <= `${monthPrefix}31`
      );

      let monthDelta = 0;
      if (monthUpdates.length > 0) {
        const lastOfMonth = monthUpdates[monthUpdates.length - 1];
        runningBalance =
          Number(lastOfMonth.totalNewBalance) > 0
            ? Number(lastOfMonth.totalNewBalance)
            : Math.max(0, runningBalance + monthUpdates.reduce((s, x) => s + (Number(x.delta) || 0), 0));
        monthDelta = monthUpdates.reduce((s, x) => s + (Number(x.delta) || 0), 0);
        monthlyBuckets[m].hasData = true;
        monthlyBuckets[m].updateCount = monthUpdates.length;
      } else if (m === new Date().getMonth() && selectedYear === new Date().getFullYear() && carryBalance > 0) {
        runningBalance = carryBalance;
      }

      monthlyBuckets[m].totalBalance = Math.max(0, runningBalance);
      monthlyBuckets[m].delta = monthDelta;
    }

    const minVal = monthlyBuckets.reduce((min, item) => Math.min(min, item.totalBalance), 0);
    const maxVal = monthlyBuckets.reduce((max, item) => Math.max(max, item.totalBalance), 1);

    return {
      points: monthlyBuckets,
      minVal,
      maxVal: maxVal === minVal ? minVal + 1 : maxVal,
    };
  }, [allBalanceUpdates, updateHistoryAccountFilter, selectedYear, balanceSummary.totalAll, accountsWithBalance]);

  // Rekap grafik garis total kewajiban/cicilan per bulan dalam setahun (Jan - Des)
  const yearlyDebtLineChartData = useMemo(() => {
    const monthlyBuckets = Array.from({ length: 12 }, (_, monthIdx) => ({
      monthIdx,
      label: SHORT_MONTH_NAMES_ID[monthIdx],
      totalAmount: 0,
      paidAmount: 0,
      count: 0,
    }));

    filteredDebts.forEach((debt) => {
      const dateStr = debt.dueDate || debt.transactionDate || '';
      if (!dateStr) return;
      const [y, m] = dateStr.split('-').map(Number);
      if (y !== selectedYear || !m || m < 1 || m > 12) return;

      const tenor = Math.max(1, Number(debt.tenorMonths) || 12);
      const monthlyAmt =
        Number(debt.monthlyInstallment) > 0
          ? Number(debt.monthlyInstallment)
          : Math.round((Number(debt.totalAmount) || 0) / tenor);
      const totalAmt = monthlyAmt * tenor;
      const paidAmt = Math.min(totalAmt, Math.max(0, Number(debt.paidAmount) || 0));

      const bucket = monthlyBuckets[m - 1];
      bucket.totalAmount += totalAmt;
      bucket.paidAmount += paidAmt;
      bucket.count += 1;
    });

    const yearlyTotal = monthlyBuckets.reduce((sum, item) => sum + item.totalAmount, 0);
    const minVal = monthlyBuckets.reduce((min, item) => Math.min(min, item.totalAmount), 0);
    const maxVal = monthlyBuckets.reduce((max, item) => Math.max(max, item.totalAmount), 1);

    return {
      points: monthlyBuckets,
      yearlyTotal,
      minVal,
      maxVal: maxVal === minVal ? minVal + 1 : maxVal,
    };
  }, [filteredDebts, selectedYear]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-24 md:pb-12">
      {/* NOTIFIKASI TOAST */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 max-w-sm animate-bounce">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-lg border ${
              toast.type === 'error'
                ? 'bg-rose-600 text-white border-rose-700'
                : 'bg-slate-900 text-white border-slate-700'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-200" />
            ) : (
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
            )}
            <p className="text-sm font-medium">{toast.message}</p>
          </div>
        </div>
      )}

      {/* HEADER ATAS */}
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200/90 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-600 to-slate-900 flex items-center justify-center text-white shadow-sm shrink-0">
              <Wallet className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight leading-tight truncate">
                Dompet Aksara
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block truncate">
                Catatan Keuangan Chairuman dan Putri
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
                title="Menu Profil & PIN"
                aria-expanded={isProfileMenuOpen}
              >
                <UsersIcon className="w-4 h-4" />
                <span>{activeProfile?.name || 'Profil'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                    isProfileMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isProfileMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setIsProfileMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-slate-200 shadow-xl py-1.5 z-40"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        if (activeProfile) openEditProfileModal(activeProfile);
                      }}
                      className="w-full px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                      <span>Ganti Nama</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        if (activeProfile) openEditProfileModal(activeProfile);
                      }}
                      className="w-full px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                    >
                      <LockIcon className="w-3.5 h-3.5 text-slate-500" />
                      <span>Ganti PIN</span>
                    </button>
                    <div className="my-1 border-t border-slate-100" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        handleLockApp();
                      }}
                      className="w-full px-3.5 py-2.5 text-left text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                    >
                      <UsersIcon className="w-3.5 h-3.5" />
                      <span>Kunci Layar / Ganti Profil</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            <nav
              aria-label="Navigasi utama"
              className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1 rounded-2xl border border-slate-200/80"
            >
              <button
                type="button"
                onClick={() => setActiveTab('accounts')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  activeTab === 'accounts'
                    ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/60'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Saldo
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('debts')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  activeTab === 'debts'
                    ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/60'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Hutang/Cicilan</span>
                {debts.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-slate-900 text-white">
                    {debts.length}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('expenses')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  activeTab === 'expenses'
                    ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/60'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Catatan Pengeluaran</span>
                {monthlyExpenses.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-rose-100 text-rose-700">
                    {monthlyExpenses.length}
                  </span>
                )}
              </button>
            </nav>

            <button
              type="button"
              onClick={() => setHideBalance((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
              title={hideBalance ? 'Tampilkan Saldo' : 'Sembunyikan Saldo'}
            >
              {hideBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              <span className="hidden sm:inline">{hideBalance ? 'Tampilkan' : 'Sembunyikan'}</span>
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Ekspor CSV</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {activeTab === 'accounts' && (
          <section className="space-y-6">
            {/* Banner Total Saldo Gabungan & Grafik Garis */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white rounded-3xl p-6 shadow-sm flex flex-col justify-between gap-5 ring-1 ring-slate-900/5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-400/15 text-emerald-200 border border-emerald-300/20">
                      Ringkasan Aset
                    </span>
                    <p className="text-3xl sm:text-[34px] font-extrabold tracking-tight mt-2">
                      {formatIDR(balanceSummary.totalAll, hideBalance)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={openAddTransactionModal}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-bold shadow-xs transition"
                    >
                      <ArrowLeftRight className="w-4 h-4" />
                      <span>Transfer</span>
                    </button>
                    <button
                      type="button"
                      onClick={openAddAccountModal}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Rekening</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-white/10 text-xs">
                  <div className="rounded-2xl bg-white/5 px-3 py-2.5">
                    <p className="text-[11px] text-slate-300">Bank</p>
                    <p className="font-bold mt-0.5 truncate">{formatIDR(balanceSummary.totalBank, hideBalance)}</p>
                  </div>
                  <div className="rounded-2xl bg-white/5 px-3 py-2.5">
                    <p className="text-[11px] text-slate-300">E-Wallet</p>
                    <p className="font-bold mt-0.5 truncate">{formatIDR(balanceSummary.totalEwallet, hideBalance)}</p>
                  </div>
                  <div className="rounded-2xl bg-white/5 px-3 py-2.5">
                    <p className="text-[11px] text-slate-300">Tunai</p>
                    <p className="font-bold mt-0.5 truncate">{formatIDR(balanceSummary.totalCash, hideBalance)}</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs flex flex-col justify-between gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100">
                      <BarChart3 className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-slate-900">
                        Grafik Total Saldo Keseluruhan
                      </h2>
                      <p className="text-xs text-slate-500">
                        Rekap saldo setiap bulan selama tahun {selectedYear} (Jan – Des)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-2xl border border-slate-200/80">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="p-1.5 rounded-xl hover:bg-white text-slate-700 transition"
                      aria-label="Bulan sebelumnya"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-bold text-slate-700 min-w-[112px] text-center">
                      {MONTH_NAMES_ID[selectedMonth]} {selectedYear}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="p-1.5 rounded-xl hover:bg-white text-slate-700 transition"
                      aria-label="Bulan berikutnya"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {yearlyBalanceLineChartData.points.some((p) => p.totalBalance > 0 || p.hasData) ? (
                  <div className="w-full overflow-x-auto rounded-2xl bg-slate-50/70 border border-slate-100 p-2">
                    <svg
                      viewBox="0 0 640 155"
                      className="w-full h-36"
                      role="img"
                      aria-label={`Grafik garis total saldo tahun ${selectedYear}`}
                    >
                      {(() => {
                        const pts = yearlyBalanceLineChartData.points;
                        const minV = yearlyBalanceLineChartData.minVal;
                        const maxV = yearlyBalanceLineChartData.maxVal;
                        const span = Math.max(1, maxV - minV);
                        const coords = pts.map((p, idx) => {
                          const x = 32 + (idx / Math.max(1, pts.length - 1)) * (640 - 64);
                          const ratio = (p.totalBalance - minV) / span;
                          const y = 112 - ratio * 82;
                          return { ...p, x, y };
                        });
                        const linePath = coords
                          .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`)
                          .join(' ');
                        const areaPath = `${linePath} L ${coords[coords.length - 1].x} 118 L ${coords[0].x} 118 Z`;

                        return (
                          <>
                            <line
                              x1="24"
                              y1="118"
                              x2="616"
                              y2="118"
                              stroke="#e2e8f0"
                              strokeDasharray="4 4"
                            />
                            <path d={areaPath} fill="rgba(16, 185, 129, 0.14)" />
                            <path
                              d={linePath}
                              fill="none"
                              stroke="#059669"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            {coords.map((c) => {
                              const isSelected = c.monthIdx === selectedMonth;
                              const isUp = c.delta >= 0;
                              return (
                                <g
                                  key={c.label}
                                  onClick={() => setSelectedMonth(c.monthIdx)}
                                  className="cursor-pointer"
                                >
                                  <circle
                                    cx={c.x}
                                    cy={c.y}
                                    r={isSelected ? '6' : '4.5'}
                                    fill={c.hasData ? (isUp ? '#10b981' : '#f43f5e') : '#059669'}
                                    stroke="#ffffff"
                                    strokeWidth="2"
                                  >
                                    <title>
                                      {`${MONTH_NAMES_ID[c.monthIdx]} ${selectedYear}: ${formatIDR(
                                        c.totalBalance,
                                        hideBalance
                                      )}${
                                        c.delta !== 0
                                          ? ` (${c.delta >= 0 ? '+' : ''}${formatIDR(c.delta, hideBalance)})`
                                          : ''
                                      }`}
                                    </title>
                                  </circle>
                                  <text
                                    x={c.x}
                                    y="142"
                                    textAnchor="middle"
                                    fontSize="11"
                                    fontWeight={isSelected ? '700' : '500'}
                                    fill={isSelected ? '#0f172a' : '#64748b'}
                                  >
                                    {c.label}
                                  </text>
                                </g>
                              );
                            })}
                          </>
                        );
                      })()}
                    </svg>
                  </div>
                ) : (
                  <div className="h-36 rounded-2xl bg-slate-50 border border-dashed border-slate-200 flex items-center justify-center text-xs text-slate-500">
                    Belum ada data update saldo untuk digambarkan pada grafik garis.
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <Calendar className="w-3.5 h-3.5" />
                    12 bulan ({selectedYear}) • klik titik bulan untuk memilih
                  </span>
                  <span>
                    Akumulasi selisih update:{' '}
                    <strong className={balanceUpdateSummary.netDelta >= 0 ? 'text-emerald-600' : 'text-rose-600'}>
                      {balanceUpdateSummary.netDelta >= 0 ? '+' : ''}
                      {formatIDR(balanceUpdateSummary.netDelta, hideBalance)}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Daftar Rekening & Dompet */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Rekening & Dompet</h2>
                  <p className="text-xs text-slate-500">
                    Klik Update Saldo untuk menyesuaikan saldo langsung atau buka Riwayat Update.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={openAddAccountModal}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Rekening</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleClearEmptyData}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Mulai dari Nol</span>
                  </button>
                </div>
              </div>

              {accountsWithBalance.length === 0 ? (
                <div className="p-10 rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-center space-y-3">
                  <p className="text-sm font-semibold text-slate-700">Belum ada rekening atau dompet.</p>
                  <button
                    type="button"
                    onClick={openAddAccountModal}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Rekening Pertama</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {accountsWithBalance.map((acc) => {
                    const colorMeta = getColorMeta(acc.color);
                    const typeMeta = getTypeMeta(acc.type);
                    const logoUrl = getAccountLogoUrl(acc);
                    const updates = balanceUpdatesByAccount[acc.id] || [];
                    const latestUpdate = updates[0];
                    const isExpanded = Boolean(expandedAccountIds[acc.id]);

                    return (
                      <div
                        key={acc.id}
                        className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-2xs hover:shadow-sm transition"
                      >
                        <div className={`p-4 sm:p-5 bg-gradient-to-r ${colorMeta.gradient} text-white`}>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-11 h-11 rounded-2xl bg-white/95 flex items-center justify-center overflow-hidden shrink-0 shadow-xs">
                                {logoUrl ? (
                                  <img
                                    src={logoUrl}
                                    alt={acc.name}
                                    className="w-full h-full object-contain p-1"
                                  />
                                ) : (
                                  <Wallet className="w-5 h-5 text-slate-700" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <h3 className="text-sm font-bold leading-tight truncate">{acc.name}</h3>
                                <p className="text-[11px] text-white/85 truncate mt-0.5">
                                  {typeMeta.label}
                                  {acc.accountNumber ? ` • ${acc.accountNumber}` : ''}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => openEditAccountModal(acc)}
                                className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition"
                                title="Edit Rekening"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteAccount(acc)}
                                className="p-1.5 rounded-lg bg-white/15 hover:bg-rose-500/80 transition"
                                title="Hapus Rekening"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="mt-5 flex items-end justify-between gap-2">
                            <div>
                              <p className="text-[11px] text-white/80">Saldo Saat Ini</p>
                              <p className="text-2xl font-extrabold tracking-tight">
                                {formatIDR(acc.currentBalance, hideBalance)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => openUpdateBalanceModal(acc)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-slate-900 text-xs font-bold shadow-xs hover:bg-slate-100 transition shrink-0"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              <span>Update Saldo</span>
                            </button>
                          </div>
                        </div>

                        <div className="px-4 py-3 bg-slate-50/90 flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-600 truncate">
                            {latestUpdate
                              ? `Update terakhir (${formatDateID(latestUpdate.date)}): ${formatIDR(
                                  Math.abs(Number(latestUpdate.delta) || 0),
                                  hideBalance
                                )}`
                              : 'Belum ada riwayat update'}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleAccountExpand(acc.id)}
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg font-bold transition shrink-0 ${
                              isExpanded
                                ? 'bg-slate-900 text-white'
                                : 'text-slate-700 hover:bg-slate-200/70'
                            }`}
                          >
                            <span>Riwayat Update</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {isExpanded && (
                          <div className="px-4 py-3 bg-white border-t border-slate-100 space-y-2 max-h-48 overflow-y-auto">
                            {updates.length === 0 ? (
                              <p className="text-xs text-slate-400">Belum ada riwayat update.</p>
                            ) : (
                              updates.map((upd) => {
                                const rawDelta = Number(upd.delta) || 0;
                                const isIncrease = rawDelta >= 0;
                                const sign = rawDelta === 0 ? '' : isIncrease ? '+' : '-';
                                return (
                                  <div
                                    key={upd.id}
                                    className="flex items-center justify-between gap-2 text-xs py-1.5 border-b border-slate-50 last:border-b-0"
                                  >
                                    <span className="text-slate-600">{formatDateID(upd.date)}</span>
                                    <div className="flex items-center gap-1.5">
                                      <span
                                        className={`font-bold ${
                                          rawDelta === 0
                                            ? 'text-slate-700'
                                            : isIncrease
                                            ? 'text-emerald-600'
                                            : 'text-rose-600'
                                        }`}
                                      >
                                        {sign}
                                        {formatIDR(Math.abs(rawDelta), hideBalance)}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => openEditBalanceUpdateModal(acc, upd)}
                                        className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                                        title="Edit Riwayat Update"
                                      >
                                        <Edit3 className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteBalanceUpdate(acc, upd)}
                                        className="p-1 rounded-lg text-rose-500 hover:bg-rose-50 hover:text-rose-700"
                                        title="Hapus Riwayat Update"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                );
                              })
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}

        {activeTab === 'debts' && (
          <section className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs">
                <p className="text-xs font-medium text-slate-500">Total Kewajiban</p>
                <p className="text-xl font-extrabold text-slate-900 mt-1">
                  {formatIDR(debtSummary.totalDebt, hideBalance)}
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  {debtSummary.paidOffCount}/{debtSummary.count} cicilan lunas
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs">
                <p className="text-xs font-medium text-slate-500">Sudah Terbayar</p>
                <p className="text-xl font-extrabold text-emerald-600 mt-1">
                  {formatIDR(debtSummary.totalPaid, hideBalance)}
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs">
                <p className="text-xs font-medium text-slate-500">Sisa Cicilan</p>
                <p className="text-xl font-extrabold text-rose-600 mt-1">
                  {formatIDR(debtSummary.remaining, hideBalance)}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs space-y-4">
              {/* Grafik Garis Total Hutang/Cicilan per Bulan dalam Setahun */}
              <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                      <BarChart3 className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-900">
                        Grafik Total Hutang/Cicilan Tahun {selectedYear}
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Akumulasi nilai cicilan berdasarkan bulan jatuh tempo (Januari – Desember {selectedYear})
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-full">
                    {formatIDR(yearlyDebtLineChartData.yearlyTotal, hideBalance)}
                  </span>
                </div>

                <div className="w-full overflow-x-auto rounded-xl bg-white border border-slate-200/70 p-2">
                  <svg
                    viewBox="0 0 640 155"
                    className="w-full h-36"
                    role="img"
                    aria-label={`Grafik garis total hutang dan cicilan tahun ${selectedYear}`}
                  >
                    {(() => {
                      const pts = yearlyDebtLineChartData.points;
                      const minV = yearlyDebtLineChartData.minVal;
                      const maxV = yearlyDebtLineChartData.maxVal;
                      const span = Math.max(1, maxV - minV);
                      const coords = pts.map((p, idx) => {
                        const x = 32 + (idx / Math.max(1, pts.length - 1)) * (640 - 64);
                        const ratio = (p.totalAmount - minV) / span;
                        const y = 112 - ratio * 82;
                        return { ...p, x, y };
                      });
                      const linePath = coords
                        .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`)
                        .join(' ');
                      const areaPath = `${linePath} L ${coords[coords.length - 1].x} 118 L ${coords[0].x} 118 Z`;

                      return (
                        <>
                          <line
                            x1="24"
                            y1="118"
                            x2="616"
                            y2="118"
                            stroke="#e2e8f0"
                            strokeDasharray="4 4"
                          />
                          <path d={areaPath} fill="rgba(245, 158, 11, 0.14)" />
                          <path
                            d={linePath}
                            fill="none"
                            stroke="#d97706"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {coords.map((c) => {
                            const isSelected = c.monthIdx === selectedMonth;
                            return (
                              <g
                                key={c.label}
                                onClick={() => setSelectedMonth(c.monthIdx)}
                                className="cursor-pointer"
                              >
                                <circle
                                  cx={c.x}
                                  cy={c.y}
                                  r={isSelected ? '6' : '4.5'}
                                  fill={isSelected ? '#92400e' : '#d97706'}
                                  stroke="#ffffff"
                                  strokeWidth="2"
                                >
                                  <title>
                                    {`${MONTH_NAMES_ID[c.monthIdx]} ${selectedYear}: ${formatIDR(
                                      c.totalAmount,
                                      hideBalance
                                    )} (${c.count} item)`}
                                  </title>
                                </circle>
                                <text
                                  x={c.x}
                                  y="142"
                                  textAnchor="middle"
                                  fontSize="11"
                                  fontWeight={isSelected ? '700' : '500'}
                                  fill={isSelected ? '#0f172a' : '#64748b'}
                                >
                                  {c.label}
                                </text>
                              </g>
                            );
                          })}
                        </>
                      );
                    })()}
                  </svg>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Hutang/Cicilan</h2>
                    <p className="text-xs text-slate-500">
                      Ceklis cicilan per bulan untuk memperbarui progres secara otomatis.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/80 text-xs">
                    {[
                      { id: 'all', label: 'Semua' },
                      { id: 'active', label: 'Aktif' },
                      { id: 'paid', label: 'Lunas' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setDebtFilter(f.id)}
                        className={`px-2.5 py-1 rounded-lg font-bold transition ${
                          debtFilter === f.id
                            ? 'bg-white text-slate-900 shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={openAddDebtModal}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Hutang/Cicilan</span>
                  </button>
                </div>
              </div>

              {filteredDebts.length === 0 ? (
                <div className="p-10 rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-center space-y-2">
                  <p className="text-sm font-semibold text-slate-700">
                    {debts.length === 0
                      ? 'Belum ada catatan hutang atau cicilan.'
                      : 'Tidak ada hutang/cicilan pada filter ini.'}
                  </p>
                  <p className="text-xs text-slate-500">
                    {debts.length === 0
                      ? 'Klik tombol di atas untuk mulai mencatat tenor & ceklis bulanan.'
                      : 'Coba ganti filter status untuk melihat item lainnya.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredDebts.map((debt) => {
                    const tenor = Math.max(1, Number(debt.tenorMonths) || 12);
                    const paidMonths = Array.isArray(debt.paidMonths) ? debt.paidMonths : [];
                    const monthlyAmt =
                      Number(debt.monthlyInstallment) > 0
                        ? Number(debt.monthlyInstallment)
                        : Math.round((Number(debt.totalAmount) || 0) / tenor);
                    const totalAmt = monthlyAmt * tenor;
                    const paidAmt = Math.min(totalAmt, Math.max(0, Number(debt.paidAmount) || 0));
                    const remainingAmt = Math.max(0, totalAmt - paidAmt);
                    const isPaidOff = totalAmt > 0 && paidAmt >= totalAmt;
                    const isOverdue = !isPaidOff && debt.dueDate && debt.dueDate < getTodayString();
                    const progress = totalAmt > 0 ? Math.min(100, Math.round((paidAmt / totalAmt) * 100)) : 0;

                    return (
                      <div
                        key={debt.id}
                        className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
                          isPaidOff
                            ? 'border-emerald-200/90 bg-emerald-50/30'
                            : isOverdue
                            ? 'border-rose-200/90 bg-rose-50/30'
                            : 'border-slate-200/90 bg-slate-50/40'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="text-sm font-bold text-slate-900">{debt.title}</h3>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  isPaidOff
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : isOverdue
                                    ? 'bg-rose-100 text-rose-700'
                                    : 'bg-slate-200/80 text-slate-700'
                                }`}
                              >
                                {isPaidOff ? 'Lunas' : isOverdue ? 'Jatuh Tempo Lewat' : 'Aktif'}
                              </span>
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                                {paidMonths.length}/{tenor} bulan
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {debt.lender ? `${debt.lender} • ` : ''}
                              Transaksi: {formatDateID(debt.transactionDate)} • Jatuh Tempo: {formatDateID(debt.dueDate)}
                              {debt.note ? ` • ${debt.note}` : ''}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 flex-wrap">
                            {!isPaidOff && (
                              <button
                                type="button"
                                onClick={() => handleMarkAllDebtMonthsPaid(debt)}
                                className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition"
                              >
                                Ceklis Semua
                              </button>
                            )}
                            {paidMonths.length > 0 && (
                              <button
                                type="button"
                                onClick={() => handleResetDebtMonths(debt)}
                                className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 transition"
                              >
                                Reset Ceklis
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => openEditDebtModal(debt)}
                              className="p-1.5 rounded-lg text-slate-600 hover:bg-white border border-transparent hover:border-slate-200"
                              title="Edit"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteDebt(debt)}
                              className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                              title="Hapus"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold text-slate-600">
                            <span>
                              Progres: {progress}% • Sisa: {formatIDR(remainingAmt, hideBalance)}
                            </span>
                            <span>{formatIDR(paidAmt, hideBalance)} / {formatIDR(totalAmt, hideBalance)}</span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-slate-200/80 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                isPaidOff ? 'bg-emerald-600' : 'bg-emerald-500'
                              }`}
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-1">
                          {Array.from({ length: tenor }, (_, idx) => {
                            const monthNum = idx + 1;
                            const isPaid = paidMonths.includes(monthNum);
                            const remainder =
                              monthNum === tenor
                                ? Math.max(0, totalAmt - monthlyAmt * (tenor - 1))
                                : monthlyAmt;
                            return (
                              <label
                                key={monthNum}
                                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs cursor-pointer transition ${
                                  isPaid
                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                <span className="flex items-center gap-2 font-semibold">
                                  <input
                                    type="checkbox"
                                    checked={isPaid}
                                    onChange={() => handleToggleDebtMonth(debt, monthNum)}
                                    className="rounded border-slate-300 text-emerald-600"
                                  />
                                  Bln {monthNum}
                                </span>
                                <span className="font-bold">
                                  {formatIDR(remainder, hideBalance)}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}

        {activeTab === 'expenses' && (
          <section className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs">
                <p className="text-xs font-medium text-slate-500">
                  Total {MONTH_NAMES_ID[selectedMonth]} {selectedYear}
                </p>
                <p className="text-xl font-extrabold text-rose-600 mt-1">
                  {formatIDR(monthlyExpenseTotal, hideBalance)}
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  {monthlyExpenses.length} catatan pengeluaran
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs">
                <p className="text-xs font-medium text-slate-500">Rata-rata per Catatan</p>
                <p className="text-xl font-extrabold text-slate-900 mt-1">
                  {formatIDR(
                    monthlyExpenses.length > 0
                      ? Math.round(monthlyExpenseTotal / monthlyExpenses.length)
                      : 0,
                    hideBalance
                  )}
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs">
                <p className="text-xs font-medium text-slate-500">Kategori Terbesar</p>
                <p className="text-base font-extrabold text-slate-900 mt-1 truncate">
                  {expenseCategoryBreakdown[0]?.category || '-'}
                </p>
                <p className="text-[11px] text-rose-600 font-semibold mt-0.5">
                  {expenseCategoryBreakdown[0]
                    ? formatIDR(expenseCategoryBreakdown[0].total, hideBalance)
                    : 'Belum ada data'}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs space-y-5">
              {/* Grafik Garis Total Pengeluaran Semua Bulan dalam Setahun */}
              <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
                      <BarChart3 className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-900">
                        Grafik Total Pengeluaran Tahun {selectedYear}
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Akumulasi pengeluaran per bulan (Januari – Desember {selectedYear})
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-rose-600 bg-rose-50 border border-rose-200/80 px-2.5 py-1 rounded-full">
                    {formatIDR(yearlyExpenseLineChartData.yearlyTotal, hideBalance)}
                  </span>
                </div>

                <div className="w-full overflow-x-auto rounded-xl bg-white border border-slate-200/70 p-2">
                  <svg
                    viewBox="0 0 640 155"
                    className="w-full h-36"
                    role="img"
                    aria-label={`Grafik garis total pengeluaran tahun ${selectedYear}`}
                  >
                    {(() => {
                      const pts = yearlyExpenseLineChartData.points;
                      const minV = yearlyExpenseLineChartData.minVal;
                      const maxV = yearlyExpenseLineChartData.maxVal;
                      const span = Math.max(1, maxV - minV);
                      const coords = pts.map((p, idx) => {
                        const x = 32 + (idx / Math.max(1, pts.length - 1)) * (640 - 64);
                        const ratio = (p.totalAmount - minV) / span;
                        const y = 112 - ratio * 82;
                        return { ...p, x, y };
                      });
                      const linePath = coords
                        .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`)
                        .join(' ');
                      const areaPath = `${linePath} L ${coords[coords.length - 1].x} 118 L ${coords[0].x} 118 Z`;

                      return (
                        <>
                          <line
                            x1="24"
                            y1="118"
                            x2="616"
                            y2="118"
                            stroke="#e2e8f0"
                            strokeDasharray="4 4"
                          />
                          <path d={areaPath} fill="rgba(244, 63, 94, 0.12)" />
                          <path
                            d={linePath}
                            fill="none"
                            stroke="#e11d48"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {coords.map((c) => {
                            const isSelected = c.monthIdx === selectedMonth;
                            return (
                              <g
                                key={c.label}
                                onClick={() => setSelectedMonth(c.monthIdx)}
                                className="cursor-pointer"
                              >
                                <circle
                                  cx={c.x}
                                  cy={c.y}
                                  r={isSelected ? '6' : '4.5'}
                                  fill={isSelected ? '#9f1239' : '#e11d48'}
                                  stroke="#ffffff"
                                  strokeWidth="2"
                                >
                                  <title>
                                    {`${MONTH_NAMES_ID[c.monthIdx]} ${selectedYear}: ${formatIDR(
                                      c.totalAmount,
                                      hideBalance
                                    )} (${c.count} transaksi)`}
                                  </title>
                                </circle>
                                <text
                                  x={c.x}
                                  y="142"
                                  textAnchor="middle"
                                  fontSize="11"
                                  fontWeight={isSelected ? '700' : '500'}
                                  fill={isSelected ? '#0f172a' : '#64748b'}
                                >
                                  {c.label}
                                </text>
                              </g>
                            );
                          })}
                        </>
                      );
                    })()}
                  </svg>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Catatan Pengeluaran</h2>
                  <p className="text-xs text-slate-500">
                    Ditampilkan: <strong className="text-slate-800">{filteredMonthlyExpenses.length}</strong> item •{' '}
                    <strong className="text-rose-600">{formatIDR(filteredExpenseTotal, hideBalance)}</strong>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200/80">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="p-1.5 rounded-lg hover:bg-white text-slate-700"
                      aria-label="Bulan sebelumnya"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-bold text-slate-700 px-2">
                      {SHORT_MONTH_NAMES_ID[selectedMonth]} {selectedYear}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="p-1.5 rounded-lg hover:bg-white text-slate-700"
                      aria-label="Bulan berikutnya"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={openAddExpenseModal}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Catat Pengeluaran</span>
                  </button>
                </div>
              </div>

              {/* Filter Kategori & Pencarian */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-5">
                  <input
                    type="text"
                    value={expenseSearchQuery}
                    onChange={(e) => setExpenseSearchQuery(e.target.value)}
                    placeholder="Cari catatan, kategori, atau rekening..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>
                <div className="sm:col-span-5">
                  <select
                    value={expenseCategoryFilter}
                    onChange={(e) => setExpenseCategoryFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    <option value="all">Semua Kategori</option>
                    {EXPENSE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2 flex justify-end">
                  {(expenseCategoryFilter !== 'all' || expenseSearchQuery.trim()) && (
                    <button
                      type="button"
                      onClick={() => {
                        setExpenseCategoryFilter('all');
                        setExpenseSearchQuery('');
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* Breakdown Kategori Bulanan */}
              {expenseCategoryBreakdown.length > 0 && (
                <div className="rounded-2xl bg-slate-50/80 border border-slate-200/70 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700">Ringkasan per Kategori</span>
                    <span className="text-slate-500">Klik untuk memfilter</span>
                  </div>
                  <div className="space-y-2">
                    {expenseCategoryBreakdown.slice(0, 5).map((item) => {
                      const pct =
                        monthlyExpenseTotal > 0
                          ? Math.min(100, Math.round((item.total / monthlyExpenseTotal) * 100))
                          : 0;
                      const active = expenseCategoryFilter === item.category;
                      return (
                        <button
                          key={item.category}
                          type="button"
                          onClick={() =>
                            setExpenseCategoryFilter((prev) =>
                              prev === item.category ? 'all' : item.category
                            )
                          }
                          className={`w-full text-left rounded-xl p-2 transition border ${
                            active
                              ? 'bg-rose-50/80 border-rose-200'
                              : 'bg-white border-slate-200/70 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-slate-800 truncate">
                              {item.category}{' '}
                              <span className="text-[11px] text-slate-400">({item.count}x)</span>
                            </span>
                            <span className="font-bold text-rose-600 shrink-0">
                              {formatIDR(item.total, hideBalance)} ({pct}%)
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden mt-1.5">
                            <div
                              className="h-full rounded-full bg-rose-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {filteredMonthlyExpenses.length === 0 ? (
                <div className="p-10 rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-center space-y-2">
                  <p className="text-sm font-semibold text-slate-700">
                    {monthlyExpenses.length === 0
                      ? 'Belum ada catatan pengeluaran pada bulan ini.'
                      : 'Tidak ada catatan pengeluaran yang cocok dengan filter.'}
                  </p>
                  <p className="text-xs text-slate-500">
                    {monthlyExpenses.length === 0
                      ? 'Catat pengeluaran harian agar rekap bulanan lebih rapi.'
                      : 'Ubah kata kunci pencarian atau reset filter kategori.'}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {filteredMonthlyExpenses.map((exp) => {
                    const acc = getAccountById(exp.accountId);
                    return (
                      <div key={exp.id} className="py-3.5 flex items-center justify-between gap-3 text-xs hover:bg-slate-50/70 px-2 rounded-xl transition">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-bold text-slate-900 truncate">{exp.category}</p>
                            {acc && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600">
                                {acc.name}
                              </span>
                            )}
                          </div>
                          <p className="text-slate-500 truncate mt-0.5">
                            {formatDateID(exp.date)}
                            {exp.note ? ` • ${exp.note}` : ''}
                          </p>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className="font-extrabold text-rose-600">
                            {formatIDR(exp.amount, hideBalance)}
                          </span>
                          <button
                            type="button"
                            onClick={() => openEditExpenseModal(exp)}
                            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                            title="Edit"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteExpense(exp)}
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                            title="Hapus"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {/* BOTTOM NAV UNTUK MOBILE */}
      <nav
        aria-label="Navigasi mobile"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 grid grid-cols-3 gap-1.5"
      >
        <button
          type="button"
          onClick={() => setActiveTab('accounts')}
          className={`py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'accounts'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Saldo
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('debts')}
          className={`py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'debts'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Hutang/Cicilan
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('expenses')}
          className={`py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'expenses'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Pengeluaran
        </button>
      </nav>

      {/* ==================================================== */}
      {/* LAYAR KUNCI PIN & PILIH PROFIL                       */}
      {/* ==================================================== */}
      {isLocked && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-6 my-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${
                    pendingProfile?.avatarColor || 'from-emerald-500 to-teal-700'
                  } text-white flex items-center justify-center font-extrabold text-lg shadow-sm`}
                >
                  {(pendingProfile?.name || 'P').slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    {pendingProfile?.name || 'Profil'}
                  </h2>
                  <p className="text-xs text-slate-500">Masukkan PIN untuk membuka DompetKu</p>
                </div>
              </div>
              <button
                type="button"
                onClick={openAddProfileModal}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
              >
                <UserPlusIcon className="w-4 h-4" />
                <span>Profil Baru</span>
              </button>
            </div>

            {/* Daftar Profil */}
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Pilih Profil
              </p>
              <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto pr-1">
                {profiles.map((prof) => {
                  const selected = prof.id === pendingProfile?.id;
                  return (
                    <div
                      key={prof.id}
                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-2xl border transition ${
                        selected
                          ? 'bg-emerald-50/80 border-emerald-300'
                          : 'bg-slate-50 border-slate-200/80 hover:bg-slate-100/80'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setPendingProfileId(prof.id);
                          setPinInput('');
                          setPinError('');
                        }}
                        className="flex items-center gap-2.5 text-left flex-1 min-w-0"
                      >
                        <span
                          className={`w-8 h-8 rounded-xl bg-gradient-to-br ${
                            prof.avatarColor || 'from-emerald-500 to-teal-700'
                          } text-white flex items-center justify-center text-xs font-extrabold shrink-0`}
                        >
                          {(prof.name || 'P').slice(0, 1).toUpperCase()}
                        </span>
                        <span className="text-xs font-bold text-slate-900 truncate">
                          {prof.name}
                        </span>
                      </button>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditProfileModal(prof)}
                          className="p-1.5 rounded-lg text-slate-500 hover:bg-white"
                          title="Edit Profil / PIN"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        {profiles.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleDeleteProfile(prof)}
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                            title="Hapus Profil"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleUnlockWithPin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  PIN Profil (4–6 Digit)
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  autoFocus
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value.replace(/\D/g, ''));
                    setPinError('');
                  }}
                  placeholder="••••"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-center text-2xl tracking-[0.5em] font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                {pinError && (
                  <p className="text-xs font-semibold text-rose-600 mt-1.5 text-center">
                    {pinError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-sm transition"
              >
                Masuk ke Profil
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL TAMBAH / EDIT PROFIL & PIN                     */}
      {/* ==================================================== */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {editingProfileId ? 'Edit Profil & PIN' : 'Buat Profil Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setIsProfileModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Nama Profil
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Contoh: Pribadi, Keluarga, Usaha"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    PIN (4–6 Digit)
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={profileForm.pin}
                    onChange={(e) =>
                      setProfileForm((prev) => ({
                        ...prev,
                        pin: e.target.value.replace(/\D/g, ''),
                      }))
                    }
                    placeholder="1234"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Konfirmasi PIN
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={profileForm.confirmPin}
                    onChange={(e) =>
                      setProfileForm((prev) => ({
                        ...prev,
                        confirmPin: e.target.value.replace(/\D/g, ''),
                      }))
                    }
                    placeholder="1234"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Warna Avatar Profil
                </label>
                <div className="flex items-center gap-2.5">
                  {PROFILE_AVATAR_COLORS.map((grad) => (
                    <button
                      key={grad}
                      type="button"
                      onClick={() => setProfileForm((prev) => ({ ...prev, avatarColor: grad }))}
                      className={`w-8 h-8 rounded-full bg-gradient-to-br ${grad} transition-transform ${
                        profileForm.avatarColor === grad
                          ? 'ring-2 ring-offset-2 ring-slate-900 scale-110'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {!editingProfileId && (
                <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profileForm.copyCurrentData}
                    onChange={(e) =>
                      setProfileForm((prev) => ({ ...prev, copyCurrentData: e.target.checked }))
                    }
                    className="rounded border-slate-300 text-emerald-600"
                  />
                  <span>Salin data rekening & catatan dari profil aktif saat ini</span>
                </label>
              )}

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsProfileModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
                >
                  {editingProfileId ? 'Simpan Profil' : 'Buat Profil'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL TAMBAH / EDIT HUTANG & CICILAN                 */}
      {/* ==================================================== */}
      {isDebtModalOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {editingDebtId ? 'Edit Hutang/Cicilan' : 'Tambah Hutang/Cicilan'}
              </h3>
              <button
                type="button"
                onClick={() => setIsDebtModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDebt} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Judul Hutang / Cicilan
                </label>
                <input
                  type="text"
                  required
                  value={debtForm.title}
                  onChange={(e) => setDebtForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Contoh: Cicilan HP, KPR, Pinjaman"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Lembaga / Pemberi Pinjaman
                  </label>
                  <input
                    type="text"
                    value={debtForm.lender}
                    onChange={(e) => setDebtForm((prev) => ({ ...prev, lender: e.target.value }))}
                    placeholder="Contoh: Bank BCA, Kredivo"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Tenor (Jumlah Bulan)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    required
                    value={debtForm.tenorMonths}
                    onChange={(e) => setDebtForm((prev) => ({ ...prev, tenorMonths: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Nilai Cicilan Perbulan (IDR)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={debtForm.monthlyInstallmentFormatted}
                    onChange={(e) =>
                      setDebtForm((prev) => ({
                        ...prev,
                        monthlyInstallmentFormatted: formatThousandInput(e.target.value),
                      }))
                    }
                    placeholder="0"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Sudah Dibayar (IDR)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={debtForm.paidAmountFormatted}
                    onChange={(e) =>
                      setDebtForm((prev) => ({
                        ...prev,
                        paidAmountFormatted: formatThousandInput(e.target.value),
                      }))
                    }
                    placeholder="0"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Tanggal Transaksi
                  </label>
                  <input
                    type="date"
                    value={debtForm.transactionDate}
                    onChange={(e) =>
                      setDebtForm((prev) => ({ ...prev, transactionDate: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Tanggal Jatuh Tempo
                  </label>
                  <input
                    type="date"
                    value={debtForm.dueDate}
                    onChange={(e) => setDebtForm((prev) => ({ ...prev, dueDate: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Catatan (Opsional)
                </label>
                <input
                  type="text"
                  value={debtForm.note}
                  onChange={(e) => setDebtForm((prev) => ({ ...prev, note: e.target.value }))}
                  placeholder="Catatan tambahan"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsDebtModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition"
                >
                  {editingDebtId ? 'Simpan Perubahan' : 'Simpan Hutang/Cicilan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL TAMBAH / EDIT CATATAN PENGELUARAN              */}
      {/* ==================================================== */}
      {isExpenseModalOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {editingExpenseId ? 'Edit Catatan Pengeluaran' : 'Catat Pengeluaran'}
              </h3>
              <button
                type="button"
                onClick={() => setIsExpenseModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveExpense} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Kategori
                  </label>
                  <select
                    value={expenseForm.category}
                    onChange={(e) =>
                      setExpenseForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    {EXPENSE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    required
                    value={expenseForm.date}
                    onChange={(e) =>
                      setExpenseForm((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Nominal Pengeluaran (IDR)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  value={expenseForm.amountFormatted}
                  onChange={(e) =>
                    setExpenseForm((prev) => ({
                      ...prev,
                      amountFormatted: formatThousandInput(e.target.value),
                    }))
                  }
                  placeholder="0"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Rekening / Dompet (Opsional)
                </label>
                <select
                  value={expenseForm.accountId}
                  onChange={(e) =>
                    setExpenseForm((prev) => ({ ...prev, accountId: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                >
                  <option value="">Tidak dikaitkan ke rekening</option>
                  {accounts.map((acc) => (
                    <option key={acc.id} value={acc.id}>
                      {acc.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Catatan (Opsional)
                </label>
                <input
                  type="text"
                  value={expenseForm.note}
                  onChange={(e) =>
                    setExpenseForm((prev) => ({ ...prev, note: e.target.value }))
                  }
                  placeholder="Contoh: Makan siang, bensin, tagihan"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsExpenseModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm transition"
                >
                  {editingExpenseId ? 'Simpan Perubahan' : 'Simpan Pengeluaran'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL TRANSFER ANTAR REKENING (TAB SALDO)            */}
      {/* ==================================================== */}
      {isTxModalOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {editingTxId ? 'Edit Transfer Antar Rekening' : 'Transfer Antar Rekening'}
                </h3>
                <p className="text-xs text-slate-500">
                  Pindahkan saldo antar rekening/dompet tanpa membuat saldo minus.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsTxModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => handleSaveTransaction(e, false)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Rekening Asal
                  </label>
                  <select
                    value={txForm.accountId}
                    onChange={(e) =>
                      setTxForm((prev) => ({ ...prev, accountId: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {accountsWithBalance.map((acc) => (
                      <option key={acc.id} value={acc.id}>
                        {acc.name} ({formatIDR(effectiveBalancesForForm[acc.id] ?? acc.currentBalance, hideBalance)})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Rekening Tujuan
                  </label>
                  <select
                    value={txForm.toAccountId}
                    onChange={(e) =>
                      setTxForm((prev) => ({ ...prev, toAccountId: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {accountsWithBalance.map((acc) => (
                      <option key={acc.id} value={acc.id}>
                        {acc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Nominal Transfer (IDR)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={txForm.amountFormatted}
                    onChange={(e) =>
                      setTxForm((prev) => ({
                        ...prev,
                        amountFormatted: formatThousandInput(e.target.value),
                      }))
                    }
                    placeholder="0"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    required
                    value={txForm.date}
                    onChange={(e) => setTxForm((prev) => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Catatan (Opsional)
                </label>
                <input
                  type="text"
                  value={txForm.note}
                  onChange={(e) => setTxForm((prev) => ({ ...prev, note: e.target.value }))}
                  placeholder="Contoh: Top up GoPay, tarik tunai"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsTxModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition"
                >
                  {editingTxId ? 'Simpan Transfer' : 'Kirim Transfer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL UPDATE NILAI / SALDO LANGSUNG REKENING & DOMPET */}
      {/* ==================================================== */}
      {isUpdateBalanceModalOpen && updatingAccount && (
        <div className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {editingUpdateEntry ? 'Edit Riwayat Update' : 'Update Saldo Langsung'}
                </h3>
                <p className="text-xs text-slate-500">{updatingAccount.name}</p>
              </div>
              <button
                onClick={() => {
                  setIsUpdateBalanceModalOpen(false);
                  setEditingUpdateEntry(null);
                }}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBalanceUpdate} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600">Saldo Saat Ini</span>
                <span className="text-sm font-extrabold text-slate-900">
                  {formatIDR(Math.max(0, updatingAccount.currentBalance), hideBalance)}
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Nilai Saldo Baru (Rupiah, minimal Rp 0)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                    Rp
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={updateBalanceForm.newBalanceFormatted}
                    onChange={(e) =>
                      setUpdateBalanceForm((prev) => ({
                        ...prev,
                        newBalanceFormatted: formatThousandInput(e.target.value),
                      }))
                    }
                    className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 text-lg font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Pratinjau Selisih Langsung */}
              {(() => {
                const prevBal = Math.max(0, Number(updatingAccount.currentBalance) || 0);
                const nextBal = Math.max(0, parseThousandInput(updateBalanceForm.newBalanceFormatted));
                const delta = nextBal - prevBal;
                const isPos = delta >= 0;

                return (
                  <div
                    className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                      delta === 0
                        ? 'bg-slate-50 border-slate-200 text-slate-600'
                        : isPos
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-rose-50 border-rose-200 text-rose-800'
                    }`}
                  >
                    <span className="text-xs font-semibold">
                      {delta === 0
                        ? 'Tidak ada selisih'
                        : isPos
                        ? 'Pratinjau Kelebihan (+Rp)'
                        : 'Pratinjau Pengurangan (-Rp)'}
                    </span>
                    <span className="text-sm font-extrabold">
                      {delta > 0 ? '+' : ''}
                      {formatIDR(delta)}
                    </span>
                  </div>
                );
              })()}

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Catatan Update (Opsional)
                </label>
                <input
                  type="text"
                  value={updateBalanceForm.note}
                  onChange={(e) =>
                    setUpdateBalanceForm((prev) => ({ ...prev, note: e.target.value }))
                  }
                  placeholder="Contoh: Opname kas akhir bulan, bunga bank..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={updateBalanceForm.recordAsAdjustment}
                  onChange={(e) =>
                    setUpdateBalanceForm((prev) => ({
                      ...prev,
                      recordAsAdjustment: e.target.checked,
                    }))
                  }
                  className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>
                  Catat selisih sebagai <strong>Penyesuaian Saldo</strong> (reconciliation) agar
                  saldo akun tepat sama dengan nilai baru.
                </span>
              </label>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsUpdateBalanceModalOpen(false);
                    setEditingUpdateEntry(null);
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition"
                >
                  {editingUpdateEntry ? 'Simpan Perubahan' : 'Simpan Saldo Baru'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL TAMBAH / EDIT REKENING & DOMPET */}
      {/* ==================================================== */}
      {isAccModalOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {editingAccId ? 'Edit Rekening / Dompet' : 'Tambah Rekening / Dompet'}
              </h3>
              <button
                onClick={() => setIsAccModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAccount} className="space-y-4">
              {/* Jenis Akun */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Jenis Penyimpanan
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {ACCOUNT_TYPES.map((t) => {
                    const Icon = t.icon;
                    const selected = accForm.type === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setAccForm((prev) => ({ ...prev, type: t.id }))}
                        className={`flex flex-col items-center gap-1 p-2.5 rounded-2xl border text-xs font-semibold transition ${
                          selected
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{t.label.replace('Rekening ', '').replace('Dompet ', '')}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Nama Rekening / Dompet */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Nama Rekening / Dompet
                </label>
                <input
                  type="text"
                  required
                  value={accForm.name}
                  onChange={(e) => setAccForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Contoh: Bank BCA, Mandiri, GoPay, Dompet Tunai"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Info Nomor / Keterangan Singkat */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Keterangan / 4 Digit Terakhir (Opsional)
                </label>
                <input
                  type="text"
                  value={accForm.accountNumber}
                  onChange={(e) =>
                    setAccForm((prev) => ({ ...prev, accountNumber: e.target.value }))
                  }
                  placeholder="Contoh: **** 8821 atau Tabungan Utama"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Fitur Tambah Logo Kustom (URL / Upload File) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-slate-600">
                    Logo Rekening / Dompet (Opsional)
                  </label>
                  {accForm.customLogo && (
                    <button
                      type="button"
                      onClick={() => setAccForm((prev) => ({ ...prev, customLogo: '' }))}
                      className="text-[11px] font-semibold text-rose-600 hover:underline"
                    >
                      Hapus Logo
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden shrink-0">
                    {accForm.customLogo || getAccountLogoUrl(accForm) ? (
                      <img
                        src={accForm.customLogo || getAccountLogoUrl(accForm)}
                        alt="Pratinjau logo"
                        className="w-full h-full object-contain p-1 bg-white"
                      />
                    ) : (
                      <Wallet className="w-5 h-5 text-slate-400" />
                    )}
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <input
                      type="url"
                      value={accForm.customLogo.startsWith('data:') ? '' : accForm.customLogo}
                      onChange={(e) =>
                        setAccForm((prev) => ({ ...prev, customLogo: e.target.value }))
                      }
                      placeholder="Tempel URL logo (https://...)"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold cursor-pointer transition">
                      <span>Unggah File Gambar</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleUploadLogoFile}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Pilihan Warna Kartu */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Tema Warna Kartu
                </label>
                <div className="flex flex-wrap items-center gap-2.5">
                  {ACCOUNT_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setAccForm((prev) => ({ ...prev, color: c.id }))}
                      title={c.name}
                      className={`w-8 h-8 rounded-full bg-gradient-to-br ${c.gradient} transition-transform ${
                        accForm.color === c.id
                          ? `ring-2 ring-offset-2 ${c.ring} scale-110`
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAccModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition"
                >
                  {editingAccId ? 'Simpan Perubahan' : 'Tambah Rekening'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* DIALOG KONFIRMASI KUSTOM */}
      {/* ==================================================== */}
      {confirmDialog.isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-base font-bold text-slate-900">{confirmDialog.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{confirmDialog.message}</p>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDialog((c) => ({ ...c, isOpen: false }))}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => confirmDialog.onConfirm && confirmDialog.onConfirm()}
                className={`px-4 py-2 rounded-xl text-xs font-bold text-white transition ${
                  confirmDialog.danger
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                {confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

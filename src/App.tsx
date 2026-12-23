import React, { useState, useEffect, useMemo, useRef } from 'react';

// ==========================================
// KOMPONEN IKON SVG INLINE
// ==========================================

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
const Upload = makeSvgIcon([
  'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4',
  'm17 8-5-5-5 5',
  'M12 3v12',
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
const CreditCard = makeSvgIcon(['M2 5h20v14H2z', 'M2 10h20']);
const RefreshCw = makeSvgIcon([
  'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8',
  'M21 3v5h-5',
  'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16',
  'M8 16H3v5',
]);
const UsersIcon = makeSvgIcon([
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
  'M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  'M22 21v-2a4 4 0 0 0-3-3.87',
  'M16 3.13a4 4 0 0 1 0 7.75',
]);
const LockIcon = makeSvgIcon([
  'M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Z',
  'M7 11V7a5 5 0 0 1 10 0v4',
]);
const UserPlusIcon = makeSvgIcon([
  'M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2',
  'M8.5 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  'M20 8v6',
  'M23 11h-6',
]);

// ==========================================
// KONSTANTA & DATA AWAL REALISTIS
// ==========================================

const STORAGE_KEY_ACCOUNTS = 'dompetku_accounts_v1';
const STORAGE_KEY_TRANSACTIONS = 'dompetku_transactions_v1';
const STORAGE_KEY_BALANCE_UPDATES = 'dompetku_balance_updates_v1';
const STORAGE_KEY_DEBTS = 'dompetku_debts_v1';
const STORAGE_KEY_EXPENSES = 'dompetku_expenses_v1';
const STORAGE_KEY_PROFILES = 'dompet_aksara_profiles_v1';
const DRIVE_CONFIG_KEY = 'dompet_aksara_drive_config_v1';
const DRIVE_FOLDER_ID = '1gDNpdlFa2wa43aH_cPGp5Pc06rdhQHAW';
const DRIVE_DB_FILENAME = 'dompet_aksara_database.json';
const DEFAULT_DRIVE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwKxPmwegBwReJJwLHnOrXHyfd4vdbrR7TQgkxZApcgxXV7WX1qI7WjPdMzwWCaOv5b1w/exec';

const PROFILE_AVATAR_COLORS = [
  'from-emerald-500 to-teal-700',
  'from-blue-600 to-indigo-700',
  'from-amber-500 to-orange-600',
  'from-rose-500 to-pink-700',
  'from-purple-600 to-fuchsia-700',
];

const DEFAULT_PROFILES = [
  {
    id: 'prof_default',
    name: 'Chairuman & Putri',
    pin: '1234',
    avatarColor: 'from-emerald-500 to-teal-700',
  },
];

const APPS_SCRIPT_CODE = [
  "const FOLDER_ID = '" + DRIVE_FOLDER_ID + "';",
  "const FILE_NAME = '" + DRIVE_DB_FILENAME + "';",
  '',
  'function jsonResponse(obj) {',
  '  return ContentService',
  '    .createTextOutput(JSON.stringify(obj))',
  '    .setMimeType(ContentService.MimeType.JSON);',
  '}',
  '',
  'function getOrFindFile(folder) {',
  '  const files = folder.getFilesByName(FILE_NAME);',
  '  return files.hasNext() ? files.next() : null;',
  '}',
  '',
  'function doGet(e) {',
  '  try {',
  "    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'load';",
  '    const folder = DriveApp.getFolderById(FOLDER_ID);',
  '    const file = getOrFindFile(folder);',
  "    if (action === 'ping') {",
  '      return jsonResponse({ ok: true, folderId: FOLDER_ID, folderName: folder.getName(), fileExists: !!file, fileName: FILE_NAME });',
  '    }',
  '    if (!file) {',
  '      return jsonResponse({ ok: true, found: false, folderName: folder.getName(), fileName: FILE_NAME });',
  '    }',
  "    const data = JSON.parse(file.getBlob().getDataAsString('UTF-8'));",
  '    return jsonResponse({ ok: true, found: true, folderName: folder.getName(), fileName: FILE_NAME, updatedAt: file.getLastUpdated().toISOString(), data });',
  '  } catch (err) {',
  '    return jsonResponse({ ok: false, error: err.message || String(err) });',
  '  }',
  '}',
  '',
  'function doPost(e) {',
  '  const lock = LockService.getScriptLock();',
  '  try {',
  '    lock.waitLock(15000);',
  '    const folder = DriveApp.getFolderById(FOLDER_ID);',
  "    const rawBody = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';",
  '    const payload = JSON.parse(rawBody);',
  '    payload.serverSavedAt = new Date().toISOString();',
  '    const jsonText = JSON.stringify(payload, null, 2);',
  '    let file = getOrFindFile(folder);',
  '    if (file) { file.setContent(jsonText); } else { file = folder.createFile(FILE_NAME, jsonText, MimeType.PLAIN_TEXT); }',
  '    return jsonResponse({ ok: true, folderName: folder.getName(), fileId: file.getId(), fileName: file.getName(), updatedAt: payload.serverSavedAt });',
  '  } catch (err) {',
  '    return jsonResponse({ ok: false, error: err.message || String(err) });',
  '  } finally {',
  '    try { lock.releaseLock(); } catch (ignore) {}',
  '  }',
  '}',
].join('\n');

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
  'Pengeluaran Lainnya',
];

const generateSampleData = () => {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();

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
      accountNumber: '**** 8821',
      balance: 12500000,
    },
    {
      id: 'acc_mandiri',
      name: 'Bank Mandiri',
      type: 'bank',
      color: 'amber',
      accountNumber: '**** 4019',
      balance: 6400000,
    },
    {
      id: 'acc_gopay',
      name: 'GoPay',
      type: 'ewallet',
      color: 'emerald',
      accountNumber: '0812-****-990',
      balance: 1350000,
    },
    {
      id: 'acc_tunai',
      name: 'Dompet Tunai',
      type: 'cash',
      color: 'slate',
      accountNumber: 'Uang Pegangan',
      balance: 850000,
    },
  ];

  const sampleTransactions = [
    {
      id: 'tx_curr_2',
      type: 'transfer',
      amount: 500000,
      date: fmtDate(currentYear, currentMonth, 2),
      accountId: 'acc_bca',
      toAccountId: 'acc_gopay',
      category: 'Top Up E-Wallet',
      note: 'Top up saldo GoPay untuk operasional',
    },
  ];

  const sampleDebts = [
    {
      id: 'debt_sample_1',
      title: 'Cicilan Laptop Kerja',
      lender: 'Bank BCA',
      category: 'Cicilan',
      monthlyInstallment: 1250000,
      tenorMonths: 12,
      totalAmount: 15000000,
      paidMonths: [1, 2, 3, 4],
      paidAmount: 5000000,
      transactionDate: fmtDate(currentYear, Math.max(0, currentMonth - 3), 5),
      dueDate: fmtDate(currentYear, currentMonth, 25),
      note: 'Cicilan 0% 12 bulan',
    },
  ];

  const sampleExpenses = [
    {
      id: 'exp_sample_1',
      category: 'Belanja Bulanan',
      amount: 1450000,
      date: fmtDate(currentYear, currentMonth, 4),
      accountId: 'acc_bca',
      note: 'Stok sembako & kebutuhan dapur',
    },
    {
      id: 'exp_sample_2',
      category: 'Internet & Pulsa',
      amount: 425000,
      date: fmtDate(currentYear, currentMonth, 6),
      accountId: 'acc_mandiri',
      note: 'WiFi rumah & paket data',
    },
    {
      id: 'exp_sample_3',
      category: 'Transportasi & BBM',
      amount: 320000,
      date: fmtDate(currentYear, currentMonth, 8),
      accountId: 'acc_gopay',
      note: 'Bensin Pertamax & parkir',
    },
    {
      id: 'exp_sample_4',
      category: 'Makan & Minum',
      amount: 275000,
      date: fmtDate(currentYear, currentMonth, 10),
      accountId: 'acc_tunai',
      note: 'Makan warung, kopi & jajanan pasar',
    },
  ];

  return { sampleAccounts, sampleTransactions, sampleDebts, sampleExpenses };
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
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const SHORT_MONTH_NAMES_ID = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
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
// UTILITAS PARSER CSV (BOM, QUOTED, , / ;)
// ==========================================

const detectCsvDelimiter = (sampleLine) => {
  let inQuotes = false;
  let commas = 0;
  let semicolons = 0;
  for (let i = 0; i < sampleLine.length; i++) {
    const ch = sampleLine[i];
    if (ch === '"') inQuotes = !inQuotes;
    else if (!inQuotes) {
      if (ch === ',') commas++;
      else if (ch === ';') semicolons++;
    }
  }
  return semicolons > commas ? ';' : ',';
};

const parseCsvLine = (line, delimiter) => {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
};

const normalizeCsvDate = (raw) => {
  const s = String(raw || '').trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const dmy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (dmy) {
    return `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;
  }
  return '';
};

const parseCsvAmount = (raw) => {
  const cleaned = String(raw || '')
    .replace(/rp/gi, '')
    .replace(/\s+/g, '')
    .replace(/\.(?=\d{3}(\D|$))/g, '')
    .replace(/,(?=\d{3}(\D|$))/g, '')
    .replace(/,\d+$/, '');
  const digits = cleaned.replace(/[^\d]/g, '');
  return digits ? Number(digits) : 0;
};

// ==========================================
// KOMPONEN UTAMA APLIKASI
// ==========================================

export default function App() {
  // State Data Utama
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [balanceUpdates, setBalanceUpdates] = useState([]);
  const [debts, setDebts] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // State Profil & PIN
  const [profiles, setProfiles] = useState(DEFAULT_PROFILES);
  const [activeProfileId, setActiveProfileId] = useState(DEFAULT_PROFILES[0].id);
  const [pendingProfileId, setPendingProfileId] = useState('');
  const [isLocked, setIsLocked] = useState(true);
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

  // State Sinkronisasi Google Drive
  const [isDriveModalOpen, setIsDriveModalOpen] = useState(false);
  const [driveSyncState, setDriveSyncState] = useState('local');
  const [driveStatusMsg, setDriveStatusMsg] = useState('Penyimpanan Lokal');
  const [driveConfig, setDriveConfig] = useState({
    scriptUrl: DEFAULT_DRIVE_SCRIPT_URL,
    autoSync: true,
    lastSyncAt: '',
    folderName: '',
    disconnectedByUser: false,
  });
  const [driveScriptInput, setDriveScriptInput] = useState(DEFAULT_DRIVE_SCRIPT_URL);
  const driveSyncTimerRef = useRef(null);
  const isDriveSyncingRef = useRef(false);

  // State UI & Navigasi (1 Tombol Extend di Header)
  const [activeTab, setActiveTab] = useState('accounts'); // 'accounts' | 'debts' | 'expenses'
  const [isNavMenuOpen, setIsNavMenuOpen] = useState(false);

  const navMenuItems = [
    {
      id: 'accounts',
      label: 'Saldo',
      desc: `${accounts.length} rekening & dompet`,
      icon: Wallet,
      badge: accounts.length > 0 ? String(accounts.length) : null,
      badgeClass: 'bg-emerald-100 text-emerald-700',
    },
    {
      id: 'debts',
      label: 'Hutang/Cicilan',
      desc: 'Progres & ceklis tenor bulanan',
      icon: CreditCard,
      badge: debts.length > 0 ? String(debts.length) : null,
      badgeClass: 'bg-amber-100 text-amber-800',
    },
    {
      id: 'expenses',
      label: 'Catatan Pengeluaran',
      desc: 'Rekap & grafik pengeluaran',
      icon: BarChart3,
      badge: expenses.length > 0 ? String(expenses.length) : null,
      badgeClass: 'bg-rose-100 text-rose-700',
    },
  ];

  const activeNavItem = navMenuItems.find((item) => item.id === activeTab) || navMenuItems[0];

  const [debtFilter, setDebtFilter] = useState('all'); // 'all' | 'active' | 'paid'
  const [expenseCategoryFilter, setExpenseCategoryFilter] = useState('all');
  const [expenseSearchQuery, setExpenseSearchQuery] = useState('');
  const [hideBalance, setHideBalance] = useState(false);
  const [toast, setToast] = useState(null);
  const [updateHistoryAccountFilter] = useState('all');
  const [expandedAccountIds, setExpandedAccountIds] = useState({});
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth());
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());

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
    note: '',
  });

  // Modal Tambah/Edit Rekening & Dompet
  const [isAccModalOpen, setIsAccModalOpen] = useState(false);
  const [editingAccId, setEditingAccId] = useState(null);
  const [accForm, setAccForm] = useState({
    name: '',
    type: 'bank',
    color: 'blue',
    accountNumber: '',
    customLogo: '',
  });

  // Modal Update Nilai / Saldo Langsung
  const [isUpdateBalanceModalOpen, setIsUpdateBalanceModalOpen] = useState(false);
  const [updatingAccount, setUpdatingAccount] = useState(null);
  const [editingUpdateEntry, setEditingUpdateEntry] = useState(null);
  const [updateBalanceForm, setUpdateBalanceForm] = useState({
    newBalanceFormatted: '',
    note: '',
    recordAsAdjustment: true,
  });

  // Modal Konfirmasi Custom
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmLabel: 'Ya, Lanjutkan',
    danger: true,
    onConfirm: null,
  });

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

  // State Modal Impor CSV
  const [isImportCsvModalOpen, setIsImportCsvModalOpen] = useState(false);
  const [csvImportMode, setCsvImportMode] = useState('auto'); // 'auto' | 'expenses'
  const [csvImportStrategy, setCsvImportStrategy] = useState('merge'); // 'merge' | 'replace'
  const [csvIncludeAccounts, setCsvIncludeAccounts] = useState(true);
  const [csvFileName, setCsvFileName] = useState('');
  const [csvRawText, setCsvRawText] = useState('');

  // Profil aktif & profil yang sedang dipilih di layar kunci
  const activeProfile = useMemo(
    () => profiles.find((p) => p.id === activeProfileId) || profiles[0] || DEFAULT_PROFILES[0],
    [profiles, activeProfileId]
  );

  const pendingProfile = useMemo(
    () => (pendingProfileId ? profiles.find((p) => p.id === pendingProfileId) || null : null),
    [profiles, pendingProfileId]
  );

  // Notifikasi Toast
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  };

  // ==========================================
  // HANDLER PROFIL & PIN
  // ==========================================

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

  const openEditProfileModal = (prof) => {
    setEditingProfileId(prof.id);
    setProfileForm({
      name: prof.name || '',
      pin: prof.pin || '',
      confirmPin: prof.pin || '',
      avatarColor: prof.avatarColor || PROFILE_AVATAR_COLORS[0],
      copyCurrentData: false,
    });
    setIsProfileModalOpen(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const cleanName = profileForm.name.trim();
    const cleanPin = profileForm.pin.replace(/\D/g, '');
    const cleanConfirm = profileForm.confirmPin.replace(/\D/g, '');

    if (!cleanName) {
      showToast('Nama profil wajib diisi.', 'error');
      return;
    }
    if (cleanPin.length < 4 || cleanPin.length > 6) {
      showToast('PIN harus terdiri dari 4 hingga 6 digit angka.', 'error');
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

    const newProfile = {
      id: 'prof_' + Date.now(),
      name: cleanName,
      pin: cleanPin,
      avatarColor: profileForm.avatarColor,
    };
    setProfiles((prev) => [...prev, newProfile]);
    setPendingProfileId(newProfile.id);
    if (!isLocked) {
      setActiveProfileId(newProfile.id);
    }
    setIsProfileModalOpen(false);
    showToast(`Profil "${cleanName}" berhasil dibuat.`);
  };

  const handleDeleteProfile = (prof) => {
    if (profiles.length <= 1) {
      showToast('Minimal harus ada 1 profil aktif.', 'error');
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: `Hapus Profil "${prof.name}"?`,
      message: 'Profil ini akan dihapus dari daftar pilihan profil.',
      confirmLabel: 'Hapus Profil',
      danger: true,
      onConfirm: () => {
        const remaining = profiles.filter((p) => p.id !== prof.id);
        setProfiles(remaining);
        if (activeProfileId === prof.id && remaining[0]) {
          setActiveProfileId(remaining[0].id);
        }
        if (pendingProfileId === prof.id) {
          setPendingProfileId('');
        }
        setConfirmDialog((c) => ({ ...c, isOpen: false }));
        showToast(`Profil "${prof.name}" dihapus.`);
      },
    });
  };

  const handleLockApp = () => {
    setPendingProfileId('');
    setPinInput('');
    setPinError('');
    setIsLocked(true);
  };

  const handleUnlockWithPin = (e) => {
    e.preventDefault();
    if (!pendingProfile) {
      setPinError('Silakan pilih profil terlebih dahulu.');
      return;
    }
    if (!pinInput) {
      setPinError('Masukkan PIN profil terlebih dahulu.');
      return;
    }
    if (pinInput === String(pendingProfile.pin || '1234')) {
      setActiveProfileId(pendingProfile.id);
      setIsLocked(false);
      setPinInput('');
      setPinError('');
      showToast(`Selamat datang kembali, ${pendingProfile.name}!`);
    } else {
      setPinError('PIN salah. Silakan coba lagi (default: 1234).');
    }
  };

  // Load dari LocalStorage saat pertama kali dijalankan
  useEffect(() => {
    try {
      const savedProfiles = localStorage.getItem(STORAGE_KEY_PROFILES);
      if (savedProfiles) {
        const parsedProfiles = JSON.parse(savedProfiles);
        if (Array.isArray(parsedProfiles) && parsedProfiles.length > 0) {
          setProfiles(parsedProfiles);
          setActiveProfileId(parsedProfiles[0].id);
        }
      }

      const savedAccounts = localStorage.getItem(STORAGE_KEY_ACCOUNTS);
      const savedTransactions = localStorage.getItem(STORAGE_KEY_TRANSACTIONS);
      const savedUpdates = localStorage.getItem(STORAGE_KEY_BALANCE_UPDATES);
      const savedDebts = localStorage.getItem(STORAGE_KEY_DEBTS);
      const savedExpenses = localStorage.getItem(STORAGE_KEY_EXPENSES);

      if (savedAccounts && savedTransactions) {
        const parsedAcc = JSON.parse(savedAccounts);
        const hasAnyBalance = Array.isArray(parsedAcc) && parsedAcc.some((a) => Number(a.balance) > 0);
        if (Array.isArray(parsedAcc) && parsedAcc.length > 0 && hasAnyBalance) {
          setAccounts(parsedAcc);
          setTransactions(JSON.parse(savedTransactions));
          setBalanceUpdates(savedUpdates ? JSON.parse(savedUpdates) : []);
          setDebts(savedDebts ? JSON.parse(savedDebts) : []);
          setExpenses(savedExpenses ? JSON.parse(savedExpenses) : []);
        } else {
          const { sampleAccounts, sampleTransactions, sampleDebts, sampleExpenses } = generateSampleData();
          setAccounts(sampleAccounts);
          setTransactions(sampleTransactions);
          setBalanceUpdates([]);
          setDebts(savedDebts ? JSON.parse(savedDebts) : sampleDebts);
          setExpenses(savedExpenses ? JSON.parse(savedExpenses) : sampleExpenses);
        }
      } else {
        const { sampleAccounts, sampleTransactions, sampleDebts, sampleExpenses } = generateSampleData();
        setAccounts(sampleAccounts);
        setTransactions(sampleTransactions);
        setBalanceUpdates([]);
        setDebts(sampleDebts);
        setExpenses(sampleExpenses);
      }
    } catch {
      const { sampleAccounts, sampleTransactions, sampleDebts, sampleExpenses } = generateSampleData();
      setAccounts(sampleAccounts);
      setTransactions(sampleTransactions);
      setBalanceUpdates([]);
      setDebts(sampleDebts);
      setExpenses(sampleExpenses);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Simpan otomatis ke LocalStorage setiap ada perubahan
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY_PROFILES, JSON.stringify(profiles));
      localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify(accounts));
      localStorage.setItem(STORAGE_KEY_TRANSACTIONS, JSON.stringify(transactions));
      localStorage.setItem(STORAGE_KEY_BALANCE_UPDATES, JSON.stringify(balanceUpdates));
      localStorage.setItem(STORAGE_KEY_DEBTS, JSON.stringify(debts));
      localStorage.setItem(STORAGE_KEY_EXPENSES, JSON.stringify(expenses));
    } catch (err) {
      console.error('Gagal menyimpan ke localStorage:', err);
    }
  }, [profiles, accounts, transactions, balanceUpdates, debts, expenses, isLoaded]);

  // ==========================================
  // GOOGLE DRIVE AUTO-SYNC
  // ==========================================

  const saveDriveConfigLocal = (nextCfg) => {
    setDriveConfig(nextCfg);
    try {
      localStorage.setItem(DRIVE_CONFIG_KEY, JSON.stringify(nextCfg));
    } catch (err) {
      console.warn('Gagal menyimpan konfigurasi Drive:', err);
    }
  };

  const buildDrivePayload = () => ({
    app: 'Dompet Aksara',
    version: 1,
    folderId: DRIVE_FOLDER_ID,
    updatedAt: new Date().toISOString(),
    accounts,
    transactions,
    balanceUpdates,
    debts,
    expenses,
  });

  const pushToDrive = async (silent = false, cfgOverride = null) => {
    const cfg = cfgOverride || driveConfig;
    const url = (cfg.scriptUrl || '').trim();
    if (!url) {
      if (!silent) showToast('Hubungkan URL Web App Google Drive terlebih dahulu.', 'error');
      return false;
    }
    if (isDriveSyncingRef.current) return false;
    isDriveSyncingRef.current = true;
    setDriveSyncState('syncing');
    setDriveStatusMsg('Menyimpan database ke Google Drive...');
    try {
      const res = await fetch(url, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(buildDrivePayload()),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || !json.ok) throw new Error(json?.error || 'Gagal menyimpan ke Drive');
      const nextCfg = {
        ...cfg,
        lastSyncAt: json.updatedAt || new Date().toISOString(),
        folderName: json.folderName || cfg.folderName || '',
      };
      saveDriveConfigLocal(nextCfg);
      setDriveSyncState('connected');
      setDriveStatusMsg(`Terhubung ke Google Drive${nextCfg.folderName ? ` (${nextCfg.folderName})` : ''}`);
      if (!silent) showToast('Data berhasil disimpan ke Google Drive.');
      return true;
    } catch (err) {
      setDriveSyncState('error');
      setDriveStatusMsg(`Gagal simpan: ${err?.message || 'Koneksi bermasalah'}`);
      if (!silent) showToast('Gagal menyimpan ke Google Drive. Data tetap aman di lokal.', 'error');
      return false;
    } finally {
      isDriveSyncingRef.current = false;
    }
  };

  const pullFromDrive = async (silent = false, cfgOverride = null) => {
    const cfg = cfgOverride || driveConfig;
    const url = (cfg.scriptUrl || '').trim();
    if (!url) {
      if (!silent) showToast('Hubungkan URL Web App Google Drive terlebih dahulu.', 'error');
      return false;
    }
    if (isDriveSyncingRef.current) return false;
    isDriveSyncingRef.current = true;
    setDriveSyncState('syncing');
    setDriveStatusMsg('Mengambil database dari Google Drive...');
    try {
      const sep = url.includes('?') ? '&' : '?';
      const res = await fetch(`${url}${sep}action=load`, { method: 'GET', redirect: 'follow' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || !json.ok) throw new Error(json?.error || 'Gagal memuat dari Drive');
      if (!json.found || !json.data) {
        setDriveSyncState('connected');
        setDriveStatusMsg(`Terhubung ke Drive${json.folderName ? ` (${json.folderName})` : ''}`);
        if (!silent) showToast('Berkas backup belum ada di Drive.', 'error');
        return false;
      }
      const d = json.data;
      if (Array.isArray(d.accounts)) setAccounts(d.accounts);
      if (Array.isArray(d.transactions)) setTransactions(d.transactions);
      if (Array.isArray(d.balanceUpdates)) setBalanceUpdates(d.balanceUpdates);
      if (Array.isArray(d.debts)) setDebts(d.debts);
      if (Array.isArray(d.expenses)) setExpenses(d.expenses);
      const nextCfg = {
        ...cfg,
        lastSyncAt: json.updatedAt || new Date().toISOString(),
        folderName: json.folderName || cfg.folderName || '',
      };
      saveDriveConfigLocal(nextCfg);
      setDriveSyncState('connected');
      setDriveStatusMsg(`Terhubung ke Google Drive${nextCfg.folderName ? ` (${nextCfg.folderName})` : ''}`);
      if (!silent) showToast('Data berhasil dipulihkan dari Google Drive.');
      return true;
    } catch (err) {
      setDriveSyncState('error');
      setDriveStatusMsg(`Gagal muat: ${err?.message || 'Koneksi bermasalah'}`);
      if (!silent) showToast('Gagal mengambil data dari Google Drive.', 'error');
      return false;
    } finally {
      isDriveSyncingRef.current = false;
    }
  };

  const testDriveConnection = async () => {
    const url = (driveScriptInput || '').trim();
    if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/i.test(url)) {
      showToast('URL harus berakhiran /exec dari Web App Google Apps Script.', 'error');
      return;
    }
    const nextCfg = {
      ...driveConfig,
      scriptUrl: url,
      disconnectedByUser: false,
    };
    saveDriveConfigLocal(nextCfg);
    setDriveSyncState('syncing');
    setDriveStatusMsg('Menguji koneksi ke Google Drive...');
    try {
      const sep = url.includes('?') ? '&' : '?';
      const res = await fetch(`${url}${sep}action=ping`, { method: 'GET', redirect: 'follow' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || !json.ok) throw new Error(json?.error || 'Respons tidak valid');
      const updatedCfg = { ...nextCfg, folderName: json.folderName || '' };
      saveDriveConfigLocal(updatedCfg);
      setDriveSyncState('connected');
      setDriveStatusMsg(`Terhubung ke Folder "${updatedCfg.folderName || DRIVE_FOLDER_ID}"`);
      if (json.fileExists) {
        await pullFromDrive(false, updatedCfg);
      } else {
        await pushToDrive(false, updatedCfg);
      }
    } catch (err) {
      setDriveSyncState('error');
      setDriveStatusMsg(`Gagal terhubung: ${err?.message || 'Periksa izin Web App'}`);
      showToast('Koneksi Drive gagal. Pastikan akses Web App diset Anyone.', 'error');
    }
  };

  const exportJsonBackup = () => {
    const blob = new Blob([JSON.stringify(buildDrivePayload(), null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = DRIVE_DB_FILENAME;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Berkas ${DRIVE_DB_FILENAME} diunduh.`);
  };

  const importJsonBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const d = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
        if (Array.isArray(d.accounts)) setAccounts(d.accounts);
        if (Array.isArray(d.transactions)) setTransactions(d.transactions);
        if (Array.isArray(d.balanceUpdates)) setBalanceUpdates(d.balanceUpdates);
        if (Array.isArray(d.debts)) setDebts(d.debts);
        if (Array.isArray(d.expenses)) setExpenses(d.expenses);
        showToast('Data berhasil dipulihkan dari berkas JSON.');
      } catch {
        showToast('Berkas JSON tidak valid.', 'error');
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file, 'UTF-8');
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRIVE_CONFIG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const wasDisconnected = parsed.disconnectedByUser === true;
        const savedUrl = String(parsed.scriptUrl || '').trim();
        const cfg = {
          scriptUrl: savedUrl || (wasDisconnected ? '' : DEFAULT_DRIVE_SCRIPT_URL),
          autoSync: parsed.autoSync !== false,
          lastSyncAt: String(parsed.lastSyncAt || ''),
          folderName: String(parsed.folderName || ''),
          disconnectedByUser: wasDisconnected,
        };
        setDriveConfig(cfg);
        setDriveScriptInput(cfg.scriptUrl || DEFAULT_DRIVE_SCRIPT_URL);
        if (cfg.scriptUrl) {
          setDriveSyncState('connected');
          setDriveStatusMsg(`Terhubung ke Google Drive${cfg.folderName ? ` (${cfg.folderName})` : ''}`);
        }
      }
    } catch {
      // Abaikan error konfigurasi
    }
  }, []);

  useEffect(() => {
    if (!isLoaded || !driveConfig.scriptUrl || !driveConfig.autoSync) return;
    if (driveSyncTimerRef.current) window.clearTimeout(driveSyncTimerRef.current);
    driveSyncTimerRef.current = window.setTimeout(() => {
      pushToDrive(true);
    }, 650);
    return () => {
      if (driveSyncTimerRef.current) window.clearTimeout(driveSyncTimerRef.current);
    };
  }, [accounts, transactions, balanceUpdates, debts, expenses, isLoaded, driveConfig.scriptUrl, driveConfig.autoSync]);

  // ==========================================
  // KALKULASI SALDO REKENING
  // ==========================================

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

  // ==========================================
  // HANDLER UPDATE SALDO LANGSUNG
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
        setBalanceUpdates((prev) => prev.filter((u) => String(u.id) !== String(upd.id)));
        if (upd.sourceTxId) {
          setTransactions((prev) => prev.filter((tx) => String(tx.id) !== String(upd.sourceTxId)));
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

    if (editingUpdateEntry) {
      const oldDelta = Number(editingUpdateEntry.delta) || 0;
      const previousBalance = Math.max(0, currentBalance - oldDelta);
      const nextDelta = newBalance - previousBalance;

      if (nextDelta === 0) {
        setBalanceUpdates((prev) => prev.filter((u) => String(u.id) !== String(editingUpdateEntry.id)));
      } else {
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
                }
              : u
          )
        );
      }

      setExpandedAccountIds((prev) => ({ ...prev, [accKey]: true }));
      setIsUpdateBalanceModalOpen(false);
      setUpdatingAccount(null);
      setEditingUpdateEntry(null);
      showToast(`Riwayat update ${updatingAccount.name} berhasil diperbarui.`);
      return;
    }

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

    setTransactions((prev) =>
      prev.filter(
        (tx) =>
          !(
            tx.type === 'transfer' &&
            (String(tx.accountId) === accKey || String(tx.toAccountId) === accKey)
          )
      )
    );
    setAccounts((prev) => prev.map((a) => (String(a.id) === accKey ? { ...a, balance: newBalance } : a)));
    setBalanceUpdates((prev) => [updateEntry, ...prev]);
    setExpandedAccountIds((prev) => ({ ...prev, [accKey]: true }));
    setIsUpdateBalanceModalOpen(false);
    setUpdatingAccount(null);
    showToast(
      `Saldo ${updatingAccount.name} diperbarui menjadi ${formatIDR(newBalance)} (${
        delta > 0 ? '+' : ''
      }${formatIDR(delta)}).`
    );
  };

  // ==========================================
  // HANDLER TRANSFER ANTAR REKENING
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

  const commitTransactionSave = (payload) => {
    setTransactions((prev) => {
      const next = editingTxId
        ? prev.map((t) => (String(t.id) === String(editingTxId) ? payload : t))
        : [payload, ...prev];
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

  // ==========================================
  // EKSPOR CSV & KOSONGKAN DATA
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
      'Catatan',
    ];

    const sortedTx = [...transactions].sort((a, b) => b.date.localeCompare(a.date));
    const rows = sortedTx.map((tx) => {
      const asal = accountNameById(tx.accountId);
      const tujuan = accountNameById(tx.toAccountId);
      const safeNote = `"${(tx.note || '').replace(/"/g, '""')}"`;
      const safeCat = `"${(tx.category || '').replace(/"/g, '""')}"`;
      return [tx.date, 'Transfer', `"${asal}"`, `"${tujuan}"`, safeCat, tx.amount, safeNote].join(',');
    });

    const summarySection = [
      '',
      'RINGKASAN SALDO REKENING & DOMPET',
      'Nama Rekening/Dompet,Jenis,Saldo Saat Ini (IDR)',
      ...accountsWithBalance.map((acc) => {
        const typeObj = ACCOUNT_TYPES.find((t) => t.id === acc.type);
        return `"${acc.name}","${typeObj?.label || acc.type}",${acc.currentBalance}`;
      }),
      `"TOTAL GABUNGAN","",${balanceSummary.totalAll}`,
    ];

    const csvContent = '\uFEFF' + [headers.join(','), ...rows, ...summarySection].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Rekap-DompetAksara-${getTodayString()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('File CSV berhasil diunduh!');
  };

  // ==========================================
  // HANDLER IMPOR CSV & TEMPLATE
  // ==========================================

  const openImportCsvModal = () => {
    setCsvFileName('');
    setCsvRawText('');
    setCsvImportMode('auto');
    setCsvImportStrategy('merge');
    setCsvIncludeAccounts(true);
    setIsImportCsvModalOpen(true);
  };

  const handleDownloadCsvTemplate = () => {
    const today = getTodayString();
    const lines = [
      'Tanggal,Jenis,Rekening/Dompet Asal,Rekening/Dompet Tujuan,Kategori,Nominal (IDR),Catatan',
      `${today},Pengeluaran,"Bank BCA","","Makan & Minum",75000,"Makan siang berdua"`,
      `${today},Pengeluaran,"GoPay","","Transportasi & BBM",50000,"Isi bensin motor"`,
      `${today},Transfer,"Bank BCA","GoPay","Top Up E-Wallet",300000,"Top up operasional mingguan"`,
      '',
      'RINGKASAN SALDO REKENING & DOMPET',
      'Nama Rekening/Dompet,Jenis,Saldo Saat Ini (IDR)',
      '"Bank BCA","Rekening Bank",12500000',
      '"GoPay","E-Wallet",1350000',
    ];
    const csvContent = '\uFEFF' + lines.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Template-Impor-DompetAksara.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Template CSV berhasil diunduh!');
  };

  const handleCsvFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCsvFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '').replace(/^\uFEFF/, '');
      setCsvRawText(text);
    };
    reader.onerror = () => {
      showToast('Gagal membaca file CSV.', 'error');
    };
    reader.readAsText(file, 'UTF-8');
    e.target.value = '';
  };

  const csvParsedData = useMemo(() => {
    if (!csvRawText.trim()) {
      return { previewRows: [], transfers: [], expenses: [], accountSummaries: [], totalValid: 0 };
    }

    const rawLines = csvRawText
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .split('\n');

    const nonEmptyLines = rawLines.map((l) => l.trim());
    const firstContentLine = nonEmptyLines.find((l) => l.length > 0) || '';
    const delimiter = detectCsvDelimiter(firstContentLine);

    const transfers = [];
    const parsedExpenses = [];
    const accountSummaries = [];
    const previewRows = [];

    let inAccountSummarySection = false;
    let headerMap = null;

    for (let i = 0; i < nonEmptyLines.length; i++) {
      const line = nonEmptyLines[i];
      if (!line) continue;

      if (line.toUpperCase().includes('RINGKASAN SALDO REKENING')) {
        inAccountSummarySection = true;
        continue;
      }

      const cols = parseCsvLine(line, delimiter);

      if (inAccountSummarySection) {
        const firstColUpper = (cols[0] || '').toUpperCase();
        if (
          firstColUpper.includes('NAMA REKENING') ||
          firstColUpper.includes('TOTAL GABUNGAN')
        ) {
          continue;
        }
        const accName = (cols[0] || '').trim();
        const accTypeRaw = (cols[1] || '').toLowerCase();
        const accBalance = parseCsvAmount(cols[2]);
        if (accName) {
          let type = 'bank';
          if (accTypeRaw.includes('wallet') || accTypeRaw.includes('e-wallet')) type = 'ewallet';
          else if (accTypeRaw.includes('tunai') || accTypeRaw.includes('cash')) type = 'cash';
          accountSummaries.push({ name: accName, type, balance: accBalance });
        }
        continue;
      }

      // Deteksi baris header utama
      const lowerCols = cols.map((c) => c.toLowerCase());
      if (
        !headerMap &&
        (lowerCols.some((c) => c.includes('tanggal') || c === 'date') ||
          lowerCols.some((c) => c.includes('nominal') || c.includes('jumlah') || c === 'amount'))
      ) {
        headerMap = {
          date: lowerCols.findIndex((c) => c.includes('tanggal') || c === 'date'),
          type: lowerCols.findIndex((c) => c.includes('jenis') || c === 'type'),
          fromAccount: lowerCols.findIndex((c) => c.includes('asal') || c.includes('rekening') || c.includes('dompet') || c === 'account'),
          toAccount: lowerCols.findIndex((c) => c.includes('tujuan') || c === 'to'),
          category: lowerCols.findIndex((c) => c.includes('kategori') || c === 'category'),
          amount: lowerCols.findIndex((c) => c.includes('nominal') || c.includes('jumlah') || c.includes('harga') || c === 'amount'),
          note: lowerCols.findIndex((c) => c.includes('catatan') || c.includes('keterangan') || c === 'note'),
        };
        continue;
      }

      // Ambil nilai berdasarkan headerMap atau urutan kolom standar
      const getCol = (idx, fallbackIdx) => {
        const target = idx !== undefined && idx >= 0 ? idx : fallbackIdx;
        return target >= 0 && target < cols.length ? cols[target] : '';
      };

      const rawDate = getCol(headerMap?.date, 0);
      const normDate = normalizeCsvDate(rawDate);
      if (!normDate) continue;

      if (csvImportMode === 'expenses') {
        const rawCategory = getCol(headerMap?.category, cols.length >= 6 ? 4 : 1) || EXPENSE_CATEGORIES[0];
        const rawAmount = getCol(headerMap?.amount, cols.length >= 6 ? 5 : 2);
        const amount = parseCsvAmount(rawAmount);
        if (amount <= 0) continue;

        const rawAccount = getCol(headerMap?.fromAccount, cols.length >= 6 ? 2 : 3);
        const rawNote = getCol(headerMap?.note, cols.length >= 6 ? 6 : 4);

        const item = {
          date: normDate,
          kind: 'Pengeluaran',
          category: rawCategory,
          accountName: rawAccount,
          toAccountName: '',
          amount,
          note: rawNote,
        };
        parsedExpenses.push(item);
        previewRows.push(item);
      } else {
        const rawType = (getCol(headerMap?.type, 1) || '').toLowerCase();
        const rawFrom = getCol(headerMap?.fromAccount, 2);
        const rawTo = getCol(headerMap?.toAccount, 3);
        const rawCategory = getCol(headerMap?.category, 4) || 'Pengeluaran Lainnya';
        const amount = parseCsvAmount(getCol(headerMap?.amount, 5));
        const rawNote = getCol(headerMap?.note, 6);

        if (amount <= 0) continue;

        const isTransfer = rawType.includes('transfer') || (rawFrom && rawTo && rawTo !== '-');
        if (isTransfer) {
          const item = {
            date: normDate,
            kind: 'Transfer',
            category: rawCategory || 'Transfer Antar Rekening',
            accountName: rawFrom,
            toAccountName: rawTo,
            amount,
            note: rawNote,
          };
          transfers.push(item);
          previewRows.push(item);
        } else {
          const item = {
            date: normDate,
            kind: 'Pengeluaran',
            category: rawCategory,
            accountName: rawFrom,
            toAccountName: '',
            amount,
            note: rawNote,
          };
          parsedExpenses.push(item);
          previewRows.push(item);
        }
      }
    }

    return {
      previewRows,
      transfers,
      expenses: parsedExpenses,
      accountSummaries,
      totalValid: transfers.length + parsedExpenses.length + (csvImportMode === 'auto' && csvIncludeAccounts ? accountSummaries.length : 0),
    };
  }, [csvRawText, csvImportMode, csvIncludeAccounts]);

  const handleExecuteCsvImport = () => {
    const { transfers, expenses: importedExpenses, accountSummaries } = csvParsedData;
    const willImportAccounts = csvImportMode === 'auto' && csvIncludeAccounts && accountSummaries.length > 0;

    if (transfers.length === 0 && importedExpenses.length === 0 && !willImportAccounts) {
      showToast('Tidak ada data valid yang dapat diimpor dari file CSV.', 'error');
      return;
    }

    // Siapkan peta rekening yang ada / baru
    let nextAccounts = csvImportStrategy === 'replace' && willImportAccounts ? [] : [...accounts];
    const findOrCreateAccountId = (name, defaultType = 'bank') => {
      const clean = String(name || '').trim();
      if (!clean || clean === '-') return '';
      const existing = nextAccounts.find((a) => a.name.toLowerCase() === clean.toLowerCase());
      if (existing) return existing.id;
      const colorPool = ACCOUNT_COLORS.map((c) => c.id);
      const newAcc = {
        id: 'acc_csv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        name: clean,
        type: defaultType,
        color: colorPool[nextAccounts.length % colorPool.length],
        accountNumber: '',
        customLogo: '',
        balance: 0,
      };
      nextAccounts.push(newAcc);
      return newAcc.id;
    };

    let updatedAccCount = 0;
    if (willImportAccounts) {
      accountSummaries.forEach((accSum) => {
        const existingIdx = nextAccounts.findIndex(
          (a) => a.name.toLowerCase() === accSum.name.toLowerCase()
        );
        if (existingIdx >= 0) {
          nextAccounts[existingIdx] = {
            ...nextAccounts[existingIdx],
            type: accSum.type || nextAccounts[existingIdx].type,
            balance: Math.max(0, Number(accSum.balance) || 0),
          };
        } else {
          const colorPool = ACCOUNT_COLORS.map((c) => c.id);
          nextAccounts.push({
            id: 'acc_csv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            name: accSum.name,
            type: accSum.type || 'bank',
            color: colorPool[nextAccounts.length % colorPool.length],
            accountNumber: '',
            customLogo: '',
            balance: Math.max(0, Number(accSum.balance) || 0),
          });
        }
        updatedAccCount++;
      });
    }

    const newTransferObjects = transfers.map((t, idx) => ({
      id: `tx_csv_${Date.now()}_${idx}`,
      type: 'transfer',
      amount: t.amount,
      date: t.date,
      accountId: findOrCreateAccountId(t.accountName),
      toAccountId: findOrCreateAccountId(t.toAccountName),
      category: t.category || 'Transfer Antar Rekening',
      note: t.note || '',
    }));

    const newExpenseObjects = importedExpenses.map((ex, idx) => ({
      id: `exp_csv_${Date.now()}_${idx}`,
      category: ex.category || EXPENSE_CATEGORIES[0],
      amount: ex.amount,
      date: ex.date,
      accountId: ex.accountName ? findOrCreateAccountId(ex.accountName) : '',
      note: ex.note || '',
    }));

    setAccounts(nextAccounts);

    if (newTransferObjects.length > 0 || (csvImportStrategy === 'replace' && csvImportMode === 'auto')) {
      setTransactions((prev) =>
        csvImportStrategy === 'replace' ? newTransferObjects : [...newTransferObjects, ...prev]
      );
    }

    if (newExpenseObjects.length > 0 || csvImportStrategy === 'replace') {
      setExpenses((prev) =>
        csvImportStrategy === 'replace' ? newExpenseObjects : [...newExpenseObjects, ...prev]
      );
    }

    const summaryParts = [];
    if (newExpenseObjects.length > 0) summaryParts.push(`${newExpenseObjects.length} pengeluaran`);
    if (newTransferObjects.length > 0) summaryParts.push(`${newTransferObjects.length} transfer`);
    if (updatedAccCount > 0) summaryParts.push(`${updatedAccCount} rekening`);

    setIsImportCsvModalOpen(false);
    showToast(`Impor CSV berhasil: ${summaryParts.join(', ')} tersimpan.`);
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

  // ==========================================
  // RINGKASAN & GRAFIK
  // ==========================================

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

  const getAccountById = (id) => accountsWithBalance.find((a) => String(a.id) === String(id));
  const getColorMeta = (colorId) => ACCOUNT_COLORS.find((c) => c.id === colorId) || ACCOUNT_COLORS[0];
  const getTypeMeta = (typeId) => ACCOUNT_TYPES.find((t) => t.id === typeId) || ACCOUNT_TYPES[0];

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
    setExpandedAccountIds((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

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

    const carryBalance =
      updateHistoryAccountFilter === 'all'
        ? balanceSummary.totalAll
        : accountsWithBalance
            .filter((acc) => acc.name === updateHistoryAccountFilter)
            .reduce((sum, acc) => sum + (Number(acc.currentBalance) || 0), 0);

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
        <div className="fixed top-4 right-4 z-50 max-w-sm">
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
            {/* Menu Profil & PIN */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsNavMenuOpen(false);
                  setIsProfileMenuOpen((prev) => !prev);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
                title="Menu Profil & PIN"
                aria-expanded={isProfileMenuOpen}
              >
                <UsersIcon className="w-4 h-4" />
                <span className="max-w-[90px] sm:max-w-[140px] truncate">
                  {activeProfile?.name || 'Profil'}
                </span>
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

            {/* Navigasi Extend (1 Tombol Dropdown untuk Saldo, Hutang/Cicilan, Catatan Pengeluaran) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsProfileMenuOpen(false);
                  setIsNavMenuOpen((prev) => !prev);
                }}
                aria-expanded={isNavMenuOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs transition"
              >
                {(() => {
                  const ActiveIcon = activeNavItem.icon;
                  return <ActiveIcon className="w-4 h-4 text-emerald-300 shrink-0" />;
                })()}
                <span className="max-w-[110px] sm:max-w-[160px] truncate">
                  {activeNavItem.label}
                </span>
                {activeNavItem.badge && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/15 text-white">
                    {activeNavItem.badge}
                  </span>
                )}
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-300 transition-transform ${
                    isNavMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isNavMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setIsNavMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div
                    role="menu"
                    aria-label="Pilih menu navigasi"
                    className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-slate-200 shadow-xl p-1.5 z-40 space-y-1"
                  >
                    {navMenuItems.map((item) => {
                      const ItemIcon = item.icon;
                      const isActive = activeTab === item.id;
                      const dynamicBadge =
                        item.id === 'expenses'
                          ? monthlyExpenses.length > 0
                            ? String(monthlyExpenses.length)
                            : null
                          : item.badge;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setActiveTab(item.id);
                            setIsNavMenuOpen(false);
                          }}
                          className={`w-full px-3 py-2.5 rounded-xl text-left flex items-center justify-between gap-2.5 transition ${
                            isActive
                              ? 'bg-slate-900 text-white shadow-2xs'
                              : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                                isActive
                                  ? 'bg-white/15 text-emerald-300'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              <ItemIcon className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold truncate">{item.label}</p>
                              <p
                                className={`text-[10px] truncate ${
                                  isActive ? 'text-slate-300' : 'text-slate-400'
                                }`}
                              >
                                {item.desc}
                              </p>
                            </div>
                          </div>
                          {dynamicBadge && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                                isActive ? 'bg-white/20 text-white' : item.badgeClass
                              }`}
                            >
                              {dynamicBadge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setHideBalance((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
              title={hideBalance ? 'Tampilkan Saldo' : 'Sembunyikan Saldo'}
            >
              {hideBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              <span className="hidden lg:inline">{hideBalance ? 'Tampilkan' : 'Sembunyikan'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setDriveScriptInput(driveConfig.scriptUrl || DEFAULT_DRIVE_SCRIPT_URL);
                setIsDriveModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-emerald-50 text-slate-700 text-xs font-semibold transition"
              title="Pengaturan Google Drive"
            >
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  driveSyncState === 'syncing'
                    ? 'bg-amber-500 animate-pulse'
                    : driveSyncState === 'connected'
                    ? 'bg-emerald-500'
                    : driveSyncState === 'error'
                    ? 'bg-rose-500'
                    : 'bg-slate-400'
                }`}
              />
              <span className="hidden lg:inline">
                {driveSyncState === 'syncing'
                  ? 'Sinkronisasi...'
                  : driveSyncState === 'connected'
                  ? 'Drive Aktif'
                  : driveSyncState === 'error'
                  ? 'Drive (Gagal)'
                  : 'Google Drive'}
              </span>
            </button>

            <button
              type="button"
              onClick={openImportCsvModal}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-emerald-50 text-slate-700 text-xs font-semibold transition"
              title="Impor CSV"
            >
              <Upload className="w-4 h-4 text-emerald-600" />
              <span className="hidden lg:inline">Impor CSV</span>
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition"
              title="Ekspor CSV"
            >
              <Download className="w-4 h-4" />
              <span className="hidden lg:inline">Ekspor CSV</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {activeTab === 'accounts' && (
          <section className="space-y-6">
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
                            <span>
                              {formatIDR(paidAmt, hideBalance)} / {formatIDR(totalAmt, hideBalance)}
                            </span>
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
                      <div
                        key={exp.id}
                        className="py-3.5 flex items-center justify-between gap-3 text-xs hover:bg-slate-50/70 px-2 rounded-xl transition"
                      >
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

      {/* LAYAR KUNCI PIN & PILIH PROFIL */}
      {isLocked && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-6 my-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${
                    pendingProfile?.avatarColor || 'from-slate-700 to-slate-900'
                  } text-white flex items-center justify-center font-extrabold text-lg shadow-sm`}
                >
                  {pendingProfile ? (
                    (pendingProfile.name || 'P').slice(0, 1).toUpperCase()
                  ) : (
                    <LockIcon className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    {pendingProfile ? pendingProfile.name : 'Masuk Dompet Aksara'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {pendingProfile
                      ? 'Masukkan PIN profil untuk membuka aplikasi'
                      : 'Wajib pilih profil & masukkan PIN'}
                  </p>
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

            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                1. Pilih Profil (Wajib)
              </p>
              <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto pr-1">
                {profiles.map((prof) => {
                  const selected = prof.id === pendingProfile?.id;
                  return (
                    <div
                      key={prof.id}
                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-2xl border transition ${
                        selected
                          ? 'bg-emerald-50/80 border-emerald-400 ring-1 ring-emerald-400'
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
                        {selected && (
                          <span className="ml-auto text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                            Dipilih
                          </span>
                        )}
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
                  2. Masukkan PIN Profil (4–6 Digit)
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  disabled={!pendingProfile}
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value.replace(/\D/g, ''));
                    setPinError('');
                  }}
                  placeholder={pendingProfile ? '••••' : 'Pilih profil dulu'}
                  className={`w-full px-4 py-3 rounded-2xl border text-center font-extrabold focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    pendingProfile
                      ? 'border-slate-200 text-2xl tracking-[0.5em] text-slate-900 bg-white'
                      : 'border-slate-200 text-sm tracking-normal text-slate-400 bg-slate-100 cursor-not-allowed'
                  }`}
                />
                {pinError && (
                  <p className="text-xs font-semibold text-rose-600 mt-1.5 text-center">
                    {pinError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={!pendingProfile || pinInput.length < 4}
                className={`w-full py-3 rounded-2xl text-sm font-bold shadow-sm transition ${
                  pendingProfile && pinInput.length >= 4
                    ? 'bg-slate-900 hover:bg-slate-800 text-white'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                Masuk ke Profil
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL TAMBAH / EDIT PROFIL & PIN */}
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

      {/* MODAL TAMBAH / EDIT HUTANG & CICILAN */}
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

      {/* MODAL TAMBAH / EDIT CATATAN PENGELUARAN */}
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

      {/* MODAL TRANSFER ANTAR REKENING */}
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

      {/* MODAL UPDATE SALDO LANGSUNG */}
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
                type="button"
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

      {/* MODAL TAMBAH / EDIT REKENING & DOMPET */}
      {isAccModalOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {editingAccId ? 'Edit Rekening / Dompet' : 'Tambah Rekening / Dompet'}
              </h3>
              <button
                type="button"
                onClick={() => setIsAccModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAccount} className="space-y-4">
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

      {/* MODAL SERVER PENYIMPANAN GOOGLE DRIVE */}
      {isDriveModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Server Penyimpanan Google Drive</h3>
                <p className="text-xs text-slate-500">
                  Sinkronisasi otomatis (localStorage + Apps Script Web App)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsDriveModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-800">{driveStatusMsg}</span>
              <span className="text-slate-500">
                {driveConfig.lastSyncAt ? `Sinkron: ${driveConfig.lastSyncAt}` : 'Belum pernah sinkron'}
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  URL Web App Google Apps Script (/exec)
                </label>
                <input
                  type="url"
                  value={driveScriptInput}
                  onChange={(e) => setDriveScriptInput(e.target.value)}
                  placeholder="https://script.google.com/macros/s/AKfycb.../exec"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={driveConfig.autoSync !== false}
                  onChange={(e) =>
                    saveDriveConfigLocal({ ...driveConfig, autoSync: e.target.checked })
                  }
                  className="rounded border-slate-300 text-emerald-600"
                />
                <span>Aktifkan Sinkronisasi Otomatis saat data berubah</span>
              </label>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={testDriveConnection}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                >
                  Simpan &amp; Tes Koneksi
                </button>
                <button
                  type="button"
                  onClick={() => pushToDrive(false)}
                  className="px-3.5 py-2 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-800 text-xs font-bold"
                >
                  Simpan ke Drive Sekarang
                </button>
                <button
                  type="button"
                  onClick={() => pullFromDrive(false)}
                  className="px-3.5 py-2 rounded-xl border border-sky-300 bg-sky-50 text-sky-800 text-xs font-bold"
                >
                  Ambil Data dari Drive
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextCfg = {
                      scriptUrl: '',
                      autoSync: true,
                      lastSyncAt: '',
                      folderName: '',
                      disconnectedByUser: true,
                    };
                    saveDriveConfigLocal(nextCfg);
                    setDriveScriptInput('');
                    setDriveSyncState('local');
                    setDriveStatusMsg('Koneksi Google Drive diputus (penyimpanan lokal aktif)');
                    showToast('Koneksi Google Drive diputus.');
                  }}
                  className="px-3.5 py-2 rounded-xl border border-rose-200 text-rose-700 text-xs font-semibold"
                >
                  Putuskan
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800">Kode Google Apps Script</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(APPS_SCRIPT_CODE).catch(() => {});
                    showToast('Kode Apps Script disalin.');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-semibold"
                >
                  Salin Kode
                </button>
              </div>
              <textarea
                readOnly
                rows={5}
                value={APPS_SCRIPT_CODE}
                className="w-full p-2.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-[11px]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={exportJsonBackup}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
                >
                  Unduh JSON
                </button>
                <label className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold cursor-pointer">
                  Pulihkan JSON
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={importJsonBackup}
                    className="hidden"
                  />
                </label>
              </div>
              <button
                type="button"
                onClick={() => setIsDriveModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL IMPOR CSV */}
      {isImportCsvModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 my-8 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Impor Data CSV</h3>
                <p className="text-xs text-slate-500">
                  Mendukung format ekspor Dompet Aksara, UTF-8 BOM, teks bertanda kutip, serta pemisah koma (,) atau titik koma (;).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsImportCsvModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Area Unggah File & Unduh Template */}
            <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-5 text-center space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">
                  {csvFileName ? `File dipilih: ${csvFileName}` : 'Pilih file .csv dari perangkat Anda'}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Format tanggal: YYYY-MM-DD atau DD/MM/YYYY
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer transition">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{csvFileName ? 'Ganti File CSV' : 'Pilih File CSV'}</span>
                  <input
                    type="file"
                    accept=".csv,text/csv"
                    onChange={handleCsvFileChange}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={handleDownloadCsvTemplate}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh Template CSV</span>
                </button>
              </div>
            </div>

            {/* Pengaturan Mode & Strategi Impor */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">Mode Impor</label>
                <select
                  value={csvImportMode}
                  onChange={(e) => setCsvImportMode(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="auto">Otomatis (Format Ekspor Dompet Aksara)</option>
                  <option value="expenses">Catatan Pengeluaran (Semua Baris)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">Strategi Impor</label>
                <select
                  value={csvImportStrategy}
                  onChange={(e) => setCsvImportStrategy(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="merge">Gabungkan dengan data saat ini</option>
                  <option value="replace">Ganti data yang ada</option>
                </select>
              </div>
            </div>

            {csvImportMode === 'auto' && csvParsedData.accountSummaries.length > 0 && (
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 bg-emerald-50/70 border border-emerald-200/80 px-3.5 py-2.5 rounded-xl cursor-pointer">
                <input
                  type="checkbox"
                  checked={csvIncludeAccounts}
                  onChange={(e) => setCsvIncludeAccounts(e.target.checked)}
                  className="rounded border-slate-300 text-emerald-600"
                />
                <span>
                  Perbarui / buat <strong>{csvParsedData.accountSummaries.length} rekening &amp; saldo</strong> dari bagian Ringkasan Saldo
                </span>
              </label>
            )}

            {/* Pratinjau Data */}
            {csvRawText && (
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-800">
                    Pratinjau Data (5 baris pertama)
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[11px]">
                    {csvParsedData.previewRows.length} baris transaksi valid
                    {csvImportMode === 'auto' && csvIncludeAccounts && csvParsedData.accountSummaries.length > 0
                      ? ` • ${csvParsedData.accountSummaries.length} rekening`
                      : ''}
                  </span>
                </div>

                {csvParsedData.previewRows.length === 0 ? (
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                    Tidak ditemukan baris transaksi yang valid. Pastikan kolom Tanggal dan Nominal terisi dengan benar.
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-slate-200">
                    <table className="w-full text-left text-[11px]">
                      <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                        <tr>
                          <th className="px-3 py-2 font-bold">Tanggal</th>
                          <th className="px-3 py-2 font-bold">Jenis</th>
                          <th className="px-3 py-2 font-bold">Kategori</th>
                          <th className="px-3 py-2 font-bold">Rekening</th>
                          <th className="px-3 py-2 font-bold text-right">Nominal</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {csvParsedData.previewRows.slice(0, 5).map((row, idx) => (
                          <tr key={idx} className="bg-white">
                            <td className="px-3 py-2 whitespace-nowrap text-slate-700">
                              {formatDateID(row.date)}
                            </td>
                            <td className="px-3 py-2 whitespace-nowrap">
                              <span
                                className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                                  row.kind === 'Transfer'
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-rose-100 text-rose-700'
                                }`}
                              >
                                {row.kind}
                              </span>
                            </td>
                            <td className="px-3 py-2 text-slate-800 font-semibold truncate max-w-[140px]">
                              {row.category}
                            </td>
                            <td className="px-3 py-2 text-slate-600 truncate max-w-[130px]">
                              {row.kind === 'Transfer'
                                ? `${row.accountName || '-'} → ${row.toAccountName || '-'}`
                                : row.accountName || '-'}
                            </td>
                            <td className="px-3 py-2 text-right font-bold text-slate-900 whitespace-nowrap">
                              {formatIDR(row.amount)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsImportCsvModalOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={csvParsedData.totalValid === 0}
                onClick={handleExecuteCsvImport}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold shadow-sm transition ${
                  csvParsedData.totalValid > 0
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                Impor Sekarang
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DIALOG KONFIRMASI KUSTOM */}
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

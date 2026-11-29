import type { PricingConfig } from './types';

/**
 * Konfigurasi seksi Harga & Paket Langganan Sakuwara.
 * Nilai paket, harga, diskon, dan daftar fitur diselaraskan dengan
 * `monage-flutter/lib/core/config/subscription_plans_config.dart`.
 */
const DEFAULT_WHATSAPP_NUMBER = '6285157853354'; // Nomor WhatsApp admin Sakuwara

const FULL_ACCESS_FEATURES = [
  'Transaksi, pembukuan, dompet & tabungan tanpa batas',
  'Kategori, anggaran & rencana bulanan unlimited',
  'Tagihan rutin, manajemen aset & notes asumsi unlimited',
  'Laporan lengkap + ekspor ke Excel (.xlsx)',
  'Lampiran foto bukti struk & warna tema bebas',
  'Semua fitur pengaturan & cadangan data (.skw) aktif',
];

export const pricingConfig: PricingConfig = {
  eyebrow: 'Pilih Paket Sakuwara',
  title: 'Mulai Gratis, Upgrade Full Akses Kapan Saja',
  subtitle:
    'Tanpa Iklan • Aman & Terenkripsi. Tersedia paket Gratis terbatas dan paket Full Akses Bulanan atau Tahunan yang lebih hemat.',
  footnote: '',
  plans: [
    {
      id: 'free',
      title: 'GRATIS',
      subtitle: 'Cocok untuk mulai mencatat keuangan pribadi sehari-hari',
      accent: 'neutral',
      pricing: {
        price: 'Rp 0',
        periodText: 'Gratis Terbatas',
      },
      features: [
        'Maksimal 25 transaksi per bulan',
        '1 pembukuan, 2 dompet & 2 pos tabungan',
        'Maksimal 5 pos anggaran & kategori',
        '2 rencana bulanan per pembukuan',
        'Akses laporan lengkap (tanpa ekspor Excel)',
        'Semua fitur pengaturan & cadangan data tetap aktif',
      ],
      cta: {
        id: 'plan-free',
        label: 'Mulai Gratis',
        sublabel: 'Paket Gratis',
        href: '#unduh',
        isPlaceholder: false,
        ariaLabel: 'Mulai menggunakan paket Sakuwara Gratis',
        icon: 'arrow-right',
      },
    },
    {
      id: 'monthly',
      title: 'BULANAN',
      badge: 'FULL AKSES',
      subtitle: 'Buka seluruh fitur tanpa batas kuota setiap bulan',
      accent: 'sky',
      pricing: {
        price: 'Rp 25.000 / bln',
        periodText: 'Tagihan bulanan',
      },
      features: FULL_ACCESS_FEATURES,
      cta: {
        id: 'plan-monthly',
        label: 'Pilih Bulanan',
        sublabel: 'Paket Bulanan',
        href: '#unduh',
        isPlaceholder: false,
        ariaLabel: 'Pilih paket Sakuwara Full Akses Bulanan via WhatsApp',
        icon: 'zap',
        whatsapp: {
          nomor: DEFAULT_WHATSAPP_NUMBER,
          message:
            'Halo Admin, saya mau paket Full Akses Bulanan Sakuwara (Rp 25.000/bln). Boleh dibantu informasi cara aktivasinya?',
        },
      },
    },
    {
      id: 'yearly',
      title: 'TAHUNAN',
      badge: 'HEMAT 7% • POPULER',
      subtitle: 'Akses penuh seluruh fitur lebih hemat 1 tahun penuh',
      accent: 'emerald',
      featured: true,
      pricing: {
        price: 'Rp 280.000 / thn',
        originalPrice: 'Rp 300.000',
        discountTag: 'Hemat Rp 20rb',
        periodText: 'Setara Rp 23.333/bln • Hemat 7%',
      },
      features: FULL_ACCESS_FEATURES,
      cta: {
        id: 'plan-yearly',
        label: 'Pilih Tahunan',
        sublabel: 'Paket Tahunan',
        href: '#unduh',
        isPlaceholder: false,
        ariaLabel: 'Pilih paket Sakuwara Full Akses Tahunan via WhatsApp',
        icon: 'sparkles',
        whatsapp: {
          nomor: DEFAULT_WHATSAPP_NUMBER,
          message:
            'Halo Admin, saya mau paket Full Akses Tahunan Sakuwara (Rp 280.000/thn). Boleh dibantu informasi cara aktivasinya?',
        },
      },
    },
  ],
};

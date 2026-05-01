/**
 * Centralized Content Management
 * All text, links, and metadata for the Cafe Wonosobo landing page
 * 
 * Design Philosophy: Cinematic, moody, editorial
 * Color Palette: Deep amber, caramel brown, off-white, warm shadow tones
 * Typography: Ultra-bold condensed headlines (ALL CAPS), clean sans-serif body
 */

export const content = {
  // Navigation & Header
  header: {
    logo: "KLOPAK",
    tagline: "WONOSOBO",
    navLinks: [
      { label: "TENTANG", href: "#alwgen" },
      { label: "MENU", href: "#alwgen" },
      { label: "GALERI", href: "#alwgen" },
      { label: "KONTAK", href: "#alwgen" },
    ],
  },

  // Hero Section
  hero: {
    mainTitle: "KLOPAK",
    subtitle: "FIND YOUR SOUND",
    description: "Pengalaman kopi yang mendalam di tengah keindahan Wonosobo",
    cta: "JELAJAHI SEKARANG",
    ctaLink: "#alwgen",
    backgroundImage: "/manus-storage/hero_047a0269.png",
  },

  // About Section
  about: {
    title: "TENTANG KAMI",
    tagline: "#EDITORIAL #CRAFT",
    description:
      "Kami menghadirkan pengalaman kopi yang autentik dengan sentuhan modern. Setiap cangkir adalah karya seni yang dibuat dengan passion dan perhatian terhadap detail. Berlokasi di jantung Wonosobo, kami mengundang Anda untuk merasakan kehangatan dan kedalaman setiap tegukan.",
    highlights: [
      "Biji kopi pilihan dari perkebunan lokal",
      "Proses brewing yang teliti dan presisi",
      "Suasana yang mendukung kreativitas dan relaksasi",
    ],
    backgroundImage: "/manus-storage/about_6d1f2fc5.png",
  },

  // Menu Section
  menu: {
    title: "MENU SPESIAL",
    tagline: "#CRAFT #TASTE",
    items: [
      {
        name: "ESPRESSO SIGNATURE",
        description: "Kopi espresso murni dengan body yang kaya",
        price: "Rp 25.000",
        image: "/manus-storage/menu_1_f5a12339.png",
      },
      {
        name: "CAPPUCCINO WONOSOBO",
        description: "Perpaduan sempurna antara espresso dan susu premium",
        price: "Rp 35.000",
        image: "/manus-storage/menu_2_03c1cfdf.png",
      },
      {
        name: "COLD BREW ARTISAN",
        description: "Kopi dingin yang smooth dengan aftertaste yang kompleks",
        price: "Rp 30.000",
        image: "/manus-storage/menu_1_f5a12339.png",
      },
      {
        name: "LATTE ART PREMIUM",
        description: "Latte dengan latte art yang memukau",
        price: "Rp 40.000",
        image: "/manus-storage/menu_2_03c1cfdf.png",
      },
    ],
    ctaLink: "#alwgen",
  },

  // Gallery Section
  gallery: {
    title: "GALERI MOMEN",
    tagline: "#LIFESTYLE #MOMENTS",
    images: [
      {
        src: "/manus-storage/gallery_1_d80097dc.png",
        alt: "Suasana cafe di sore hari",
        caption: "Ambiance Hangat",
      },
      {
        src: "/manus-storage/gallery_2_30690fa6.png",
        alt: "Pengunjung bekerja di cafe",
        caption: "Ruang Kreatif",
      },
      {
        src: "/manus-storage/gallery_1_d80097dc.png",
        alt: "Detail interior cafe",
        caption: "Desain Elegan",
      },
      {
        src: "/manus-storage/gallery_2_30690fa6.png",
        alt: "Barista sedang membuat kopi",
        caption: "Craft Kopi",
      },
    ],
  },

  // Contact Section
  contact: {
    title: "HUBUNGI KAMI",
    tagline: "#CONNECT #VISIT",
    description: "Kunjungi kami dan rasakan pengalaman kopi yang tak terlupakan",
    details: {
      address: "Jl. Diponegoro No. 42, Wonosobo, Jawa Tengah",
      phone: "+62 274 123 4567",
      email: "hello@klopak.coffee",
      hours: "Senin - Minggu: 07:00 - 21:00",
    },
    socialLinks: [
      { platform: "Instagram", url: "#alwgen" },
      { platform: "Facebook", url: "#alwgen" },
      { platform: "TikTok", url: "#alwgen" },
    ],
    backgroundImage: "/manus-storage/contact_205a0713.png",
    cta: "KUNJUNGI SEKARANG",
    ctaLink: "#alwgen",
  },

  // Footer
  footer: {
    copyright: "© 2026 Klopak Coffee. Semua hak dilindungi.",
    links: [
      { label: "Kebijakan Privasi", href: "#alwgen" },
      { label: "Syarat & Ketentuan", href: "#alwgen" },
      { label: "Hubungi Kami", href: "#alwgen" },
    ],
  },

  // Metadata
  metadata: {
    title: "Klopak Coffee - Pengalaman Kopi Autentik di Wonosobo",
    description:
      "Kunjungi Klopak Coffee untuk menikmati kopi premium dengan suasana yang nyaman di Wonosobo. Biji kopi pilihan, barista profesional, dan pengalaman yang tak terlupakan.",
    keywords:
      "kopi, cafe, wonosobo, espresso, specialty coffee, kopi artisan",
  },
};

export default content;

# FoodieFinder

Aplikasi pemesanan makanan online yang memudahkan pengguna menemukan dan memesan makanan dari restoran terbaik di sekitar mereka. Dibangun dengan React, TypeScript, dan Tailwind CSS untuk memberikan pengalaman pengguna yang modern dan responsif.

## Fitur Utama

- Jelajahi restoran dan menu makanan
- Pencarian restoran berdasarkan kategori
- Keranjang belanja yang mudah digunakan
- Checkout dengan konfirmasi pesanan
- Sistem penawaran (offers)
- Informasi layanan, tentang, dan bantuan
- Antarmuka yang responsif untuk desktop dan mobile
- Notifikasi dengan Sonner Toast
- Dark mode support

## Tech Stack

- **Frontend Framework**: React 18.3
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **UI Components**: Shadcn/ui
- **Build Tool**: Vite
- **Form Management**: React Hook Form
- **Data Fetching**: TanStack React Query
- **Icons**: Lucide React

## Instalasi

### Prasyarat

- Node.js (v16 atau lebih baru)
- npm atau package manager lainnya

### Setup Awal

1. Clone repository
```bash
git clone <repository-url>
cd FoodieFinder
```

2. Install dependencies
```bash
npm install
```

## Menjalankan Aplikasi

### Development Server

Jalankan development server lokal:

```bash
npm run dev
```

Aplikasi akan tersedia di `http://localhost:8080`

### Build untuk Production

```bash
npm run build
```

### Preview Build Production

```bash
npm run preview
```

## Struktur Folder

```
src/
├── components/          # Komponen React reusable
│   ├── ui/             # Shadcn UI components
│   ├── Navbar.tsx      # Header navigasi
│   ├── Footer.tsx      # Footer
│   ├── MenuItemCard.tsx
│   ├── RestaurantCard.tsx
│   └── ...
├── pages/              # Halaman aplikasi
│   ├── Home.tsx
│   ├── Restaurant.tsx
│   ├── Cart.tsx
│   ├── Checkout.tsx
│   └── ...
├── contexts/           # React Context untuk state management
│   └── CartContext.tsx
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── data/               # Data statis (restaurants, menu)
├── assets/             # Gambar dan media
└── App.tsx            # Root component
```

## Halaman Utama

- **Home** (`/`) - Halaman utama dengan daftar restoran
- **Restaurant** (`/restaurant/:id`) - Detail restoran dan menu
- **Cart** (`/cart`) - Keranjang belanja
- **Checkout** (`/checkout`) - Proses pembayaran
- **Order Confirmation** (`/order-confirmation`) - Konfirmasi pesanan
- **Offers** (`/offers`) - Penawaran khusus
- **Services** (`/services`) - Layanan kami
- **About** (`/about`) - Tentang FoodieFinder
- **Help Center** (`/help-center`) - Pusat bantuan
- **Safety Center** (`/safety-center`) - Keamanan
- **Contact Us** (`/contact-us`) - Hubungi kami
- **Blog** (`/blog`) - Blog dan artikel

## Fitur Aplikasi

### Navbar
- Logo dan nama brand
- Menu navigasi (Desktop)
- Ikon profil pengguna
- Keranjang belanja dengan badge jumlah item

### Restaurant Card
- Menampilkan gambar restoran
- Nama dan rating
- Kategori makanan
- Link ke detail restoran

### Menu Item Card
- Gambar makanan
- Nama dan deskripsi
- Harga
- Tombol tambah ke keranjang

### Cart Context
- Manage state keranjang belanja globally
- Fungsi add, remove, update item
- Perhitungan total harga

## Scripts NPM

| Command | Deskripsi |
|---------|-----------|
| `npm run dev` | Jalankan development server |
| `npm run build` | Build aplikasi untuk production |
| `npm run build:dev` | Build dengan mode development |
| `npm run preview` | Preview build production locally |
| `npm run lint` | Jalankan ESLint untuk code quality |

## Deployment

Untuk deploy aplikasi ke production:

1. Build aplikasi
```bash
npm run build
```

2. Upload folder `dist/` ke hosting provider:
   - Vercel
   - Netlify
   - GitHub Pages
   - Atau server Anda sendiri

## Kontribusi

Untuk berkontribusi ke project ini:

1. Fork repository
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## Lisensi

Distributed under the MIT License.

## Kontak & Support

Untuk pertanyaan atau support, silakan kunjungi halaman:
- Help Center: `/help-center`
- Contact Us: `/contact-us`
- Safety Center: `/safety-center`

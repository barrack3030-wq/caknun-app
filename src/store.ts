import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

export interface PromoItem {
  id: string;
  title: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  comment: string;
  image: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  image: string;
  category: 'Makanan' | 'Interior' | 'Dapur' | 'Pelanggan';
}

export interface SiteData {
  logoText: string;
  whatsappNumber: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroBgImage: string;
  aboutText: string;
  aboutImage: string;
  address: string;
  openingHours: string;
  email: string;
  mapEmbedUrl: string;
  menuItems: MenuItem[];
  promoItems: PromoItem[];
  testimonials: TestimonialItem[];
  galleryItems: GalleryItem[];
}

interface CmsState {
  data: SiteData;
  updateData: (newData: Partial<SiteData>) => void;
}

const defaultData: SiteData = {
  logoText: 'Cak Nun',
  whatsappNumber: '6281234567890',
  heroHeadline: 'RASAKAN CITA RASA MASAKAN RUMAH',
  heroSubheadline: 'Masakan Nusantara dengan bahan berkualitas dan cita rasa autentik.',
  heroBgImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80',
  aboutText: 'Berdiri sejak tahun 2010, Warung Makan Cak Nun hadir untuk menyajikan hidangan autentik Nusantara yang menggugah selera. Kami berkomitmen untuk selalu menggunakan bahan-bahan segar berkualitas tinggi dan rempah pilihan untuk menjaga cita rasa tradisional yang kaya. Pelayanan ramah dan tempat yang nyaman menjadi prioritas kami agar setiap pelanggan merasa seperti makan di rumah sendiri.',
  aboutImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80',
  address: 'Jl. Merdeka No. 45, Jakarta Selatan',
  openingHours: 'Setiap Hari: 10:00 - 22:00 WIB',
  email: 'halo@warungcaknun.com',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.24089408665!2d106.74108846395357!3d-6.229746358368817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x100c5ea176a9110!2sJakarta%20Selatan%2C%20Kota%20Jakarta%20Selatan%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1709628000000!5m2!1sid!2sid',
  menuItems: [
    { id: '1', name: 'Ayam Bakar Madu', description: 'Ayam bakar dengan lumuran madu murni dan rempah pilihan.', price: 'Rp 25.000', image: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&q=80' },
    { id: '2', name: 'Ayam Goreng Kalasan', description: 'Ayam goreng khas Kalasan yang gurih dengan sambal terasi.', price: 'Rp 23.000', image: 'https://images.unsplash.com/photo-1626804475297-4160aae01cbb?auto=format&fit=crop&q=80' },
    { id: '3', name: 'Rendang Sapi Asli', description: 'Potongan daging sapi empuk dengan bumbu rendang kaya rasa.', price: 'Rp 35.000', image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?auto=format&fit=crop&q=80' },
    { id: '4', name: 'Soto Ayam Lamongan', description: 'Kuah soto kuning segar dengan koya gurih dan ayam suwir.', price: 'Rp 20.000', image: 'https://images.unsplash.com/photo-1572656306390-40a9fc3899f7?auto=format&fit=crop&q=80' },
    { id: '5', name: 'Nasi Goreng Spesial', description: 'Nasi goreng bumbu rempah dengan telur mata sapi dan ayam.', price: 'Rp 22.000', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80' },
    { id: '6', name: 'Sop Iga Sapi', description: 'Iga sapi empuk dalam kuah kaldu gurih dengan sayuran segar.', price: 'Rp 45.000', image: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80' },
    { id: '7', name: 'Lele Goreng Kremes', description: 'Lele segar digoreng garing dengan taburan kremes renyah.', price: 'Rp 18.000', image: 'https://images.unsplash.com/photo-1628268909376-e8c567840134?auto=format&fit=crop&q=80' },
    { id: '8', name: 'Pecel Ayam', description: 'Ayam goreng gurih disajikan dengan sayuran dan bumbu kacang.', price: 'Rp 20.000', image: 'https://images.unsplash.com/photo-1615486511484-92e172a2ba7e?auto=format&fit=crop&q=80' },
  ],
  promoItems: [
    { id: '1', title: 'Promo Paket Hemat', image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&q=80' },
    { id: '2', title: 'Promo Makan Berdua', image: 'https://images.unsplash.com/photo-1544025162-83141fccb982?auto=format&fit=crop&q=80' },
    { id: '3', title: 'Promo Paket Keluarga', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80' },
    { id: '4', title: 'Promo Catering', image: 'https://images.unsplash.com/photo-1577308856961-8e9ec50d0c67?auto=format&fit=crop&q=80' },
  ],
  testimonials: [
    { id: '1', name: 'Budi Santoso', comment: 'Rasa masakannya luar biasa, persis seperti masakan ibu di rumah. Ayam bakarnya juara!', rating: 5, image: 'https://i.pravatar.cc/150?u=1' },
    { id: '2', name: 'Siti Aminah', comment: 'Tempatnya nyaman banget buat makan siang bareng keluarga. Pelayanannya cepat dan ramah.', rating: 5, image: 'https://i.pravatar.cc/150?u=2' },
    { id: '3', name: 'Andi Pratama', comment: 'Soto ayamnya segar banget. Rekomendasi buat yang cari makan enak dan murah.', rating: 5, image: 'https://i.pravatar.cc/150?u=3' },
    { id: '4', name: 'Dewi Lestari', comment: 'Rendangnya empuk dan bumbunya meresap sempurna. Pasti akan balik lagi ke sini.', rating: 5, image: 'https://i.pravatar.cc/150?u=4' },
    { id: '5', name: 'Reza Rahadian', comment: 'Sop iga sapi sangat direkomendasikan. Dagingnya lumer di mulut!', rating: 5, image: 'https://i.pravatar.cc/150?u=5' },
    { id: '6', name: 'Maya Sari', comment: 'Promo paket hematnya sangat membantu untuk akhir bulan. Porsi tetap banyak.', rating: 5, image: 'https://i.pravatar.cc/150?u=6' },
  ],
  galleryItems: [
    { id: '1', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80', category: 'Makanan' },
    { id: '2', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80', category: 'Interior' },
    { id: '3', image: 'https://images.unsplash.com/photo-1577106263724-2c8e03bfe9cf?auto=format&fit=crop&q=80', category: 'Dapur' },
    { id: '4', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80', category: 'Pelanggan' },
    { id: '5', image: 'https://images.unsplash.com/photo-1604908177439-d81961e9389c?auto=format&fit=crop&q=80', category: 'Makanan' },
    { id: '6', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80', category: 'Interior' },
  ]
};

export const useStore = create<CmsState>()(
  persist(
    (set) => ({
      data: defaultData,
      updateData: (newData) => set((state) => ({ data: { ...state.data, ...newData } })),
    }),
    {
      name: 'caknun-cms-storage',
    }
  )
);

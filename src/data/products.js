import { productAssets } from './assets.js';

const tanjakNames = [
  'Pucuk Rebung Hitam Benang Emas',
  'Pucuk Rebung Merah Benang Emas',
  'Wajik Biru Tua Benang Perak',
  'Wajik Emas Benang Emas',
  'Wajik Merah Benang Emas',
  'Wajik Multi Warna Benang Perak'
];

const tanjakVariants = productAssets.tanjak.map((image, index) => ({
  id: `tanjak-${index + 1}`,
  name: tanjakNames[index],
  category: 'Tanjak',
  price: 200000,
  leadTime: '5 hari',
  image,
  alt: `Tanjak Yeni Songket motif ${tanjakNames[index]}`
}));

const syalVariants = productAssets.syal.map((image, index) => ({
  id: `syal-${index + 1}`,
  name: `Syal ${index + 1}`,
  category: 'Syal',
  price: 200000,
  leadTime: '5 hari',
  image,
  alt: `Syal tenun Yeni Songket pilihan ${index + 1}`
}));

const songketPriaNames = [
  'Pucuk Rebung Abu Abu Benang Emas',
  'Pucuk Rebung Emas Benang Emas',
  'Pucuk Rebung Hitam Benang Emas',
  'Pucuk Rebung Merah Benang Emas',
  'Pucuk Rebung Multi Warna Benang Emas',
  'Sikuawan Biru Benang Emas',
  'Sikuawan Hitam Benang Emas'
];

const songketPriaVariants = productAssets.songketPria.map((image, index) => ({
  id: `songket-pria-${index + 1}`,
  name: songketPriaNames[index],
  category: 'Songket pria',
  price: 700000,
  leadTime: '1 minggu',
  image,
  alt: `Songket pria Yeni Songket motif ${songketPriaNames[index]}`
}));

const setPasanganVariants = productAssets.setPasangan.map((image, index) => ({
  id: `set-pasangan-${index + 1}`,
  name: `Set Pasangan ${index + 1}`,
  category: 'Songket pasangan + selendang',
  price: 1500000,
  leadTime: '1 minggu',
  image,
  alt: `Set songket pasangan dan selendang Yeni Songket pilihan ${index + 1}`
}));

const songketWanitaNames = [
  'Emerald Malay Weaves',
  'Malay Textile Elegance',
  'Melayu Goldwoven Elegance',
  'Pesona Tenun Melayu 1',
  'Pesona Tenun Melayu 4',
  'Pesona Tenun Melayu 6'
];

const songketWanitaVariants = productAssets.songketWanita.map((image, index) => ({
  id: `songket-wanita-${index + 1}`,
  name: songketWanitaNames[index],
  category: 'Songket wanita + selendang',
  price: 1200000,
  leadTime: '1 minggu',
  image,
  alt: `Songket wanita dan selendang Yeni Songket ${songketWanitaNames[index]}`
}));

const singleProduct = ({ id, name, category, price, leadTime, image, alt }) => {
  const variant = { id, name, category, price, leadTime, image, alt };
  return { ...variant, variants: [variant] };
};

export const productGroups = [
  {
    id: 'songket-wanita-selendang',
    name: 'Songket wanita + selendang',
    category: 'Songket',
    price: 1200000,
    leadTime: '1 minggu',
    image: productAssets.songketWanitaCover,
    alt: 'Koleksi songket dan selendang wanita Yeni Songket',
    variants: songketWanitaVariants
  },
  {
    id: 'songket-pasangan-selendang',
    name: 'Songket pasangan + selendang',
    category: 'Songket',
    price: 1500000,
    leadTime: '1 minggu',
    image: productAssets.setPasanganCover,
    alt: 'Set songket pasangan dan selendang Yeni Songket',
    variants: setPasanganVariants
  },
  {
    id: 'songket-pria',
    name: 'Songket pria',
    category: 'Songket',
    price: 700000,
    leadTime: '1 minggu',
    image: productAssets.songketPriaCover,
    alt: 'Koleksi songket pria Yeni Songket',
    variants: songketPriaVariants
  },
  {
    id: 'tanjak',
    name: 'Tanjak',
    category: 'Tanjak',
    price: 200000,
    leadTime: '5 hari',
    image: productAssets.tanjakCover,
    alt: 'Koleksi motif tanjak Melayu Yeni Songket',
    variants: tanjakVariants
  },
  {
    id: 'syal',
    name: 'Syal',
    category: 'Syal',
    price: 200000,
    leadTime: '5 hari',
    image: productAssets.syalCover,
    alt: 'Koleksi Syal Melayu Yeni Songket',
    variants: syalVariants
  }
];

export const products = productGroups;
export const featuredProducts = productGroups;
export const rupiah = value => value == null ? 'Hubungi kami' : `Rp${value.toLocaleString('id-ID')}`;

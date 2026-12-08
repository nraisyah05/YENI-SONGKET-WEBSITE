const asset = (filename) => `/assets/${encodeURIComponent(filename)}`;
const folderAsset = (folder, filename) => `/assets/${encodeURIComponent(folder)}/${encodeURIComponent(filename)}`;

export const brandAssets = {
  logo: asset('logo yeni.png'),
  hero: asset('Luxurious Burgundy Gold Songket Drapery-1.png')
};

export const productAssets = {
  best: Array.from({ length: 7 }, (_, i) => asset(`best ${i + 1}.jpg`)),
  songket: Array.from({ length: 10 }, (_, i) => asset(`songket ${i + 1}.jpg`)),
  tanjakCover: folderAsset('tanjak', 'cover.png'),
  tanjak: [
    'pucuk rebung hitam benang emas.png',
    'pucuk rebung merah benang emas.png',
    'wajik biru tua benang perak.png',
    'wajik emas benang emas.png',
    'wajik merah benang emas.png',
    'wajik multi warna benang perak.png'
  ].map(filename => folderAsset('tanjak', filename)),
  syalCover: folderAsset('syal', 'cover.png'),
  syal: Array.from({ length: 6 }, (_, i) => folderAsset('syal', `syal ${i + 1}.png`)),
  songketPriaCover: folderAsset('songket-pria', 'cover.png'),
  songketPria: [
    'pucuk rebung abu abu benang emas.png',
    'pucuk rebung emas benang emas.png',
    'pucuk rebung hitam benang emas.png',
    'pucuk rebung merah benang emas.png',
    'pucuk rebung multi warna benang emas.png',
    'sikuawan biru benang emas.png',
    'sikuawan hitam benang emas.png'
  ].map(filename => folderAsset('songket-pria', filename)),
  songketWanitaCover: folderAsset('songket-wanita', 'cover.png'),
  songketWanita: [
    'Yeni Songket_ Emerald Malay Weaves-2.png',
    'Yeni Songket_ Malay Textile Elegance-5.png',
    'Yeni Songket_ Melayu Goldwoven Elegance-3.png',
    'Yeni Songket_ Pesona Tenun Melayu-1.png',
    'Yeni Songket_ Pesona Tenun Melayu-4.png',
    'Yeni Songket_ Pesona Tenun Melayu-6.png'
  ].map(filename => folderAsset('songket-wanita', filename)),
  setPasanganCover: folderAsset('set-pasangan', 'set-pasangan-3.png'),
  setPasangan: Array.from({ length: 6 }, (_, i) => folderAsset('set-pasangan', `set-pasangan-${i + 1}.png`)),
  sets: Array.from({ length: 4 }, (_, i) => asset(`set ${i + 1}.jpg`)),
  selendang: asset('Foto Kain 1.jpg')
};

export const galleryAssets = {
  kain: [asset('Foto Kain 1.jpg')],
  tanjak: ['Foto Tanjak 1.jpg', 'Foto Tanjak 3.jpg', 'Foto Tanjak 4.jpg', 'Foto Tanjak 5.jpg', 'Foto Tanjak 6.jpg'].map(asset),
  story: Array.from({ length: 6 }, (_, i) => asset(`sesi${i + 1}.jpg`)),
  weaving: asset('RUID3ffaaecdf1eb4acbb1cbb75ec7ed4f2a.jpg'),
  testimonial: asset('Opulent Maroon Songket Still Life-1.png')
};

export const imagePresentation = {
  logo: { objectFit: 'contain', objectPosition: 'center' },
  hero: { objectFit: 'cover', objectPosition: 'center 45%' },
  portrait: { objectFit: 'cover', objectPosition: 'center 35%' },
  textile: { objectFit: 'cover', objectPosition: 'center' }
};

export { asset };

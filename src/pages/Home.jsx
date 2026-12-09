import { useState } from 'react';
import { ArrowUpRight, HandHeart, Gem, Shapes, MessageCircle } from 'lucide-react';
import { featuredProducts } from '../data/products.js';
import { contactUrls, whatsappLink } from '../data/contact.js';
import { brandAssets, galleryAssets } from '../data/assets.js';
import ProductCard from '../components/ProductCard.jsx';
import BrandSocialLinks from '../components/BrandSocialLinks.jsx';
import GallerySlider from '../components/GallerySlider.jsx';
import ProductDetailModal from '../components/ProductDetailModal.jsx';

const strengths = [
  [HandHeart, 'Karya dengan tangan', 'Kerajinan tenun Melayu dari Pekanbaru, Riau.'],
  [Gem, 'Warisan Melayu', 'Membawa pesona tenun Melayu dalam setiap koleksi.'],
  [Shapes, 'Pilihan beragam', 'Songket, tanjak, selendang, dan syal.'],
  [MessageCircle, 'Pesan langsung', 'Tanyakan koleksi dan pemesanan langsung melalui WhatsApp.']
];

function OrderForm() {
  const [sent, setSent] = useState(false);
  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = `Halo Yeni Songket, saya ingin bertanya tentang pemesanan.\nNama: ${form.get('name')}\nJenis produk: ${form.get('product')}\nJumlah pesanan: ${form.get('quantity')}\nKebutuhan: ${form.get('needs') || '-'}`;
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
    setSent(true);
  }
  return <form className="order-form" onSubmit={submit}>
    <label>Nama<input name="name" placeholder="Nama Anda" autoComplete="name" required/></label>
    <label>Jenis produk<select name="product" required defaultValue=""><option value="" disabled>Pilih jenis produk</option><option>Songket</option><option>Tanjak</option><option>Set Tanjak + Songket</option><option>Selendang</option><option>Syal</option></select></label>
    <label>Jumlah pesanan<input name="quantity" type="number" min="1" step="1" placeholder="Jumlah" required/></label>
    <label>Kebutuhan<textarea name="needs" rows="2" placeholder="Ceritakan kebutuhan Anda"/></label>
    <div className="form-actions"><button className="button button-green" type="submit">Lanjutkan ke WhatsApp <ArrowUpRight size={15}/></button>{sent&&<span role="status">Pesan WhatsApp siap dilanjutkan.</span>}</div>
  </form>;
}

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  return <>
    <div className="home-hero-stage" id="beranda">
      <section className="hero home-hero restored-hero" style={{backgroundImage:`url("${brandAssets.hero}")`}}>
        <div className="hero-overlay"/>
        <div className="hero-content"><span className="eyebrow light">Pekanbaru · Riau</span><h1>YENI SONGKET</h1><h2 className="hero-subtitle">Pesona Tenun Melayu</h2><p>Keindahan tenun tradisional Melayu, karya handmade penuh makna.</p><div className="hero-actions"><a className="button button-cream" href="#produk">Lihat Koleksi <ArrowUpRight size={15}/></a><a className="button button-gold" href={whatsappLink()} target="_blank" rel="noopener noreferrer">Hubungi Kami <ArrowUpRight size={15}/></a></div></div>
      </section>
      <div className="hero-feature-cards" aria-label="Keunggulan Yeni Songket"><article><HandHeart size={22}/><h3>Karya Handmade</h3></article><article><Shapes size={22}/><h3>Motif Eksklusif</h3></article><article><Gem size={22}/><h3>Kualitas Premium</h3></article></div>
    </div>

    <section id="tentang" className="home-about section-pad"><div className="center-heading"><span className="eyebrow">Mengenal Yeni Songket</span><h2>Tentang <em>kami</em></h2><p>Kerajinan tenun Melayu dari Pekanbaru, Riau, yang dijaga melalui karya dan ketekunan.</p></div><div className="about-side-by-side"><div className="section-photo about-weaving-photo"><img src={galleryAssets.weaving} alt="Ibu Yeni menenun menggunakan alat tenun tradisional" loading="lazy"/><span>Pesona tenun Melayu</span></div><div className="strength-grid">{strengths.map(([Icon,title,copy],i)=><article className="strength" key={title}><div className="strength-icon"><Icon size={20}/></div><div><span className="strength-number">0{i+1}</span><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></section>

    <GallerySlider />

    <section id="produk" className="home-products section-pad"><div className="section-heading"><div><span className="eyebrow">Koleksi</span><h2>Produk <em>unggulan</em></h2></div></div><div className="product-grid home-product-grid">{featuredProducts.map(p=><ProductCard key={p.id} product={p} onSelect={setSelectedProduct}/>)}</div></section>

    <section id="testimoni" className="testimonials section-pad"><div className="testimonial-photo"><img src={galleryAssets.testimonial} alt="Songket, tanjak, dan ornamen Melayu bernuansa maroon dan emas" loading="lazy"/><div className="center-heading"><span className="eyebrow light">Cerita pelanggan</span><h2>Testimoni <em>pelanggan</em></h2></div></div><div className="testimonial-grid">{[
      ['Motif songketnya indah dan detailnya terlihat menarik.', 'Pelanggan 01 · Contoh'],
      ['Pilihan tanjaknya beragam untuk melengkapi busana Melayu.', 'Pelanggan 02 · Contoh'],
      ['Tenun Melayu yang cantik untuk momen istimewa.', 'Pelanggan 03 · Contoh']
    ].map(([quote, name], index)=><article className="testimonial" key={index}><div className="testimonial-top"><span className="testimonial-mark">YS</span><span className="eyebrow">Contoh ulasan</span></div><p>“{quote}”</p><small>{name}</small></article>)}</div></section>

    <section id="hubungi" className="home-contact section-pad"><div className="center-heading"><span className="eyebrow">Pemesanan & pertanyaan</span><h2>Hubungi <em>kami</em></h2><p>Isi formulir singkat untuk menyiapkan pesan WhatsApp kepada Yeni Songket.</p></div><div className="home-contact-grid"><OrderForm/></div></section>

    <section className="location-social section-pad"><div className="location-map"><div className="location-map-frame"><iframe src="https://www.google.com/maps?q=0.5220237%2C101.4022903&z=15&output=embed" title="Peta lokasi Yeni Songket di Pekanbaru" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"/></div><a className="location-map-link" href={contactUrls.maps} target="_blank" rel="noopener noreferrer">Buka di Google Maps <ArrowUpRight size={15}/></a></div><div className="social-info"><span className="eyebrow">Yeni Songket · Riau</span><h2>Terhubung<br/>dengan <em>kami</em></h2><p>Ikuti perjalanan Yeni Songket dan temukan karya tenun Melayu melalui media sosial kami.</p><BrandSocialLinks className="social-platforms"/><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-link">WhatsApp Yeni Songket <ArrowUpRight size={14}/></a></div></section>
    {selectedProduct && <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)}/>}
  </>;
}

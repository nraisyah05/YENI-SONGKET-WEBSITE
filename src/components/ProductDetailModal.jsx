import { useEffect, useState } from 'react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { rupiah } from '../data/products.js';
import { whatsappLink } from '../data/contact.js';

export default function ProductDetailModal({ product, onClose }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const variants = product?.variants?.length ? product.variants : [product];
  const selected = variants[selectedIndex] || variants[0];

  useEffect(() => {
    setSelectedIndex(0);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = event => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product.id, onClose]);

  if (!product) return null;

  const price = selected.price;
  const leadTime = selected.leadTime || product.leadTime;
  const message = `Halo Yeni Songket, saya ingin memesan ${product.name}.\nVariasi: ${selected.name}\nHarga: ${price == null ? 'Mohon informasi harga' : rupiah(price)}\nWaktu pengerjaan: ${leadTime}`;

  return <div className="product-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
      <button className="product-modal-close" type="button" onClick={onClose} aria-label="Tutup detail produk"><X size={20}/></button>
      <div className="product-modal-main-photo"><img src={selected.image} alt={selected.alt || selected.name}/></div>
      <div className="product-modal-info">
        <span className="eyebrow">{product.category} · Yeni Songket</span>
        <h2 id="product-modal-title">{product.name}</h2>
        <p className="product-modal-variant-name">{selected.name}</p>
        <strong className="product-modal-price">{rupiah(price)}</strong>
        <p className="product-modal-lead-time">Waktu pengerjaan: {leadTime}</p>
        {variants.length > 1 && <div className="product-variant-area"><div className="product-variant-heading"><b>Pilihan motif</b><span>{variants.length} pilihan</span></div><div className="product-variant-list">
          {variants.map((variant, index) => <button type="button" key={variant.id} className={`product-variant${selectedIndex === index ? ' selected' : ''}`} onClick={() => setSelectedIndex(index)} aria-pressed={selectedIndex === index}>
            <img src={variant.image} alt="" loading="lazy"/><span>{variant.name}</span>
          </button>)}
        </div></div>}
        <a className="button button-green product-modal-order" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/> Pesan Sekarang <ArrowUpRight size={16}/></a>
      </div>
    </section>
  </div>;
}

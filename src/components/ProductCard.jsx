import { ArrowUpRight } from 'lucide-react';
import { rupiah } from '../data/products.js';

export default function ProductCard({ product, onSelect }) {
  return <article className="product-card">
    <button className="product-card-select" type="button" onClick={() => onSelect?.(product)} aria-label={`Lihat pilihan ${product.name}`}>
      <span className="product-photo"><img src={product.image} alt={product.alt || `Foto ${product.name} Yeni Songket`} style={{ objectPosition: product.objectPosition || 'center' }} loading="lazy"/><span className="photo-arrow"><ArrowUpRight size={18}/></span></span>
      <span className="product-meta"><span>{product.category}</span><span>{rupiah(product.price)}</span></span>
      <span className="product-name">{product.name}</span>
      <span className="product-lead-time">Waktu pengerjaan: {product.leadTime}</span>
      <span className="product-card-actions"><span>Pilih motif & detail</span><span>Lihat produk <ArrowUpRight size={14}/></span></span>
    </button>
  </article>;
}

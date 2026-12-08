import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { contactUrls, socialLinks, whatsappLink } from '../data/contact.js';
import { brandAssets } from '../data/assets.js';
import BrandSocialLinks from './BrandSocialLinks.jsx';

export default function Footer() {
  return <footer className="footer"><div className="footer-main">
    <div><Link to="/#beranda" className="footer-brand"><img src={brandAssets.logo} alt="Logo Yeni Songket"/><span>Pesona Tenun Melayu · Pekanbaru, Riau</span></Link></div>
    <div><h4>Navigasi</h4><a href="/#beranda">Beranda</a><a href="/#tentang">Tentang kami</a><a href="/#galeri">Galeri</a><a href="/#produk">Produk</a><a href="/#testimoni">Testimoni</a></div>
    <div><h4>Hubungi kami</h4><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={14}/></a><a href={socialLinks[0].href} target="_blank" rel="noopener noreferrer">Instagram {socialLinks[0].username} <ArrowUpRight size={14}/></a><a href={contactUrls.maps} target="_blank" rel="noopener noreferrer"><MapPin size={14}/> Lihat lokasi</a><BrandSocialLinks className="footer-socials"/></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Yeni Songket</span><span>Warisan tenun Melayu dari Riau.</span></div></footer>;
}

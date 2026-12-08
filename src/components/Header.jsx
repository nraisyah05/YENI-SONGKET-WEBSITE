import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { brandAssets } from '../data/assets.js';

const links = [['Beranda', '/#beranda'], ['Tentang Kami', '/#tentang'], ['Galeri', '/#galeri'], ['Produk', '/#produk'], ['Testimoni', '/#testimoni'], ['Hubungi Kami', '/#hubungi']];

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="nav-wrap">
    <Link to="/#beranda" className="brand" onClick={() => setOpen(false)}><img className="brand-logo" src={brandAssets.logo} alt="Logo Yeni Songket"/><span><b>Yeni Songket</b><small>Pekanbaru · Riau</small></span></Link>
    <button className="menu-toggle" aria-label={open ? 'Tutup navigasi' : 'Buka navigasi'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'}>{links.map(([label, path]) => <a key={path} href={path} onClick={() => setOpen(false)}>{label}</a>)}</nav>
  </div></header>;
}

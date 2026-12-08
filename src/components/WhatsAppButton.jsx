import BrandIcon from './BrandIcon.jsx';
import { whatsappLink } from '../data/contact.js';

export default function WhatsAppButton() {
  return <a className="floating-whatsapp" href={whatsappLink('Halo Yeni Songket, saya ingin bertanya tentang koleksi.')} target="_blank" rel="noopener noreferrer" aria-label="Hubungi Yeni Songket melalui WhatsApp">
    <BrandIcon network="whatsapp"/><span>WhatsApp</span>
  </a>;
}

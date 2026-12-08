import { ArrowUpRight, MapPin } from 'lucide-react';
import BrandIcon from './BrandIcon.jsx';
import BrandSocialLinks from './BrandSocialLinks.jsx';
import { contactUrls, whatsappDisplay, whatsappLink } from '../data/contact.js';

export default function ContactChannels({ className = '' }) {
  return <div className={`contact-channels ${className}`.trim()}>
    <a className="contact-channel contact-channel-whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
      <BrandIcon network="whatsapp"/><span><small>WhatsApp</small>{whatsappDisplay}</span><ArrowUpRight size={15}/>
    </a>
    <div className="contact-channel-social"><small>Media sosial</small><BrandSocialLinks showNames/></div>
    <a className="contact-channel contact-channel-location" href={contactUrls.maps} target="_blank" rel="noopener noreferrer">
      <MapPin size={18}/><span><small>Lokasi</small>Buka titik lokasi di Google Maps</span><ArrowUpRight size={15}/>
    </a>
  </div>;
}

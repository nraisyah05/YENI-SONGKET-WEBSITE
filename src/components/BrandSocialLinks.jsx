import BrandIcon from './BrandIcon.jsx';
import { contactUrls, socialLinks, whatsappLink } from '../data/contact.js';

const links = [
  { network: 'instagram', name: 'Instagram', href: contactUrls.instagram, username: socialLinks[0].username },
  { network: 'facebook', name: 'Facebook', href: contactUrls.facebook },
  { network: 'tiktok', name: 'TikTok', href: contactUrls.tiktok, username: socialLinks[2].username },
  { network: 'whatsapp', name: 'WhatsApp', href: whatsappLink() }
];

export default function BrandSocialLinks({ className = '', showNames = false }) {
  return <div className={`brand-social-links ${className}`.trim()}>
    {links.map(({ network, name, href, username }) => <a
      key={network}
      className={`brand-social brand-social-${network}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name}${username ? ` ${username}` : ''} Yeni Songket`}
      title={name}
    ><BrandIcon network={network}/>{showNames && <span>{username || name}</span>}</a>)}
  </div>;
}

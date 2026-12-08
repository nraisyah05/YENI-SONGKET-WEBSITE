import { faFacebookF, faInstagram, faTiktok, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

const brandIcons = { instagram: faInstagram, facebook: faFacebookF, tiktok: faTiktok, whatsapp: faWhatsapp };

export default function BrandIcon({ network, className = '' }) {
  const icon = brandIcons[network];
  if (!icon) return null;
  const [width, height, , , paths] = icon.icon;
  return <svg className={`brand-icon brand-icon-${network} ${className}`.trim()} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
    {(Array.isArray(paths) ? paths : [paths]).map((path, index) => <path key={index} fill="currentColor" d={path}/>) }
  </svg>;
}

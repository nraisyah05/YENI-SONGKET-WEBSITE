import { ArrowUpRight } from 'lucide-react';
import PageIntro from '../components/PageIntro.jsx';
import ContactChannels from '../components/ContactChannels.jsx';
import { whatsappLink } from '../data/contact.js';

export default function Contact(){return <><PageIntro eyebrow="Kontak · Yeni Songket" title={<>Mari berbincang<br/><em>tentang tenun.</em></>} description="Informasi pemesanan dan kanal resmi Yeni Songket." showImage={false}/><section className="contact-page section-pad"><div className="contact-info"><span className="eyebrow">Pemesanan dan informasi</span><h2>Hubungi <em>kami.</em></h2><p>Untuk bertanya tentang koleksi, pemesanan, dan lokasi Yeni Songket, silakan gunakan kanal resmi berikut.</p><ContactChannels/><a className="button button-green" href={whatsappLink('Halo Yeni Songket, saya ingin bertanya tentang koleksi dan pemesanan.')} target="_blank" rel="noopener noreferrer">Mulai percakapan WhatsApp <ArrowUpRight size={16}/></a></div></section></>}

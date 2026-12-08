import { useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import PageIntro from '../components/PageIntro.jsx';
import { galleryAssets, productAssets } from '../data/assets.js';

const entries = [
  ...productAssets.best.map((src,i)=>({src,tag:'Tanjak pilihan',title:`Tanjak ${String(i+1).padStart(2,'0')}`,alt:`Foto tanjak Yeni Songket ${i+1}`})),
  ...galleryAssets.kain.map((src,i)=>({src,tag:'Kain',title:`Foto kain ${i+1}`,alt:'Foto kain tenun Yeni Songket'})),
  ...galleryAssets.tanjak.map((src,i)=>({src,tag:'Tanjak',title:`Dokumentasi tanjak ${i+1}`,alt:`Dokumentasi tanjak Yeni Songket ${i+1}`})),
  ...galleryAssets.story.map((src,i)=>({src,tag:'Dokumentasi',title:`Sesi ${i+1}`,alt:`Dokumentasi Yeni Songket sesi ${i+1}`}))
];

export default function Gallery(){const [selected,setSelected]=useState(null);return <><PageIntro eyebrow="Galeri Yeni Songket" title={<>Kisah di balik<br/><em>setiap helai.</em></>} description="Foto karya dan dokumentasi Yeni Songket." image={galleryAssets.kain[0]} imageAlt="Foto kain songket Yeni Songket"/><section className="gallery-page section-pad"><div className="gallery-grid">{entries.map((entry,i)=><button className={`gallery-item gallery-item-${(i%6)+1}`} key={entry.src+entry.title} onClick={()=>setSelected(entry)}><img src={entry.src} alt={entry.alt} loading="lazy"/><span className="gallery-caption"><span>{entry.tag}</span><b>{entry.title}</b></span><ArrowUpRight className="gallery-open" size={18}/></button>)}</div></section>{selected&&<div className="lightbox" role="dialog" aria-modal="true" onClick={()=>setSelected(null)}><button className="lightbox-close" aria-label="Tutup"><X/></button><img src={selected.src} alt={selected.alt}/><span>{selected.title}</span></div>}</>}

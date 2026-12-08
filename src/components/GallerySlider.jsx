import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { galleryAssets } from '../data/assets.js';

export default function GallerySlider() {
  const trackRef = useRef(null);
  const dragRef = useRef(null);
  const [perView, setPerView] = useState(3);
  const [page, setPage] = useState(0);
  const [dragging, setDragging] = useState(false);
  const photos = useMemo(() => [
    ...galleryAssets.story.map((src, index) => ({ src, alt: `Dokumentasi Yeni Songket sesi ${index + 1}`, label: 'Dokumentasi' })),
    { src: galleryAssets.kain[0], alt: 'Detail kain tenun Melayu Yeni Songket', label: 'Detail tenun' },
    ...galleryAssets.tanjak.slice(0, 3).map((src, index) => ({ src, alt: `Koleksi tanjak Yeni Songket ${index + 1}`, label: 'Koleksi tanjak' }))
  ], []);
  const pageCount = Math.ceil(photos.length / perView);

  useEffect(() => {
    const update = () => setPerView(window.innerWidth <= 640 ? 1 : window.innerWidth <= 900 ? 2 : 3);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  function move(direction) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: track.clientWidth * direction, behavior: 'smooth' });
  }

  function onScroll() {
    const track = trackRef.current;
    if (!track) return;
    setPage(Math.min(pageCount - 1, Math.round(track.scrollLeft / track.clientWidth)));
  }

  function startDrag(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragRef.current = { x: event.clientX, scroll: trackRef.current.scrollLeft };
    setDragging(true);
    trackRef.current.setPointerCapture(event.pointerId);
  }

  function drag(event) {
    if (!dragRef.current) return;
    trackRef.current.scrollLeft = dragRef.current.scroll - (event.clientX - dragRef.current.x);
  }

  function stopDrag() {
    dragRef.current = null;
    setDragging(false);
  }

  function goToPage(index) {
    trackRef.current?.scrollTo({ left: trackRef.current.clientWidth * index, behavior: 'smooth' });
  }

  return <section id="galeri" className="home-gallery" aria-labelledby="home-gallery-title">
    <div className="home-gallery-inner">
      <div className="gallery-heading-row">
        <div><span className="eyebrow">Kisah di balik karya</span><h2 id="home-gallery-title">Galeri <em>Yeni Songket</em></h2><p>Cerita di balik setiap helai tenun Melayu.</p></div>
        <div className="gallery-controls"><button type="button" aria-label="Foto sebelumnya" onClick={() => move(-1)} disabled={page === 0}><ArrowLeft size={18}/></button><button type="button" aria-label="Foto berikutnya" onClick={() => move(1)} disabled={page >= pageCount - 1}><ArrowRight size={18}/></button></div>
      </div>
      <div className={`gallery-slider-track${dragging ? ' is-dragging' : ''}`} ref={trackRef} onScroll={onScroll} onPointerDown={startDrag} onPointerMove={drag} onPointerUp={stopDrag} onPointerCancel={stopDrag}>
        {photos.map((photo, index) => <figure className="gallery-slide" key={`${photo.src}-${index}`}><img src={photo.src} alt={photo.alt} loading="lazy" draggable="false"/><figcaption><span>{photo.label}</span><b>{String(index + 1).padStart(2, '0')}</b></figcaption></figure>)}
      </div>
      <div className="gallery-pagination" role="group" aria-label="Pilih halaman galeri">{Array.from({ length: pageCount }, (_, index) => <button type="button" key={index} onClick={() => goToPage(index)} aria-label={`Tampilkan foto galeri ${index + 1}`} aria-current={page === index ? 'true' : undefined} className={page === index ? 'active' : ''}/>)}</div>
    </div>
  </section>;
}

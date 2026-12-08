import { galleryAssets, imagePresentation } from '../data/assets.js';

export default function PageIntro({eyebrow,title,description,image=galleryAssets.story[5],imageAlt='Dokumentasi Yeni Songket',showImage=true}){return <section className={`page-intro${showImage?'':' page-intro-no-image'}`}>{showImage&&<><img className="page-intro-image" src={image} alt={imageAlt} style={imagePresentation.hero}/><div className="page-intro-shade"/></>}<div className="page-intro-content"><span className="eyebrow light">{eyebrow}</span><h1>{title}</h1>{description&&<p>{description}</p>}</div></section>}

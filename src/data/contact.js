export const contactUrls = {
  whatsapp: 'https://wa.me/6282283307900',
  instagram: 'https://www.instagram.com/songketyeni/',
  facebook: 'https://www.facebook.com/share/1ECyLTosKN/',
  tiktok: 'https://www.tiktok.com/@yeni.songket',
  maps: 'https://maps.app.goo.gl/wnGU22bADng9eKz88?g_st=ac'
};
export const whatsappDisplay = '+62 822-8330-7900';

export const whatsappLink = (message) => {
  const url = new URL(contactUrls.whatsapp);
  if (message) url.searchParams.set('text', message);
  return url.toString();
};

export const socialLinks = [
  { name: 'Instagram', username: '@songketyeni', href: contactUrls.instagram },
  { name: 'Facebook', href: contactUrls.facebook },
  { name: 'TikTok', username: '@yeni.songket', href: contactUrls.tiktok }
];

// Update SITE_URL once the official domain is confirmed (used for canonical + og:url).
export const SITE_URL = ''

export const BUSINESS = {
  name: 'ACHYUT MEDIA',
  tagline: 'Your Imagination, Our Creation.',
  founder: 'Hrishabh Solanki',
  founderTitle: 'Founder & Creative Mentor',
  addressLines: ['Chaitanya Plaza, Singhana Road,', 'Manawar, Madhya Pradesh 454446, India.'],
  phone: '+91 7000757951',
  phoneHref: 'tel:+917000757951',

  phone2: '+91 9630619230',
  phone2Href: 'tel:+919630619230',

  whatsapp: '+91 7000757951',
  whatsappNumber: '917000757951',
  whatsappHref: 'https://wa.me/917000757951',
  
  email: 'achyutmedia27@gmail.com',
  instagram: '@achyut.media',
  instagramUrl: 'https://www.instagram.com/achyut.media/',
  mapsUrl: 'https://maps.app.goo.gl/nTAfpmoo36v4n7v86',
  hours: [
    ['Monday – Saturday', '10:00 AM – 9:00 PM'],
    ['Sunday', 'Closed'],
  ],
}

export const waLink = (text) =>
  `${BUSINESS.whatsappHref}?text=${encodeURIComponent(text)}`

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/contact', label: 'Contact' },
]

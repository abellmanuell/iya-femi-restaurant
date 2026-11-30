// Central place for brand + contact details.
// TODO: replace the placeholder phone, email, address and hours with real values.
export const site = {
  name: 'Iya Femi Restaurant',
  shortName: 'Iya Femi',
  tagline: 'Home-style Nigerian meals, cooked with love.',
  phone: '+234 000 000 0000', // placeholder
  email: 'hello@iyafemirestaurant.com', // placeholder
  address: 'Lagos, Nigeria', // placeholder
  hours: [
    { days: 'Mon – Sat', time: '8:00 AM – 9:00 PM' }, // placeholder
    { days: 'Sunday', time: '12:00 PM – 8:00 PM' }, // placeholder
  ],
  foodrive: {
    web: 'https://myfoodrive.com',
    appStore: 'https://apps.apple.com/ng/app/foodrive-food-delivery/id6829922756',
    playStore: 'https://play.google.com/store/apps/details?id=com.foodrive.app.customer',
  },
  socials: {
    instagram: 'https://www.instagram.com/iyafemirestaurant',
    tiktok: 'https://www.tiktok.com/@iyafemirestaurant',
  },
} as const

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const

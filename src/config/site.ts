// Central place for brand + contact details.
// TODO: replace the placeholder phone, email and Mon–Sat hours with real values.
export const site = {
  name: 'Iya Femi Restaurant',
  shortName: 'Iya Femi',
  tagline: 'Home-style Nigerian meals, cooked with love.',
  phone: '+234 000 000 0000', // placeholder
  // Set to false once `phone` is the real number, so it is shared with Google (structured data).
  phoneIsPlaceholder: true,
  email: 'hello@iyafemirestaurant.com', // placeholder
  address: 'Niger, Nigeria',
  hours: [
    { days: 'Mon – Sat', time: '8:00 AM – 9:00 PM' }, // placeholder
    { days: 'Sunday', time: 'Closed' },
  ],
  // Machine-readable version of `hours` for Google (24h times). Keep in sync with `hours` above.
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '21:00',
    },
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
  { to: '/feedback', label: 'Feedback' },
  { to: '/contact', label: 'Contact' },
] as const

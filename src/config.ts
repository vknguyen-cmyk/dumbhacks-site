// The one place to edit event facts and links. Everything else reads from here.
export const site = {
  // Registration form. Every Apply button on the site uses it.
  formUrl: 'https://forms.gle/QMj9ULU5kGzzp5wm6',
  // When the event starts, i.e. check-in opens (Vietnam time). Drives the countdown in the hero.
  // The written date is `hero.eventStart` in src/i18n/*.json: change both together.
  eventStart: '2027-01-15T09:00:00+07:00',
  // Google Maps search for the venue, used by the map link under Where in the hero.
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=To%C3%A0%20nh%C3%A0%20L%C3%AA%20%C4%90%C3%ACnh%2C%2011%20Bis%20Nguy%E1%BB%85n%20Gia%20Thi%E1%BB%81u%2C%20H%E1%BB%93%20Ch%C3%AD%20Minh',
  email: 'vk@dumbhacks.org',
  // Contact phone: `display` is what people see, `tel` is the number the link dials (no spaces, no leading 0 after +84).
  phone: { display: '+84 79 565 3939', tel: '+84795653939' },
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/dumb.hacks/' },
    { label: 'Facebook', href: 'https://www.facebook.com/dumbhacks/' },
    { label: 'TikTok', href: '#' }, // TODO
  ],
};

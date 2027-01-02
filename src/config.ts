// The one place to edit event facts and links. Everything else reads from here.
export const site = {
  // Registration form. Every Apply button on the site uses it.
  formUrl: 'https://forms.gle/QMj9ULU5kGzzp5wm6',
  // false: every Apply button turns into a grey "closed" label and the hero says applications are closed.
  // true: the buttons link to the form again.
  applicationsOpen: false,
  // When the event starts, i.e. check-in opens (Vietnam time). Drives the countdown in the hero.
  // The written date is `hero.eventStart` in src/i18n/*.json: change both together.
  eventStart: '2027-01-15T09:00:00+07:00',
  email: 'vk@dumbhacks.org',
  // Contact phone: `display` is what people see, `tel` is the number the link dials (no spaces, no leading 0 after +84).
  phone: { display: '+84 79 565 3939', tel: '+84795653939' },
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/dumb.hacks/' },
    { label: 'Facebook', href: 'https://www.facebook.com/dumbhacks/' },
    { label: 'TikTok', href: '#' }, // TODO: add the link; hidden in the footer while it is '#'
  ],
};

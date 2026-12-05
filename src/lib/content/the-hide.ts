/**
 * Content for The Hide page, from The Hide's own website (hidecafe.co.uk,
 * December 2026) and "The Hide Website Brief" (Sept 2026).
 */

export const hide = {
  name: "The Hide by Squab",
  eyebrow: "Coffee • Food • Community",
  headline: "Tucked away. Worth finding.",
  intro:
    "An independent café at Squab Hall Farm near Leamington Spa, serving freshly made breakfasts and lunches, homemade cakes and great coffee.",
  intro2:
    "Come for a quick coffee, stay for lunch, meet a friend, catch up on work or simply find a quiet corner for a while. However you arrive, you’ll find a genuine welcome.",

  address: ["Squab Hall Farm", "Harbury Lane", "Leamington Spa", "CV33 9QB"],
  directions: "A few minutes from Junction 14 of the M40, with free parking on site.",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Hide+Squab+Hall+Farm+Harbury+Lane+Leamington+Spa+CV33+9QB",
  email: "thehide@squab.co.uk",
  phone: "07939 411269",
  website: "https://www.hidecafe.co.uk/",
  menusUrl: "https://www.hidecafe.co.uk/menus",
  giftCardUrl: "https://app.squareup.com/gift/ML82XRBADRPYZ/order",
  instagram: { handle: "@thehide_bysquab", url: "https://www.instagram.com/thehide_bysquab/" },

  hours: [
    { when: "Monday–Friday", time: "8.30am–3pm" },
    { when: "Saturday", time: "9am–1pm" },
    { when: "Sunday", time: "Closed" },
  ],

  pillars: [
    {
      title: "Wholesome & fresh",
      body: "Breakfasts, lunches, lighter choices, homemade cakes and everyday favourites — freshly prepared and made to be enjoyed.",
    },
    {
      title: "Proud to buy British",
      body: "We choose British and independent suppliers wherever we can, from farm-fresh Warwickshire milk to preserves made in Bristol and soft drinks with Cornish roots.",
    },
    {
      title: "A genuine welcome",
      body: "On your own, with friends, meeting a client, walking in from the Squab site or visiting from the local community — there’s a place for you here.",
    },
  ],

  story: [
    "The Evans family has farmed at Squab Hall since 1933. The farm has changed a lot over the years, and The Hide has been created to serve the local community. Whether you’re an existing Squab customer, live nearby or are just passing, you’re always welcome.",
  ],

  storyParts: [
    {
      title: "The Café",
      body: "The Hide itself is built from two converted 20ft containers. What could have remained purely functional has become a warm, individual café with its own personality: proof that useful spaces can have a second life.",
    },
    {
      title: "The Hideaway",
      body: "Just behind the café, The Hideaway has been created with reclaimed materials to give it a relaxed, slightly unexpected feel. It’s designed for gathering: celebrations, charity mornings, clubs, workshops, private events and occasions that deserve somewhere with character.",
    },
    {
      title: "The Gardens",
      body: "Plants and flowers soften the farm setting, turning a working site into a small oasis. They’re looked after by Rebecca Evans, and many were moved from the old farmhouse garden. They’re a big part of what makes The Hide feel like The Hide.",
    },
  ],

  suppliers: [
    { name: "Harbury Milk Shed", body: "Farm-produced milk from their own herd in Harbury, Warwickshire — fresh, pasteurised and supplied in reusable glass bottles." },
    { name: "Harbury Honey", body: "Gathered from the Warwickshire countryside by the bees of Joe Van Hoorebeek of Harbury." },
    { name: "GingerBeard’s Preserves", body: "Independent, family-run producers in Bristol making sauces, chutneys, pickles and preserves in small batches." },
    { name: "Jolly’s Drinks", body: "An independent Cornish soft drinks company with roots dating back to 1896, using natural Cornish spring water." },
  ],

  menu: [
    {
      title: "Weekday Breakfast",
      when: "Monday–Friday, 8.30–11am",
      body: "Freshly made breakfast baps, eggs on toast and lighter options, with vegetarian choices to start the day.",
      image: "/images/partners/the-hide-salmon-eggs.webp",
      alt: "Smoked salmon and poached eggs on toast",
    },
    {
      title: "Weekday Lunch",
      when: "Monday–Friday, 11am–3pm",
      body: "Sandwiches, toasties, jacket potatoes and soup of the day, plus daily specials and good-value meal deals.",
      image: "/images/partners/the-hide-tart-salad.webp",
      alt: "A roasted vegetable tart with a fresh green salad",
    },
    {
      title: "The Yard Breakfast",
      when: "Saturday, 9am–1pm",
      body: "Breakfast favourites, plus a few Saturday treats. Take your time and enjoy a slower start to the weekend.",
      image: "/images/partners/the-hide-full-breakfast.webp",
      alt: "A cooked breakfast with bacon, sausage, beans, hash brown and a poached egg",
    },
    {
      title: "Coffee & Cakes",
      when: "Served throughout the day",
      body: "Coffee, tea, chai, smoothies and milkshakes, plus cakes and bakes that change regularly.",
      image: "/images/partners/the-hide-coffee-cake.webp",
      alt: "A latte, a berry smoothie and slices of carrot cake and chocolate traybake",
    },
  ],

  cafeOffers: [
    { label: "Buy 5 hot drinks, get your 6th free", detail: "Pick up a loyalty card in the café." },
    { label: "10% off with a reusable cup", detail: "Bring your own cup for any drink." },
  ],

  spaces: [
    {
      title: "Catering",
      body: "Freshly prepared buffet catering for work meetings, training days, club functions and community events, delivered to meeting spaces on site or ready to collect.",
      facts: ["Little extra £7 per person", "Working lunch £12.50 per person", "Full spread £16.50 per person", "Minimum four people"],
      cta: "Catering details",
      href: "/meet#catering",
    },
    {
      title: "The Hideaway",
      body: "A cosy, characterful room just behind the café, made with reclaimed materials. Ideal for birthdays, christenings, charity mornings, club meetings, workshops and small celebrations.",
      facts: ["Up to 25 people", "2 hours £50 · 3 hours £70", "Food and drink from The Hide"],
      cta: "Hire The Hideaway",
      href: "/meet#the-hideaway",
    },
    {
      title: "Conference Room",
      body: "A quiet, well-equipped room for board meetings, strategy days, training and workshops, with Wi-Fi, projector, whiteboard, and tea and coffee included.",
      facts: ["Up to 20 boardroom · up to 40 theatre", "Half day £168 · full day £270"],
      cta: "Hire the conference room",
      href: "/meet#conference-room",
    },
  ],

  values: ["Authentic", "Provenance", "Good value", "Creative", "Natural", "Healthy", "Welcoming"],
};

/**
 * =====================================================================
 *  weddingData.ts  -  THE ONLY FILE YOU NEED TO EDIT FOR YOUR DETAILS
 * =====================================================================
 *  - Change names, dates, venue and text here.
 *  - Change any photo / video / music file by changing its path here.
 *  - Paths starting with "/assets/..." point to files inside  public/assets/...
 *  - Everything below that says "PLACEHOLDER" is sample text. Replace it.
 *  - Steps 2 to 5 of the build will use the sections that are not shown yet.
 */

/* ----------------------------- types ----------------------------- */

export type EventId = 'haldi' | 'mehendi' | 'sangeet' | 'wedding' | 'reception'

export interface WeddingEvent {
  id: EventId
  enabled: boolean // set false to hide this event
  title: string
  startsAt: string // ISO date with time zone, e.g. 2027-02-12T16:00:00+05:30
  venueName: string
  address: string
  description: string
  icon: string // small decorative image (PNG works best)
  mapsUrl: string // Google Maps link for directions
}

export interface StoryEntry {
  title: string
  date: string
  description: string
  photo: string
  video?: string // optional
}

export interface GalleryItem {
  src: string
  alt: string
}

export interface VideoItem {
  id: string
  title: string
  src: string
  thumbnail: string
}

export interface FamilySide {
  heading: string
  fatherName: string
  motherName: string
  note: string
}

export interface WeddingData {
  couple: { bride: string; groom: string }
  wedding: { dateTime: string; timeZone: string; city: string }
  intro: { video: string; poster: string; endFrame: string; endFrameAlt: string }
  hero: { announcement: string; invitation: string }
  music: { enabled: boolean; src: string; volume: number }
  images: { coupleMain: string; bride: string; groom: string; family: string }
  decorations: { flowerLeft: string; flowerRight: string; floralFrame: string; cornerDecoration: string }
  invitationMessage: { text: string; blessing: string }
  family: { bride: FamilySide; groom: FamilySide; message: string }
  loveStory: StoryEntry[]
  gallery: GalleryItem[]
  videos: VideoItem[]
  events: WeddingEvent[]
  venue: {
    name: string
    address: string
    mapsQuery: string // what Google Maps searches for (venue name and city)
    latitude?: number // optional: if you add both, the map pins exact coordinates
    longitude?: number
    directionsUrl: string // the "Get Directions" link
  }
  rsvp: {
    enabled: boolean
    deadline: string
    mode: 'whatsapp' | 'endpoint' | 'none'
    whatsappNumber: string // country code + number, no + or spaces
    endpointUrl: string // used only if mode is 'endpoint' (Web3Forms, Formspree, etc.)
    accessKey?: string // Web3Forms access key
  }
  contacts: string[]
}

/* ------------------------------ data ------------------------------ */

export const weddingData: WeddingData = {
  couple: {
    bride: 'Rakshitha',
    groom: 'Rajesh',
  },

  // Main wedding date and time (Muhurtha: Sunday, 13 December 2026 at 11:35 AM IST).
  wedding: {
    dateTime: '2026-12-13T11:35:00+05:30',
    timeZone: 'Asia/Kolkata',
    city: 'Byndooru, Kundapur Taluk, Udupi Dist.',
  },

  // The door opening video and its pictures (already added for you).
  //  video    = the merged door video
  //  poster   = first frame, shown before the guest taps
  //  endFrame = last frame, becomes the arched invitation card on the page
  intro: {
    video: '/assets/intro/intro.mp4',
    poster: '/assets/intro/poster.jpg',
    endFrame: '/assets/intro/end.jpg',
    endFrameAlt: 'Lord Ganesha blessing the wedding invitation',
  },

  hero: {
    announcement: 'Together with our families',
    invitation: 'Request the pleasure of your company with family & friends on the occasion of their marriage',
  },

  // Background music. Put your song at public/assets/music/wedding-song.mp3
  music: {
    enabled: true,
    src: '/assets/music/wedding-song.mp3',
    volume: 0.5,
  },

  // Couple photos and transparent PNGs. Put files in public/assets/images/
  images: {
    coupleMain: '/assets/images/couple-main.jpg',
    bride: 'couple.png',
    groom: '/assets/images/groom.png',
    family: '/assets/images/family.jpg',
  },

  // Floral PNG decorations (transparent PNG). Put files in public/assets/decorations/
  decorations: {
    flowerLeft: '/assets/decorations/flower-left.png',
    flowerRight: '/assets/decorations/flower-right.png',
    floralFrame: '/assets/decorations/floral-frame.png',
    cornerDecoration: '/assets/decorations/corner-decoration.png',
  },

  invitationMessage: {
    text: 'Request the pleasure of your company with family & friends on the occasion of the marriage of our son Chi. Ry. Rajesh with Chi. Sou. Rakshitha.',
    blessing: 'With best compliments from Relatives & Friends • Presence in Blessings Only.',
  },

  // Family details from the invitation card
  family: {
    groom: {
      heading: "Groom's family • Niduvanki, Golihole",
      fatherName: 'Sri Rama Gowda',
      motherName: 'Smt. Parvathi',
      note: 'Niduvanki, Golihole',
    },
    bride: {
      heading: "Bride's family • Goragadde, Areshirooru",
      fatherName: 'Sri Sanjeeva Gowda',
      motherName: 'Smt. Sanjeeva Gowda',
      note: 'Goragadde, Areshirooru',
    },
    message: 'With the blessings of our elders and families.',
  },

  // Add or delete entries as you like. Photo and video are optional files.
  loveStory: [
    {
      title: 'Two Paths Crossed',
      date: 'Chapter I',
      description: 'A chance beginning by the shore that quietly turned into the most meaningful chapter of our lives.',
      photo: '/assets/images/story-01.jpg',
    },
    {
      title: 'Golden Afternoons',
      date: 'Chapter II',
      description: 'Long walks, effortless laughter, and finding home in each other’s company.',
      photo: '/assets/images/story-02.jpg',
    },
    {
      title: 'Sacred Traditions',
      date: 'Chapter III',
      description: 'Walking side by side with the blessings of our elders and timeless traditions.',
      photo: '/assets/images/story-03.jpg',
    },
    {
      title: 'Written in Love',
      date: 'Chapter IV',
      description: 'Every quiet glance and shared smile brought us closer to our forever.',
      photo: '/assets/images/story-04.jpg',
    },
    {
      title: 'The Forever Promise',
      date: 'Chapter V',
      description: 'Surrounded by love and family, we are ready to begin our lifetime together.',
      photo: '/assets/images/story-05.jpg',
    },
  ],

  // Pre-wedding photos (JPG, JPEG, PNG or WEBP). Put files in public/assets/gallery/
  gallery: [
    { src: '/assets/gallery/photo-01.jpg', alt: 'Pre-wedding photo 1' },
    { src: '/assets/gallery/photo-02.jpg', alt: 'Pre-wedding photo 2' },
    { src: '/assets/gallery/photo-04.jpg', alt: 'Pre-wedding photo 3' },
    { src: '/assets/gallery/photo-05.jpg', alt: 'Pre-wedding photo 4' },
    { src: '/assets/gallery/photo-07.jpg', alt: 'Pre-wedding photo 5' },
    { src: '/assets/gallery/photo-08.jpg', alt: 'Pre-wedding photo 6' },
  ],

  // Pre-wedding videos (MP4). Put files in public/assets/videos/
  videos: [
    { id: 'prewedding', title: 'Pre-wedding film', src: '/assets/videos/prewedding.mp4', thumbnail: '/assets/videos/prewedding.jpg' },
    { id: 'engagement', title: 'Engagement', src: '/assets/videos/engagement.mp4', thumbnail: '/assets/videos/engagement.jpg' },
    { id: 'highlights', title: 'Couple highlights', src: '/assets/videos/highlights.mp4', thumbnail: '/assets/videos/highlights.jpg' },
  ],

  // Set enabled to true only for the events you are having. Fill in your real dates and venues.
  events: [
    { id: 'haldi', enabled: false, title: 'Haldi ceremony', startsAt: '2026-12-12T10:00:00+05:30', venueName: 'Groom Residency', address: 'Niduvanki, Golihole', description: 'Traditional haldi ceremony with family and friends.', icon: '/assets/decorations/haldi.png', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Niduvanki,+Golihole,+Karnataka' },
    { id: 'mehendi', enabled: true, title: 'Mehandhi ceremony', startsAt: '2026-12-12T18:30:00+05:30', venueName: 'Groom Residency', address: 'Niduvanki, Golihole', description: 'Saturday, 12 December 2026 at 6:30 p.m. — at Groom Residency.', icon: '/assets/decorations/mehendi.png', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Niduvanki,+Golihole,+Karnataka' },
    { id: 'sangeet', enabled: true, title: 'Sangeet ceremony', startsAt: '2026-12-12T20:00:00+05:30', venueName: 'Groom Residency', address: 'Niduvanki, Golihole', description: 'An evening of music, dance, and celebration at Groom Residency.', icon: '/assets/decorations/sangeet.png', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Niduvanki,+Golihole,+Karnataka' },
    { id: 'wedding', enabled: true, title: 'Wedding Muhurtha', startsAt: '2026-12-13T11:35:00+05:30', venueName: 'J. N. R. Kalamandira', address: 'Yadthare, Byndooru, Kundapur Taluk, Udupi Dist.', description: 'Sunday, 13 December 2026 — Muhurtha at 11:35 a.m. Presence in blessings only.', icon: '/assets/decorations/wedding.png', mapsUrl: '' },
  ],

  venue: {
    name: 'J. N. R. Kalamandira',
    address: 'Yadthare, Byndooru, Kundapur Taluk, Udupi Dist.',
    mapsQuery: 'JNR Kalamandira, Yadthare, Byndoor, Udupi',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=JNR+Kalamandira,+Yadthare,+Byndoor,+Udupi',
  },

  // RSVP: with mode 'whatsapp' the reply opens WhatsApp to your number (nothing is stored on a server).
  rsvp: {
    enabled: true,
    deadline: '',
    mode: 'endpoint',
    whatsappNumber: '917760676428',
    endpointUrl: 'https://api.web3forms.com/submit',
    accessKey: '59c8a242-fadc-4782-9a75-51c81669fb91',
  },

  contacts: ['+91 77606 76428', '+91 99016 54456'],
}

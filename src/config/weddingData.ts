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
    endpointUrl: string // used only if mode is 'endpoint' (Firebase, Supabase, Google Sheets, etc.)
  }
}

/* ------------------------------ data ------------------------------ */

export const weddingData: WeddingData = {
  // PLACEHOLDER names
  couple: {
    bride: 'Bride Name',
    groom: 'Groom Name',
  },

  // Main wedding date and time. Keep the +05:30 (India time) or change it to your time zone.
  wedding: {
    dateTime: '2027-02-14T19:00:00+05:30',
    timeZone: 'Asia/Kolkata',
    city: 'Golihole',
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
    invitation: 'Joyfully invite you to celebrate their wedding',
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
    bride: '/assets/images/bride.png',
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

  // PLACEHOLDER text
  invitationMessage: {
    text: 'Two hearts, one beautiful journey, and a lifetime of memories to create.',
    blessing: 'With the blessings of our families, we invite you to join us as we begin our forever.',
  },

  // PLACEHOLDER family names
  family: {
    bride: {
      heading: "Bride's family",
      fatherName: "Bride's Father Name",
      motherName: "Bride's Mother Name",
      note: 'Request the pleasure of your company',
    },
    groom: {
      heading: "Groom's family",
      fatherName: "Groom's Father Name",
      motherName: "Groom's Mother Name",
      note: 'Request the pleasure of your company',
    },
    message: 'With the blessings of our elders, we invite you to bless the couple on their wedding day.',
  },

  // Add or delete entries as you like. Photo and video are optional files.
  loveStory: [
    { title: 'How we met', date: 'Add date', description: 'PLACEHOLDER: write how you met.', photo: '/assets/images/story-01.jpg' },
    { title: 'Our first meeting', date: 'Add date', description: 'PLACEHOLDER: write about your first meeting.', photo: '/assets/images/story-02.jpg' },
    { title: 'Special memories', date: 'Add date', description: 'PLACEHOLDER: write a favourite memory.', photo: '/assets/images/story-03.jpg' },
    { title: 'The engagement', date: 'Add date', description: 'PLACEHOLDER: write about the engagement.', photo: '/assets/images/story-04.jpg' },
    { title: 'The wedding announcement', date: 'Add date', description: 'PLACEHOLDER: write about the announcement.', photo: '/assets/images/story-05.jpg' },
  ],

  // Pre-wedding photos (JPG, JPEG, PNG or WEBP). Put files in public/assets/gallery/
  gallery: [
    { src: '/assets/gallery/photo-01.jpg', alt: 'Pre-wedding photo 1' },
    { src: '/assets/gallery/photo-02.jpg', alt: 'Pre-wedding photo 2' },
    { src: '/assets/gallery/photo-03.png', alt: 'Pre-wedding photo 3' },
  ],

  // Pre-wedding videos (MP4). Put files in public/assets/videos/
  videos: [
    { id: 'prewedding', title: 'Pre-wedding film', src: '/assets/videos/prewedding.mp4', thumbnail: '/assets/videos/prewedding.jpg' },
    { id: 'engagement', title: 'Engagement', src: '/assets/videos/engagement.mp4', thumbnail: '/assets/videos/engagement.jpg' },
    { id: 'highlights', title: 'Couple highlights', src: '/assets/videos/highlights.mp4', thumbnail: '/assets/videos/highlights.jpg' },
  ],

  // Set enabled to true only for the events you are having. Fill in your real dates and venues.
  events: [
    { id: 'haldi', enabled: false, title: 'Haldi ceremony', startsAt: '2027-02-12T10:00:00+05:30', venueName: 'Venue name', address: 'Venue address', description: 'PLACEHOLDER description', icon: '/assets/decorations/haldi.png', mapsUrl: '' },
    { id: 'mehendi', enabled: true, title: 'Mehendi ceremony', startsAt: '2027-02-12T16:00:00+05:30', venueName: 'Niduvanki', address: 'Niduvanki, Golihole', description: 'PLACEHOLDER description', icon: '/assets/decorations/mehendi.png', mapsUrl: 'https://maps.app.goo.gl/TxtRNTuScKwLpdPG7' },
    { id: 'sangeet', enabled: true, title: 'Sangeet ceremony', startsAt: '2027-02-13T19:00:00+05:30', venueName: 'Niduvanki', address: 'Niduvanki, Golihole', description: 'PLACEHOLDER description', icon: '/assets/decorations/sangeet.png', mapsUrl: 'https://maps.app.goo.gl/TxtRNTuScKwLpdPG7' },
    { id: 'wedding', enabled: true, title: 'Wedding ceremony', startsAt: '2027-02-14T19:00:00+05:30', venueName: 'Venue name', address: 'Venue address', description: 'PLACEHOLDER description', icon: '/assets/decorations/wedding.png', mapsUrl: '' },
    { id: 'reception', enabled: true, title: 'Reception', startsAt: '2027-02-15T19:30:00+05:30', venueName: 'Venue name', address: 'Venue address', description: 'PLACEHOLDER description', icon: '/assets/decorations/reception.png', mapsUrl: '' },
  ],

  venue: {
    name: 'Niduvanki, Golihole',
    address: 'Niduvanki, Golihole, Karnataka',
    mapsQuery: 'Niduvanki, Golihole',
    directionsUrl: 'https://maps.app.goo.gl/TxtRNTuScKwLpdPG7',
  },

  // RSVP: with mode 'whatsapp' the reply opens WhatsApp to your number (nothing is stored on a server).
  rsvp: {
    enabled: true,
    deadline: '',
    mode: 'whatsapp',
    whatsappNumber: '91XXXXXXXXXX',
    endpointUrl: '',
  },
}

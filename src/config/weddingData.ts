/* ============================================================
   WEDDING CONFIGURATION — Edit this single file to customise
   your entire wedding invitation website.
   ============================================================ */

export interface TimelineEntry {
  title: string;
  date: string;
  description: string;
  photo: string;
  video?: string;
}

export interface WeddingEvent {
  name: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  description: string;
  icon: "sun" | "palette" | "music" | "heart" | "sparkles" | "gem" | "star";
  mapsLink: string;
  enabled: boolean;
}

export interface VideoEntry {
  title: string;
  src: string;
  thumbnail: string;
  description: string;
}

export const weddingData = {
  /* ── Couple ─────────────────────────────────── */
  bride: { name: "Bride Name", photo: "/assets/images/bride.png" },
  groom: { name: "Groom Name", photo: "/assets/images/groom.png" },
  couplePhoto: "/assets/images/couple-main.jpg",

  /* ── Date & Location ────────────────────────── */
  weddingDate: "2027-02-14T19:00:00+05:30",
  timeZone: "Asia/Kolkata",
  city: "City Name",

  /* ── Opening Video (preserved from your original project) ── */
  opening: {
    video: "/intro.mp4",
    poster: "/poster.jpg",
    endFrame: "/end.png",
  },

  /* ── Background Music ───────────────────────── */
  music: { src: "/assets/music/wedding-song.mp3" },

  /* ── Hero Section ───────────────────────────── */
  hero: {
    announcement: "Together with our families",
    subtitle: "Joyfully invite you to celebrate their wedding",
    backgroundImage: "/end.png",
  },

  /* ── Love Story Timeline ────────────────────── */
  loveStory: [
    {
      title: "How We Met",
      date: "Month Year",
      description: "Share your beautiful love story here. Describe how you first met and what made it special.",
      photo: "/assets/gallery/photo-01.jpg",
    },
    {
      title: "First Date",
      date: "Month Year",
      description: "Tell about your first date together and the moments that made you smile.",
      photo: "/assets/gallery/photo-02.jpg",
    },
    {
      title: "The Proposal",
      date: "Month Year",
      description: "Share the magical moment of the proposal.",
      photo: "/assets/gallery/photo-03.jpg",
    },
    {
      title: "Engagement",
      date: "Month Year",
      description: "Celebrate your engagement and the journey to your wedding day.",
      photo: "/assets/gallery/photo-04.jpg",
    },
  ] as TimelineEntry[],

  /* ── Photo Gallery ──────────────────────────── */
  gallery: [
    "/assets/gallery/photo-01.jpg",
    "/assets/gallery/photo-02.jpg",
    "/assets/gallery/photo-03.jpg",
    "/assets/gallery/photo-04.jpg",
    "/assets/gallery/photo-05.jpg",
    "/assets/gallery/photo-06.jpg",
    "/assets/gallery/photo-07.jpg",
    "/assets/gallery/photo-08.jpg",
  ],

  /* ── Videos ─────────────────────────────────── */
  videos: [
    { title: "Pre-Wedding Film", src: "/assets/videos/prewedding.mp4", thumbnail: "/assets/gallery/photo-01.jpg", description: "Our pre-wedding cinematic film" },
    { title: "Engagement Highlights", src: "/assets/videos/engagement.mp4", thumbnail: "/assets/gallery/photo-02.jpg", description: "Highlights from our engagement ceremony" },
    { title: "Our Highlights", src: "/assets/videos/highlights.mp4", thumbnail: "/assets/gallery/photo-03.jpg", description: "Special moments together" },
  ] as VideoEntry[],

  /* ── Wedding Events ─────────────────────────── */
  events: [
    { name: "Haldi", date: "2027-02-11", time: "10:00 AM", venue: "Venue Name", address: "Venue Address, City", description: "Traditional haldi ceremony with family and friends", icon: "sun" as const, mapsLink: "https://maps.google.com/?q=Venue+Name", enabled: true },
    { name: "Mehendi", date: "2027-02-12", time: "4:00 PM", venue: "Venue Name", address: "Venue Address, City", description: "Beautiful mehendi ceremony and celebrations", icon: "palette" as const, mapsLink: "https://maps.google.com/?q=Venue+Name", enabled: true },
    { name: "Sangeet", date: "2027-02-13", time: "7:00 PM", venue: "Venue Name", address: "Venue Address, City", description: "An evening of music, dance and celebration", icon: "music" as const, mapsLink: "https://maps.google.com/?q=Venue+Name", enabled: true },
    { name: "Wedding", date: "2027-02-14", time: "7:00 PM", venue: "Venue Name", address: "Venue Address, City", description: "The wedding ceremony", icon: "heart" as const, mapsLink: "https://maps.google.com/?q=Venue+Name", enabled: true },
    { name: "Reception", date: "2027-02-15", time: "7:30 PM", venue: "Venue Name", address: "Venue Address, City", description: "Wedding reception dinner and celebrations", icon: "sparkles" as const, mapsLink: "https://maps.google.com/?q=Venue+Name", enabled: true },
  ] satisfies WeddingEvent[],

  /* ── Venue ──────────────────────────────────── */
  venue: {
    name: "Venue Name",
    address: "Complete Venue Address, City, State, PIN Code",
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.5!3d12.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzAwLjAiTiA3N8KwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890",
    mapsLink: "https://maps.google.com/?q=Venue+Name+City",
  },

  /* ── Invitation Message ─────────────────────── */
  invitationMessage: [
    "Two hearts, one beautiful journey, and a lifetime of memories to create.",
    "With the blessings of our families, we invite you to join us as we begin our forever.",
  ],

  /* ── Family ─────────────────────────────────── */
  family: {
    bride: { father: "Father's Name", mother: "Mother's Name", familyName: "Bride's Family", photo: "/assets/images/family.jpg" },
    groom: { father: "Father's Name", mother: "Mother's Name", familyName: "Groom's Family", photo: "/assets/images/family.jpg" },
    message: "With the blessings of our beloved parents",
  },

  /* ── RSVP ───────────────────────────────────── */
  rsvp: { whatsappNumber: "91XXXXXXXXXX", enabled: true },

  /* ── Footer / Sign-off ──────────────────────── */
  signoff: "With love",
  finalMessage: "Your presence will make our celebration even more special.",

  /* ── Decoration PNGs (transparent) ──────────── */
  decorations: {
    flowerLeft: "/assets/decorations/flower-left.png",
    flowerRight: "/assets/decorations/flower-right.png",
    floralFrame: "/assets/decorations/floral-frame.png",
    cornerDecoration: "/assets/decorations/corner-decoration.png",
  },

  /* ── SEO / Sharing ──────────────────────────── */
  meta: {
    title: "Wedding Invitation — Bride & Groom",
    description: "You are cordially invited to celebrate the wedding",
    ogImage: "/assets/images/couple-main.jpg",
  },
};

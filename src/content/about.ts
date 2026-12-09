import type { AboutContent } from "@/types/content";

export const about: AboutContent = {
  label: "About",
  heading: "Hi, I'm Tom",
  intro:
    "Sport science grad who loves to code and look after body and mind. Healthy mind, healthy body, better code.",
  photoAlt: "Tom laughing in a back garden at night, swinging a sparkler",
  photoCaption: "Making sparks happen on and off screen",
  stats: [
    { value: 4, label: "Marathons finished" },
    { value: 17, suffix: "+", label: "Books read this year" },
    { value: 8, label: "Nights in a tent" },
    { value: 1, label: "House, and a growing DIY list" },
  ],
};

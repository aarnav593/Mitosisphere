// Team roster. Photos live in src/assets/staff/ so Astro can resize and
// compress them at build time: add a photo there and put its file name here.
import type { ImageMetadata } from "astro";

const photos = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/staff/*.{png,jpg,jpeg,JPG,PNG,JPEG,webp}",
  { eager: true }
);

export function staffPhoto(file?: string): ImageMetadata | undefined {
  if (!file) return undefined;
  return photos[`/src/assets/staff/${file}`]?.default;
}

export interface Member {
  name: string;
  role: string;
  photo?: string;
  /* CSS object-position override for photos that need reframing */
  photoPosition?: string;
}

export const leadershipTeam: Member[] = [
  { name: "Jake Rosenblum", role: "Co-President", photo: "Jake.JPG", photoPosition: "center 25%" },
  { name: "Shriyan Junnuthulla", role: "Co-President", photo: "Shriyan.png", photoPosition: "center 25%" },
];

export const sectionLeads: Member[] = [
  { name: "Anish Kunapareddy", role: "Head of Content", photo: "AnishKunapareddy.png" },
  { name: "Aarnav Suwal", role: "Head of Technology", photo: "Aarnav.jpeg", photoPosition: "center 30%" },
  { name: "Candace Pun", role: "Head of Outreach", photo: "Candace.png", photoPosition: "center 15%" },
];

export const generalTeam: Member[] = [
  { name: "Srikar Reddy", role: "Content", photo: "Srikar.png" },
  { name: "Aryan Adappa", role: "Content", photo: "aryanadappa.png" },
  { name: "Vedanth Reddyvari", role: "Content", photo: "Vedanth.png" },
  { name: "Donnelly Qin", role: "Content", photo: "Donelly.png" },
  { name: "Justin Yuan", role: "Content", photo: "justinYuan.png" },
  { name: "Eric Liu", role: "Content", photo: "EricLiu.png" },
  { name: "Manasvi Nalasani", role: "Content", photo: "Manasvi.png" },
  { name: "Malachi Dawson", role: "Content", photo: "Malachi.png" },
  { name: "Siddanth Venkatesan", role: "Content", photo: "sid_venk.png" },
  { name: "Ken Zeng", role: "Content", photo: "Ken.png" },
  { name: "Nikoloz Tkebuchava", role: "Content", photo: "Nikolez.png" },
  { name: "Arnav Dusad", role: "Outreach", photo: "Arnav_dusad.png", photoPosition: "center top" },
  { name: "Yogan Mahesh", role: "Outreach", photo: "Yogan.png" },
  { name: "Max Sun", role: "Outreach", photo: "max.png" },
  { name: "Kiaan Saraiya", role: "Outreach", photo: "kiaan-saraiya.jpg" },
  { name: "Jason Yan", role: "Outreach", photo: "JasonYan.png" },
  { name: "Dipisha Subedi", role: "Technology", photo: "Dipisha.jpg" },
  { name: "Eli Feldman", role: "Technology", photo: "Eli.png" },
  { name: "Sarah Park", role: "Technology", photo: "sarah-park.jpg" },
  { name: "Deepak Praveen Kumar", role: "India Branch Head", photo: "DeepakPraveenKumar.png" },
];

export const advisoryBoard: Member[] = [
  { name: "Ethan Guo", role: "Advisory Board", photo: "Ethan.png" },
];

export const allMembers = [...leadershipTeam, ...sectionLeads, ...generalTeam, ...advisoryBoard];

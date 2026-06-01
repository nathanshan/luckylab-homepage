import type { LucideIcon } from "lucide-react";
import {
  CircleDot,
  Clapperboard,
  Frame,
  GalleryHorizontalEnd,
  MessageCircle,
  Orbit,
  Sparkles,
  WandSparkles,
} from "lucide-react";

export const site = {
  brand: "Lucky AI Lab",
  legalName: "Lucky AI Lab INC",
  domain: "luckylab.ai",
  url: "https://luckylab.ai",
  email: "nathan@luckylab.ai",
  mailto: "mailto:nathan@luckylab.ai",
};

export const navItems = [
  { label: "Vision", href: "/#vision" },
  { label: "Focus", href: "/#focus" },
  { label: "Company", href: "/#company" },
  { label: "Support", href: "/support" },
  { label: "Privacy", href: "/privacy" },
  { label: "Contact", href: "/#contact" },
];

export type CardItem = {
  title: string;
  body: string;
  icon?: LucideIcon;
  image?: string;
  imageAlt?: string;
};

export const visionCards: CardItem[] = [
  {
    title: "Create",
    body: "Turn ideas into living content.",
    icon: WandSparkles,
  },
  {
    title: "Connect",
    body: "Build more expressive social experiences.",
    icon: Orbit,
  },
  {
    title: "Play",
    body: "Make entertainment more interactive and alive.",
    icon: Sparkles,
  },
];

export const focusCards: CardItem[] = [
  {
    title: "Social",
    body: "Reimagining how people connect, express, and interact through AI-native social experiences.",
    icon: MessageCircle,
    image: "/images/social-portal.png",
    imageAlt: "A glowing Lucky Portal doorway with connection paths for AI-native social experiences",
  },
  {
    title: "Content",
    body: "Transforming ideas into multimodal stories, characters, images, videos, and interactive experiences.",
    icon: Frame,
    image: "/images/content-portal.png",
    imageAlt: "A luminous Lucky Portal opening into cinematic media frames",
  },
  {
    title: "Entertainment",
    body: "Creating new forms of AI-powered play, storytelling, companionship, and immersive digital entertainment.",
    icon: Clapperboard,
    image: "/images/entertainment-portal.png",
    imageAlt: "A minimal glowing portal stage with a gold star and violet AI light paths",
  },
];

export const buildCards: CardItem[] = [
  {
    title: "Multimodal Creation",
    body: "From text and ideas to images, videos, characters, and interactive stories.",
    icon: GalleryHorizontalEnd,
  },
  {
    title: "AI-native Social Interaction",
    body: "New ways for people, characters, and communities to interact through AI.",
    icon: MessageCircle,
  },
  {
    title: "Personalized Entertainment",
    body: "Experiences that adapt to each user's imagination, context, and intent.",
    icon: Clapperboard,
  },
  {
    title: "Generative Story Worlds",
    body: "Living story environments where content can evolve, remix, and respond.",
    icon: Sparkles,
  },
];

export const trends: CardItem[] = [
  {
    title: "Models are becoming creative engines",
    body: "AI can now generate and transform text, images, video, audio, and interactive content.",
    icon: CircleDot,
  },
  {
    title: "Experiences are becoming personalized",
    body: "Every user can have content, stories, and interactions shaped around their own intent.",
    icon: CircleDot,
  },
  {
    title: "Entertainment is becoming participatory",
    body: "Audiences are no longer just watching. They can create, remix, co-play, and co-experience.",
    icon: CircleDot,
  },
];

export const supportCategories = [
  "Product support",
  "Account questions",
  "Partnership inquiries",
  "Investor inquiries",
  "Privacy-related requests",
  "General company inquiries",
];

import {
  Zap,
  ShieldCheck,
  Brain,
  Sparkles,
  Flame,
  Activity,
  Moon,
  HeartPulse,
  Wind,
  Sun,
  Droplets,
  Leaf,
  type LucideIcon,
} from "lucide-react";

export type IconKey =
  | "zap"
  | "shield"
  | "brain"
  | "sparkles"
  | "flame"
  | "activity"
  | "moon"
  | "heart"
  | "wind"
  | "sun"
  | "droplets"
  | "leaf";

export const ICONS: Record<IconKey, LucideIcon> = {
  zap: Zap,
  shield: ShieldCheck,
  brain: Brain,
  sparkles: Sparkles,
  flame: Flame,
  activity: Activity,
  moon: Moon,
  heart: HeartPulse,
  wind: Wind,
  sun: Sun,
  droplets: Droplets,
  leaf: Leaf,
};

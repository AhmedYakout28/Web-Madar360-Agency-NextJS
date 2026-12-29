import {
  Clapperboard,
  Code2,
  Compass,
  Megaphone,
  MessageSquareShare,
  Palette,
  SearchCheck,
  TrendingUp,
} from "lucide-react";
import type { AccentTheme, DivisionIconName } from "@/data/types";

export const ACCENT_STYLES: Record<
  AccentTheme,
  {
    badge: string;
    text: string;
    border: string;
    glow: string;
    gradient: string;
    dot: string;
  }
> = {
  amber: {
    badge: "bg-amber-500/10 text-amber-300 border-amber-500/25",
    text: "text-amber-400",
    border: "hover:border-amber-500/40",
    glow: "from-amber-500/20 via-amber-500/5 to-transparent",
    gradient: "from-amber-500 to-orange-500",
    dot: "bg-amber-400",
  },
  emerald: {
    badge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
    text: "text-emerald-400",
    border: "hover:border-emerald-500/40",
    glow: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    gradient: "from-emerald-500 to-teal-500",
    dot: "bg-emerald-400",
  },
  sky: {
    badge: "bg-sky-500/10 text-sky-300 border-sky-500/25",
    text: "text-sky-400",
    border: "hover:border-sky-500/40",
    glow: "from-sky-500/20 via-sky-500/5 to-transparent",
    gradient: "from-sky-500 to-blue-500",
    dot: "bg-sky-400",
  },
  violet: {
    badge: "bg-violet-500/10 text-violet-300 border-violet-500/25",
    text: "text-violet-400",
    border: "hover:border-violet-500/40",
    glow: "from-violet-500/20 via-violet-500/5 to-transparent",
    gradient: "from-violet-500 to-fuchsia-500",
    dot: "bg-violet-400",
  },
  rose: {
    badge: "bg-rose-500/10 text-rose-300 border-rose-500/25",
    text: "text-rose-400",
    border: "hover:border-rose-500/40",
    glow: "from-rose-500/20 via-rose-500/5 to-transparent",
    gradient: "from-rose-500 to-pink-500",
    dot: "bg-rose-400",
  },
  cyan: {
    badge: "bg-cyan-500/10 text-cyan-300 border-cyan-500/25",
    text: "text-cyan-400",
    border: "hover:border-cyan-500/40",
    glow: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    gradient: "from-cyan-500 to-sky-500",
    dot: "bg-cyan-400",
  },
  orange: {
    badge: "bg-orange-500/10 text-orange-300 border-orange-500/25",
    text: "text-orange-400",
    border: "hover:border-orange-500/40",
    glow: "from-orange-500/20 via-orange-500/5 to-transparent",
    gradient: "from-orange-500 to-amber-500",
    dot: "bg-orange-400",
  },
  indigo: {
    badge: "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
    text: "text-indigo-400",
    border: "hover:border-indigo-500/40",
    glow: "from-indigo-500/20 via-indigo-500/5 to-transparent",
    gradient: "from-indigo-500 to-violet-500",
    dot: "bg-indigo-400",
  },
};

export function DivisionIcon({
  name,
  className = "w-5 h-5",
}: {
  name: DivisionIconName;
  className?: string;
}) {
  switch (name) {
    case "Compass":
      return <Compass className={className} />;
    case "Palette":
      return <Palette className={className} />;
    case "TrendingUp":
      return <TrendingUp className={className} />;
    case "MessageSquareShare":
      return <MessageSquareShare className={className} />;
    case "Clapperboard":
      return <Clapperboard className={className} />;
    case "SearchCheck":
      return <SearchCheck className={className} />;
    case "Code2":
      return <Code2 className={className} />;
    case "Megaphone":
      return <Megaphone className={className} />;
    default:
      return <Compass className={className} />;
  }
}

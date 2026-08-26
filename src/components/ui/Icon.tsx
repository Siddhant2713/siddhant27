import type { LucideProps } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Box,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  Layers,
  Link2,
  LineChart,
  LogOut,
  Mail,
  Menu,
  Moon,
  Pencil,
  Plus,
  Rss,
  Search,
  Settings,
  Sparkles,
  Sun,
  Tag,
  Trash2,
  Upload,
  Wand2,
  X,
} from "lucide-react";

// GitHub is not in Lucide (brand marks were removed upstream), so it is
// vendored here the same way linkedin.svg and x.svg are vendored as assets.
function GithubMark({ size = 16, ...rest }: LucideProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58l-.01-2.05c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.23 0 4.63-2.81 5.65-5.49 5.95.43.37.82 1.1.82 2.22l-.01 3.29c0 .32.21.7.82.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z" />
    </svg>
  );
}

// X and LinkedIn are vendored as SVGs in the design handoff. Inlined here so
// they inherit currentColor and follow the theme — the handoff's raw files
// carry no `fill`, and x.svg carries no viewBox, so an <img> at 14px shows a
// blank corner of a 300x271 canvas.
function XMark({ size = 16, ...rest }: LucideProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 300 271"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path d="m236 0h46l-101 115 118 156h-92.6l-72.5-94.8-83 94.8h-46l107-123-113-148h94.9l65.5 86.6zm-16.1 244h25.5l-165-218h-27.4z" />
    </svg>
  );
}

function LinkedInMark({ size = 16, ...rest }: LucideProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 5 1036 990"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path d="M0 120c0-33.334 11.667-60.834 35-82.5C58.333 15.833 88.667 5 126 5c36.667 0 66.333 10.666 89 32 23.333 22 35 50.666 35 86 0 32-11.333 58.666-34 80-23.333 22-54 33-92 33h-1c-36.667 0-66.333-11-89-33S0 153.333 0 120zm13 875V327h222v668H13zm345 0h222V622c0-23.334 2.667-41.334 8-54 9.333-22.667 23.5-41.834 42.5-57.5 19-15.667 42.833-23.5 71.5-23.5 74.667 0 112 50.333 112 151v357h222V612c0-98.667-23.333-173.5-70-224.5S857.667 311 781 311c-86 0-153 37-201 111v2h-1l1-2v-95H358c1.333 21.333 2 87.666 2 199 0 111.333-.667 267.666-2 469z" />
    </svg>
  );
}

// Lucide is the design system's icon set (design/design-system/readme.md
// §Iconography). This wrapper keeps the name-based API the app already calls
// with, so glyphs stay swappable from one place.
const ICONS = {
  search: Search,
  sun: Sun,
  moon: Moon,
  plus: Plus,
  arrowRight: ArrowRight,
  arrowLeft: ArrowLeft,
  check: Check,
  x: X,
  edit: Pencil,
  trash: Trash2,
  external: ExternalLink,
  eye: Eye,
  github: GithubMark,
  xBrand: XMark,
  linkedin: LinkedInMark,
  mail: Mail,
  calendar: Calendar,
  chevronRight: ChevronRight,
  chevronDown: ChevronDown,
  menu: Menu,
  rss: Rss,
  copy: Copy,
  link: Link2,
  download: Download,
  upload: Upload,
  dashboard: LayoutDashboard,
  file: FileText,
  box: Box,
  image: ImageIcon,
  tag: Tag,
  settings: Settings,
  logout: LogOut,
  // project-card marks
  sparkles: Sparkles,
  compass: Compass,
  lineChart: LineChart,
  wand: Wand2,
  layers: Layers,
  bot: Bot,
} satisfies Record<string, React.ComponentType<LucideProps>>;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  size = 16,
  strokeWidth = 2,
  ...rest
}: { name: string; size?: number; strokeWidth?: number } & Omit<
  LucideProps,
  "ref" | "size"
>) {
  const Glyph = ICONS[name as IconName];
  if (!Glyph) return null;
  return (
    <Glyph size={size} strokeWidth={strokeWidth} aria-hidden="true" {...rest} />
  );
}

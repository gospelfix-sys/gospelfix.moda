import { BookOpen, CloudDownload, Home, Info, Megaphone, type LucideIcon } from "lucide-react";

// 활성 판정에 필요한 현재 위치 정보
export interface LayerNavContext {
  pathname: string;
  category: string;
  price: string;
}

export interface LayerNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  isActive: (ctx: LayerNavContext) => boolean;
}

// LayerShell 상단 네비가 읽는 단일 정의.
// 새 LayerShell 페이지를 추가하면 여기에 등록한다(안 하면 고아 라우트).
export const LAYER_NAV_ITEMS: LayerNavItem[] = [
  {
    href: "/",
    label: "HOME",
    icon: Home,
    isActive: ({ pathname, category, price }) =>
      pathname === "/" && category === "all" && price === "",
  },
  {
    href: "/resources",
    label: "RESOURCES",
    icon: CloudDownload,
    isActive: ({ pathname }) => pathname === "/resources",
  },
  {
    href: "/blog",
    label: "BLOG",
    icon: BookOpen,
    isActive: ({ pathname }) => pathname === "/blog" || pathname.startsWith("/blog/"),
  },
  {
    href: "/notice",
    label: "NOTICE",
    icon: Megaphone,
    isActive: ({ pathname }) => pathname === "/notice",
  },
  {
    href: "/introduce",
    label: "ABOUT",
    icon: Info,
    isActive: ({ pathname }) => pathname === "/introduce",
  },
];

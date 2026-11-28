import {
  Globe,
  Code2,
  Smartphone,
  Bot,
  ShoppingBag,
  PenTool,
  Cloud,
  Megaphone,
  Search,
  ShieldCheck,
  HeartPulse,
  GraduationCap,
  Store,
  Building2,
  Home,
  Truck,
  Landmark,
  Rocket
} from 'lucide-react';

const ICON_MAP = {
  Globe,
  Code2,
  Smartphone,
  Bot,
  ShoppingBag,
  PenTool,
  Cloud,
  Megaphone,
  Search,
  ShieldCheck,
  HeartPulse,
  GraduationCap,
  Store,
  Building2,
  Home,
  Truck,
  Landmark,
  Rocket
};

export default function ServiceIcon({ name, className = 'w-5 h-5' }) {
  const IconComponent = ICON_MAP[name] || Globe;
  return <IconComponent className={className} aria-hidden="true" />;
}

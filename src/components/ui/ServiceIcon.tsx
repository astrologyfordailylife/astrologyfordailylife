import {
  Baby,
  Briefcase,
  Gem,
  Heart,
  Home,
  Plane,
  Scale,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import type { ServiceIconName } from '@/types/service';

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className = 'h-5 w-5' }: ServiceIconProps) {
  switch (name) {
    case 'Heart':
      return <Heart className={className} aria-hidden="true" />;
    case 'Users':
      return <Users className={className} aria-hidden="true" />;
    case 'Sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'Home':
      return <Home className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Plane':
      return <Plane className={className} aria-hidden="true" />;
    case 'Gem':
      return <Gem className={className} aria-hidden="true" />;
    case 'Baby':
      return <Baby className={className} aria-hidden="true" />;
    case 'Scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'Sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'Briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
  }
}


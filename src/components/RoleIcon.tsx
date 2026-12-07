import {
  TrendingUp,
  Users,
  ShoppingBag,
  Handshake,
  Layers,
  Palette,
  Code2,
  BarChart3,
  Megaphone,
  MessageSquareHeart,
  Sparkles,
  Briefcase,
  ShieldCheck,
  PenTool,
  GanttChartSquare,
  Flame,
  Video,
  HeartHandshake,
} from 'lucide-react';
import type { RoleIconName } from '../data/roles';

interface RoleIconProps {
  name: RoleIconName;
  className?: string;
}

export function RoleIcon({ name, className = 'w-5 h-5' }: RoleIconProps) {
  switch (name) {
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'Users':
      return <Users className={className} />;
    case 'ShoppingBag':
      return <ShoppingBag className={className} />;
    case 'Handshake':
      return <Handshake className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    case 'Code2':
      return <Code2 className={className} />;
    case 'BarChart3':
      return <BarChart3 className={className} />;
    case 'Megaphone':
      return <Megaphone className={className} />;
    case 'MessageSquareHeart':
      return <MessageSquareHeart className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'PenTool':
      return <PenTool className={className} />;
    case 'GanttChartSquare':
      return <GanttChartSquare className={className} />;
    case 'Flame':
      return <Flame className={className} />;
    case 'Video':
      return <Video className={className} />;
    case 'HeartHandshake':
      return <HeartHandshake className={className} />;
  }
}

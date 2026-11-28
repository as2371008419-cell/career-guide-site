import { TrendingUp, Users, ShoppingBag, Handshake } from 'lucide-react';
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
  }
}

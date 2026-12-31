import {
  Users,
  Newspaper,
  BookLock,
  HeartHandshake,
  Building2,
  Package,
  CalendarCheck,
  Wallet,
} from 'lucide-react';
import { ModuleId } from '../types';

interface ModuleIconProps {
  id: ModuleId;
  className?: string;
}

export function ModuleIcon({ id, className = 'w-5 h-5' }: ModuleIconProps) {
  switch (id) {
    case 'family':
      return <Users className={className} aria-hidden="true" />;
    case 'news':
      return <Newspaper className={className} aria-hidden="true" />;
    case 'journal':
      return <BookLock className={className} aria-hidden="true" />;
    case 'goodwill':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'organizations':
      return <Building2 className={className} aria-hidden="true" />;
    case 'things':
      return <Package className={className} aria-hidden="true" />;
    case 'services':
      return <CalendarCheck className={className} aria-hidden="true" />;
    case 'finance':
      return <Wallet className={className} aria-hidden="true" />;
  }
}

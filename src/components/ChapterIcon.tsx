import {
  Globe,
  Users,
  Building2,
  Scale,
  LifeBuoy,
  Route,
  Award,
  HeartHandshake,
} from 'lucide-react';
import type { ChapterData } from '../types/study';

interface ChapterIconProps {
  name: ChapterData['iconName'];
  className?: string;
}

export function ChapterIcon({ name, className = 'w-4 h-4' }: ChapterIconProps) {
  switch (name) {
    case 'Globe':
      return <Globe className={className} strokeWidth={1.9} />;
    case 'Users':
      return <Users className={className} strokeWidth={1.9} />;
    case 'Building2':
      return <Building2 className={className} strokeWidth={1.9} />;
    case 'Scale':
      return <Scale className={className} strokeWidth={1.9} />;
    case 'LifeBuoy':
      return <LifeBuoy className={className} strokeWidth={1.9} />;
    case 'Route':
      return <Route className={className} strokeWidth={1.9} />;
    case 'Award':
      return <Award className={className} strokeWidth={1.9} />;
    case 'HeartHandshake':
      return <HeartHandshake className={className} strokeWidth={1.9} />;
  }
}

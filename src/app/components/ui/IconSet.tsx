import React from "react";
import {
  Search,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Phone,
  Home,
  Settings,
  Heart,
  Star,
  BookOpen,
  Calendar,
  MapPin,
  Link,
  Share2,
  Download,
  Upload,
  Trash2,
  Edit3,
  Plus,
  X,
  Book,
  Clock,
  Tag,
  Filter,
  SortAsc,
  SortDesc,
  Check,
  AlertCircle,
  Info,
  Bell,
} from "lucide-react";

interface IconProps {
  size?: number;
  className?: string;
  strokeWidth?: number;
}

// Wrapper para iconos de Lucide con props consistentes
const LucideIcon: React.FC<{ icon: React.ComponentType<any> } & IconProps> = ({
  icon: Icon,
  size = 20,
  className,
  strokeWidth = 2,
  ...props
}) => (
  <Icon
    size={size}
    className={className}
    strokeWidth={strokeWidth}
    {...props}
  />
);

export const SearchIcon = (props: IconProps) => (
  <LucideIcon icon={Search} {...props} />
);

export const UserIcon = (props: IconProps) => (
  <LucideIcon icon={User} {...props} />
);

export const EmailIcon = (props: IconProps) => (
  <LucideIcon icon={Mail} {...props} />
);

export const LockIcon = (props: IconProps) => (
  <LucideIcon icon={Lock} {...props} />
);

export const EyeIcon = (props: IconProps) => (
  <LucideIcon icon={Eye} {...props} />
);

export const EyeOffIcon = (props: IconProps) => (
  <LucideIcon icon={EyeOff} {...props} />
);

export const PhoneIcon = (props: IconProps) => (
  <LucideIcon icon={Phone} {...props} />
);

export const HomeIcon = (props: IconProps) => (
  <LucideIcon icon={Home} {...props} />
);

export const SettingsIcon = (props: IconProps) => (
  <LucideIcon icon={Settings} {...props} />
);

export const HeartIcon = (props: IconProps) => (
  <LucideIcon icon={Heart} {...props} />
);

export const StarIcon = (props: IconProps) => (
  <LucideIcon icon={Star} {...props} />
);

export const BookIcon = (props: IconProps) => (
  <LucideIcon icon={BookOpen} {...props} />
);

export const CalendarIcon = (props: IconProps) => (
  <LucideIcon icon={Calendar} {...props} />
);

export const LocationIcon = (props: IconProps) => (
  <LucideIcon icon={MapPin} {...props} />
);

export const LinkIcon = (props: IconProps) => (
  <LucideIcon icon={Link} {...props} />
);

export const ShareIcon = (props: IconProps) => (
  <LucideIcon icon={Share2} {...props} />
);

export const DownloadIcon = (props: IconProps) => (
  <LucideIcon icon={Download} {...props} />
);

export const UploadIcon = (props: IconProps) => (
  <LucideIcon icon={Upload} {...props} />
);

export const TrashIcon = (props: IconProps) => (
  <LucideIcon icon={Trash2} {...props} />
);

export const EditIcon = (props: IconProps) => (
  <LucideIcon icon={Edit3} {...props} />
);

export const AddIcon = (props: IconProps) => (
  <LucideIcon icon={Plus} {...props} />
);

export const CloseIcon = (props: IconProps) => (
  <LucideIcon icon={X} {...props} />
);

// Iconos adicionales útiles
export const BookOpenIcon = (props: IconProps) => (
  <LucideIcon icon={Book} {...props} />
);

export const ClockIcon = (props: IconProps) => (
  <LucideIcon icon={Clock} {...props} />
);

export const TagIcon = (props: IconProps) => (
  <LucideIcon icon={Tag} {...props} />
);

export const FilterIcon = (props: IconProps) => (
  <LucideIcon icon={Filter} {...props} />
);

export const SortAscIcon = (props: IconProps) => (
  <LucideIcon icon={SortAsc} {...props} />
);

export const SortDescIcon = (props: IconProps) => (
  <LucideIcon icon={SortDesc} {...props} />
);

export const CheckIcon = (props: IconProps) => (
  <LucideIcon icon={Check} {...props} />
);

export const AlertIcon = (props: IconProps) => (
  <LucideIcon icon={AlertCircle} {...props} />
);

export const InfoIcon = (props: IconProps) => (
  <LucideIcon icon={Info} {...props} />
);

export const BellIcon = (props: IconProps) => (
  <LucideIcon icon={Bell} {...props} />
);

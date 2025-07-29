// Create this file: src/types/lucide-react.d.ts
// or simply: lucide-react.d.ts in your project root

declare module 'lucide-react' {
  import { FC, SVGProps } from 'react';
  
  export interface LucideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
    size?: string | number;
    color?: string;
    strokeWidth?: string | number;
    absoluteStrokeWidth?: boolean;
  }
  
  // Navigation and UI Icons
  export const ArrowLeft: FC<LucideIconProps>;
  export const ArrowRight: FC<LucideIconProps>;
  export const ChevronRight: FC<LucideIconProps>;
  export const ChevronLeft: FC<LucideIconProps>;
  export const ChevronDown: FC<LucideIconProps>;
  export const ChevronUp: FC<LucideIconProps>;
  export const Menu: FC<LucideIconProps>;
  export const X: FC<LucideIconProps>;
  
  // Window Controls
  export const Maximize: FC<LucideIconProps>;
  export const Minimize: FC<LucideIconProps>;
  export const Maximize2: FC<LucideIconProps>;
  export const Minimize2: FC<LucideIconProps>;
  
  // Audio Controls
  export const Volume: FC<LucideIconProps>;
  export const Volume1: FC<LucideIconProps>;
  export const Volume2: FC<LucideIconProps>;
  export const VolumeX: FC<LucideIconProps>;
  
  // Media Controls
  export const Play: FC<LucideIconProps>;
  export const Pause: FC<LucideIconProps>;
  export const Stop: FC<LucideIconProps>;
  export const SkipForward: FC<LucideIconProps>;
  export const SkipBack: FC<LucideIconProps>;
  export const FastForward: FC<LucideIconProps>;
  export const Rewind: FC<LucideIconProps>;
  
  // Time and Calendar
  export const Calendar: FC<LucideIconProps>;
  export const Clock: FC<LucideIconProps>;
  export const Timer: FC<LucideIconProps>;
  
  // User and People
  export const User: FC<LucideIconProps>;
  export const Users: FC<LucideIconProps>;
  export const UserPlus: FC<LucideIconProps>;
  export const UserMinus: FC<LucideIconProps>;
  
  // Settings and Configuration
  export const Settings: FC<LucideIconProps>;
  export const Settings2: FC<LucideIconProps>;
  export const Sliders: FC<LucideIconProps>;
  export const Cog: FC<LucideIconProps>;
  
  // Network and Connection
  export const Wifi: FC<LucideIconProps>;
  export const WifiOff: FC<LucideIconProps>;
  export const Signal: FC<LucideIconProps>;
  export const SignalHigh: FC<LucideIconProps>;
  export const SignalLow: FC<LucideIconProps>;
  export const SignalMedium: FC<LucideIconProps>;
  export const SignalZero: FC<LucideIconProps>;
  
  // Actions and Interactions
  export const Copy: FC<LucideIconProps>;
  export const Download: FC<LucideIconProps>;
  export const Upload: FC<LucideIconProps>;
  export const Share: FC<LucideIconProps>;
  export const ExternalLink: FC<LucideIconProps>;
  export const Link: FC<LucideIconProps>;
  export const Unlink: FC<LucideIconProps>;
  
  // Visibility
  export const Eye: FC<LucideIconProps>;
  export const EyeOff: FC<LucideIconProps>;
  
  // Status and Feedback
  export const CheckCircle: FC<LucideIconProps>;
  export const CheckCircle2: FC<LucideIconProps>;
  export const XCircle: FC<LucideIconProps>;
  export const AlertCircle: FC<LucideIconProps>;
  export const AlertTriangle: FC<LucideIconProps>;
  export const Info: FC<LucideIconProps>;
  export const HelpCircle: FC<LucideIconProps>;
  
  // Loading and Progress
  export const Loader: FC<LucideIconProps>;
  export const Loader2: FC<LucideIconProps>;
  export const RefreshCw: FC<LucideIconProps>;
  export const RefreshCcw: FC<LucideIconProps>;
  export const RotateCw: FC<LucideIconProps>;
  export const RotateCcw: FC<LucideIconProps>;
  
  // Presentation and Display
  export const Presentation: FC<LucideIconProps>;
  export const Monitor: FC<LucideIconProps>;
  export const Tv: FC<LucideIconProps>;
  export const Projector: FC<LucideIconProps>;
  export const Screen: FC<LucideIconProps>;
  
  // Communication
  export const MessageSquare: FC<LucideIconProps>;
  export const MessageCircle: FC<LucideIconProps>;
  export const Mail: FC<LucideIconProps>;
  export const Phone: FC<LucideIconProps>;
  export const Video: FC<LucideIconProps>;
  export const VideoOff: FC<LucideIconProps>;
  export const Mic: FC<LucideIconProps>;
  export const MicOff: FC<LucideIconProps>;
  
  // Location and Web
  export const Globe: FC<LucideIconProps>;
  export const Map: FC<LucideIconProps>;
  export const MapPin: FC<LucideIconProps>;
  
  // Files and Documents
  export const File: FC<LucideIconProps>;
  export const FileText: FC<LucideIconProps>;
  export const Folder: FC<LucideIconProps>;
  export const FolderOpen: FC<LucideIconProps>;
  
  // Editing and Modification
  export const Edit: FC<LucideIconProps>;
  export const Edit2: FC<LucideIconProps>;
  export const Edit3: FC<LucideIconProps>;
  export const Trash: FC<LucideIconProps>;
  export const Trash2: FC<LucideIconProps>;
  
  // Search and Filter
  export const Search: FC<LucideIconProps>;
  export const Filter: FC<LucideIconProps>;
  export const SortAsc: FC<LucideIconProps>;
  export const SortDesc: FC<LucideIconProps>;
  
  // Layout and Structure
  export const Grid: FC<LucideIconProps>;
  export const List: FC<LucideIconProps>;
  export const Layout: FC<LucideIconProps>;
  export const Columns: FC<LucideIconProps>;
  export const Rows: FC<LucideIconProps>;
  
  // Popular Icons
  export const Home: FC<LucideIconProps>;
  export const Heart: FC<LucideIconProps>;
  export const Star: FC<LucideIconProps>;
  export const Bookmark: FC<LucideIconProps>;
  export const Flag: FC<LucideIconProps>;
  export const Award: FC<LucideIconProps>;
  export const Trophy: FC<LucideIconProps>;
  
  // Directional
  export const ArrowUp: FC<LucideIconProps>;
  export const ArrowDown: FC<LucideIconProps>;
  export const ArrowUpRight: FC<LucideIconProps>;
  export const ArrowDownLeft: FC<LucideIconProps>;
  export const Move: FC<LucideIconProps>;
  export const MoveHorizontal: FC<LucideIconProps>;
  export const MoveVertical: FC<LucideIconProps>;
  
  // Plus/Minus
  export const Plus: FC<LucideIconProps>;
  export const Minus: FC<LucideIconProps>;
  export const PlusCircle: FC<LucideIconProps>;
  export const MinusCircle: FC<LucideIconProps>;
  
  // Shopping and Commerce
  export const ShoppingCart: FC<LucideIconProps>;
  export const ShoppingBag: FC<LucideIconProps>;
  export const CreditCard: FC<LucideIconProps>;
  export const DollarSign: FC<LucideIconProps>;
  
  // Security
  export const Lock: FC<LucideIconProps>;
  export const Unlock: FC<LucideIconProps>;
  export const Shield: FC<LucideIconProps>;
  export const ShieldCheck: FC<LucideIconProps>;
  export const Key: FC<LucideIconProps>;
  
  // Social and Sharing
  export const Facebook: FC<LucideIconProps>;
  export const Twitter: FC<LucideIconProps>;
  export const Instagram: FC<LucideIconProps>;
  export const Linkedin: FC<LucideIconProps>;
  export const Youtube: FC<LucideIconProps>;
  export const Github: FC<LucideIconProps>;
  
  // Weather and Nature
  export const Sun: FC<LucideIconProps>;
  export const Moon: FC<LucideIconProps>;
  export const Cloud: FC<LucideIconProps>;
  export const CloudRain: FC<LucideIconProps>;
  export const Zap: FC<LucideIconProps>;
  
  // Transportation
  export const Car: FC<LucideIconProps>;
  export const Plane: FC<LucideIconProps>;
  export const Train: FC<LucideIconProps>;
  export const Bike: FC<LucideIconProps>;
  
  // Food and Drink
  export const Coffee: FC<LucideIconProps>;
  export const Pizza: FC<LucideIconProps>;
  
  // Games and Entertainment
  export const Gamepad: FC<LucideIconProps>;
  export const Gamepad2: FC<LucideIconProps>;
  export const Dice1: FC<LucideIconProps>;
  export const Dice2: FC<LucideIconProps>;
  export const Dice3: FC<LucideIconProps>;
  export const Dice4: FC<LucideIconProps>;
  export const Dice5: FC<LucideIconProps>;
  export const Dice6: FC<LucideIconProps>;
  
  // Add any other icons you need following the same pattern
  // The pattern is: export const IconName: FC<LucideIconProps>;
}
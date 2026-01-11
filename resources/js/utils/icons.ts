// Otimização: Importar apenas os ícones usados no projeto
// Ao invés de import * as icons from 'lucide-vue-next'
// Isso reduz o bundle em ~200KB

import {
    // Navigation & UI
    Home,
    Menu,
    X,
    ChevronDown,
    ChevronUp,
    ChevronLeft,
    ChevronRight,
    ArrowLeft,
    ArrowRight,
    MoreVertical,
    MoreHorizontal,

    // Actions
    Plus,
    Edit,
    Trash2,
    Save,
    Search,
    Filter,
    Download,
    Upload,
    Copy,
    Check,
    RefreshCcw,

    // User & Auth
    User,
    Users,
    UserPlus,
    LogIn,
    LogOut,
    Lock,
    Unlock,
    Mail,
    KeyRound,

    // Settings & Config
    Settings,
    Sliders,
    Tool,
    Wrench,

    // Files & Documents
    File,
    FileText,
    Folder,
    FolderOpen,
    Image,

    // Communication
    MessageSquare,
    MessageCircle,
    Phone,
    Video,
    Bell,

    // Calendar & Time
    Calendar,
    Clock,
    Timer,

    // Medical & Health
    Activity,
    Heart,
    Pill,
    Stethoscope,

    // Business
    Building,
    Building2,
    Briefcase,
    CreditCard,
    DollarSign,

    // Status & Indicators
    AlertCircle,
    AlertTriangle,
    Info,
    CheckCircle,
    XCircle,
    Circle,

    // Misc
    Eye,
    EyeOff,
    Star,
    Bookmark,
    Tag,
    Link,
    ExternalLink,
    Paperclip,
    Printer,
    Share2,
    Zap,
    TrendingUp,
    TrendingDown,
    BarChart,
    PieChart,
    Globe,
    MapPin,
    Package,
    ShoppingCart,
    Percent,
    Hash,
} from 'lucide-vue-next'

// Exportar todos os ícones como objeto
export const icons = {
    // Navigation & UI
    Home,
    Menu,
    X,
    ChevronDown,
    ChevronUp,
    ChevronLeft,
    ChevronRight,
    ArrowLeft,
    ArrowRight,
    MoreVertical,
    MoreHorizontal,

    // Actions
    Plus,
    Edit,
    Trash2,
    Save,
    Search,
    Filter,
    Download,
    Upload,
    Copy,
    Check,
    RefreshCcw,

    // User & Auth
    User,
    Users,
    UserPlus,
    LogIn,
    LogOut,
    Lock,
    Unlock,
    Mail,
    KeyRound,

    // Settings & Config
    Settings,
    Sliders,
    Tool,
    Wrench,

    // Files & Documents
    File,
    FileText,
    Folder,
    FolderOpen,
    Image,

    // Communication
    MessageSquare,
    MessageCircle,
    Phone,
    Video,
    Bell,

    // Calendar & Time
    Calendar,
    Clock,
    Timer,

    // Medical & Health
    Activity,
    Heart,
    Pill,
    Stethoscope,

    // Business
    Building,
    Building2,
    Briefcase,
    CreditCard,
    DollarSign,

    // Status & Indicators
    AlertCircle,
    AlertTriangle,
    Info,
    CheckCircle,
    XCircle,
    Circle,

    // Misc
    Eye,
    EyeOff,
    Star,
    Bookmark,
    Tag,
    Link,
    ExternalLink,
    Paperclip,
    Printer,
    Share2,
    Zap,
    TrendingUp,
    TrendingDown,
    BarChart,
    PieChart,
    Globe,
    MapPin,
    Package,
    ShoppingCart,
    Percent,
    Hash,
}

// Type para autocomplete
export type IconName = keyof typeof icons

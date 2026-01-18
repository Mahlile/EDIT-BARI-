
export enum Occasion {
  BIRTHDAY = 'জন্মদিন',
  WEDDING = 'বিয়ে',
  GAYE_HOLUD = 'গায়ে হলুদ',
  SUNNOTE_KHATNA = 'সুন্নতে খাতনা',
  ANNIVERSARY = 'বিবাহ বার্ষিকী',
  OTHER = 'অন্যান্য'
}

export enum Mood {
  HAPPY = 'আনন্দিত',
  EMOTIONAL = 'আবেগপ্রবণ',
  FESTIVE = 'উৎসবমুখর',
  TRADITIONAL = 'ঐতিহ্যবাহী',
  FUNNY = 'মজার'
}

export interface GeneratorInput {
  name: string;
  occasion: Occasion;
  mood: Mood;
  additionalInfo?: string;
}

export interface GeneratedContent {
  lyrics: string;
  caption: string;
  wishes: string;
}

export type ViewState = 
  | 'LOGIN' 
  | 'DASHBOARD' 
  | 'LYRICS_GENERATOR' 
  | 'VIDEO_EDITING' 
  | 'PHOTO_EDITING' 
  | 'SONG_CUSTOMIZATION'
  | 'OTHER_SERVICES'
  | 'ADMIN_DASHBOARD' 
  | 'PROFILE' 
  | 'HISTORY' 
  | 'CHANGE_PASSWORD';

export type OrderStatus = 'অর্ডার গ্রহণ' | 'কাজ চলমান' | 'কাজ শেষ';

export interface User {
  id?: string;
  name: string;
  email?: string;
  phone: string;
  gender?: 'ছেলে' | 'মেয়ে';
  password?: string;
  isLoggedIn: boolean;
  isAdmin: boolean;
  profilePic?: string; // Base64 string
  timestamp?: number;
}

export interface Order {
  id: string;
  userName: string;
  userPhone: string;
  userGender?: string;
  userId: string;
  type: string;
  serviceOptions: string[];
  details?: string;
  status: OrderStatus;
  timestamp: number;
  transactionId?: string;
  fileUrl?: string;
  screenshot?: string; // Base64 image
}

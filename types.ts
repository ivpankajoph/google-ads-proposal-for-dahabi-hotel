
export interface PlatformInfo {
  title: string;
  description: string;
  features: string[];
  color: string;
  icon: string;
}

export interface PricingDetail {
  label: string;
  amount: string;
  note?: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export type QuoteFormData = {
  name: string;
  whatsapp: string;
  email: string;
  location: string;
  clientType: string;
  service: string;
  frequency: string;
  spaceSize: string;
  contactTime: string;
  message: string;
};

export type Benefit = {
  title: string;
  description: string;
  icon: string;
};

export type Step = {
  number: number;
  title: string;
  description: string;
};

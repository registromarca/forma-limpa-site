export type ServiceCategory =
  | "residential"
  | "commercial"
  | "condominium"
  | "event"
  | "operational";

export type Service = {
  id: string;
  title: string;
  description: string;
  includes: string[];
  idealFor: string[];
  category: ServiceCategory;
  ctaLabel: string;
};

export type UserRole = "owner" | "buyer";

export type ListingStatus = "draft" | "live" | "paused" | "closed";

export type DisplayMode = "full_name" | "first_name" | "anonymous";

export type ProfileRow = {
  id: string;
  role: UserRole;
  display_name: string | null;
  buyer_intro: string | null;
  has_capital: boolean | null;
  created_at: string;
};

export type ListingRow = {
  id: string;
  slug: string;
  owner_id: string;
  business_name: string;
  branch: string;
  state: string;
  city: string;
  founded_year: number | null;
  employee_range: string;
  revenue_range: string;
  handover_timeframe: string;
  teaser: string;
  story: string;
  successor_wishes: string | null;
  hero_image_url: string | null;
  gallery_image_urls: string[];
  display_mode: DisplayMode;
  status: ListingStatus;
  view_count: number;
  created_at: string;
  updated_at: string;
};

export type InquiryRow = {
  id: string;
  listing_id: string;
  buyer_id: string;
  message: string;
  status: "sent" | "read" | "replied" | "declined";
  created_at: string;
};

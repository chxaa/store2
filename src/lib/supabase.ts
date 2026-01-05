import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin user ID - replace with your actual admin user ID from Supabase
export const ADMIN_UID = import.meta.env.VITE_ADMIN_UID || '';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category_id: string;
  image_url: string;
  stock: number;
  is_active: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url?: string;
  created_at: string;
}

export interface Order {
  id: string;
  user_id?: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_address: string;
  total_amount: number;
  status: string;
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
}

export interface Review {
  id: string;
  product_id: string;
  customer_name: string;
  customer_email: string;
  rating: number;
  review_text: string;
  created_at: string;
}

export interface SiteSettings {
  id: string;
  hero_image_url: string;
  hero_title: string;
  hero_subtitle: string;
  updated_at: string;
}
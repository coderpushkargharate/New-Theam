import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  role: 'admin' | 'doctor' | 'user';
  avatar_url: string;
  date_of_birth: string | null;
  gender: string;
  address: string;
  created_at: string;
  updated_at: string;
};

export type Doctor = {
  id: string;
  profile_id: string;
  specialization: string;
  qualification: string;
  experience_years: number;
  bio: string;
  consultation_fee: number;
  available_days: string[];
  available_time_start: string;
  available_time_end: string;
  languages: string[];
  rating: number;
  total_sessions: number;
  is_active: boolean;
  created_at: string;
  profiles?: Profile;
};

export type Appointment = {
  id: string;
  patient_id: string;
  doctor_id: string;
  appointment_date: string;
  appointment_time: string;
  duration_minutes: number;
  session_type: 'online' | 'in-person';
  pain_area: string;
  notes: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  meeting_link: string;
  patient_name: string;
  patient_phone: string;
  patient_email: string;
  created_at: string;
  updated_at: string;
};

export type SessionInquiry = {
  id: string;
  full_name: string;
  phone: string;
  whatsapp_preferred: boolean;
  pain_category: string;
  agreed_to_terms: boolean;
  status: 'new' | 'contacted' | 'converted' | 'closed';
  assigned_to: string | null;
  notes: string;
  created_at: string;
};

export type AIConsultation = {
  id: string;
  user_id: string;
  session_type: 'chat' | 'voice' | 'camera';
  pain_area: string;
  messages: Message[];
  posture_analysis: Record<string, unknown>;
  diagnosis_summary: string;
  recommendations: string[];
  severity_level: 'mild' | 'moderate' | 'severe';
  report_generated: boolean;
  created_at: string;
  updated_at: string;
};

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};

export type Testimonial = {
  id: string;
  user_id: string;
  user_name: string;
  rating: number;
  review: string;
  pain_treated: string;
  is_featured: boolean;
  is_approved: boolean;
  created_at: string;
};

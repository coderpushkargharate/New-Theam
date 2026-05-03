
/*
  # HealingMonk Database Schema

  ## Tables Created:
  1. profiles - Extended user profiles linked to auth.users
  2. doctors - Doctor profiles with specializations
  3. appointments - Session bookings
  4. ai_consultations - AI chat/voice/camera sessions
  5. pain_reports - Detailed pain assessment reports
  6. testimonials - User success stories
  7. session_inquiries - Landing page booking form submissions

  ## Security:
  - RLS enabled on all tables
  - Role-based access (admin, doctor, user)
*/

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  phone text DEFAULT '',
  email text DEFAULT '',
  role text NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'doctor', 'user')),
  avatar_url text DEFAULT '',
  date_of_birth date,
  gender text DEFAULT '',
  address text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Admins can update all profiles"
  ON profiles FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

-- Doctors table
CREATE TABLE IF NOT EXISTS doctors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  specialization text NOT NULL DEFAULT '',
  qualification text NOT NULL DEFAULT '',
  experience_years integer DEFAULT 0,
  bio text DEFAULT '',
  consultation_fee decimal(10,2) DEFAULT 0,
  available_days text[] DEFAULT '{}',
  available_time_start time DEFAULT '09:00',
  available_time_end time DEFAULT '17:00',
  languages text[] DEFAULT '{}',
  rating decimal(3,2) DEFAULT 0,
  total_sessions integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active doctors"
  ON doctors FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins can manage doctors"
  ON doctors FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

CREATE POLICY "Admins can update doctors"
  ON doctors FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

CREATE POLICY "Doctors can update own record"
  ON doctors FOR UPDATE
  TO authenticated
  USING (profile_id = auth.uid())
  WITH CHECK (profile_id = auth.uid());

-- Appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  doctor_id uuid REFERENCES doctors(id) ON DELETE SET NULL,
  appointment_date date NOT NULL,
  appointment_time time NOT NULL,
  duration_minutes integer DEFAULT 45,
  session_type text DEFAULT 'online' CHECK (session_type IN ('online', 'in-person')),
  pain_area text DEFAULT '',
  notes text DEFAULT '',
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled', 'no-show')),
  meeting_link text DEFAULT '',
  patient_name text DEFAULT '',
  patient_phone text DEFAULT '',
  patient_email text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Patients can view own appointments"
  ON appointments FOR SELECT
  TO authenticated
  USING (patient_id = auth.uid());

CREATE POLICY "Patients can create appointments"
  ON appointments FOR INSERT
  TO authenticated
  WITH CHECK (patient_id = auth.uid() OR patient_id IS NULL);

CREATE POLICY "Doctors can view their appointments"
  ON appointments FOR SELECT
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM doctors d WHERE d.id = doctor_id AND d.profile_id = auth.uid())
  );

CREATE POLICY "Doctors can update appointment status"
  ON appointments FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM doctors d WHERE d.id = doctor_id AND d.profile_id = auth.uid())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM doctors d WHERE d.id = doctor_id AND d.profile_id = auth.uid())
  );

CREATE POLICY "Admins can manage all appointments"
  ON appointments FOR SELECT
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

CREATE POLICY "Admins can update all appointments"
  ON appointments FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

-- Session inquiries (landing page form)
CREATE TABLE IF NOT EXISTS session_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  whatsapp_preferred boolean DEFAULT false,
  pain_category text DEFAULT '',
  agreed_to_terms boolean DEFAULT false,
  status text DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'converted', 'closed')),
  assigned_to uuid REFERENCES profiles(id),
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE session_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create inquiries"
  ON session_inquiries FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can view all inquiries"
  ON session_inquiries FOR SELECT
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role IN ('admin', 'doctor'))
  );

CREATE POLICY "Admins can update inquiries"
  ON session_inquiries FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

-- AI Consultations
CREATE TABLE IF NOT EXISTS ai_consultations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  session_type text DEFAULT 'chat' CHECK (session_type IN ('chat', 'voice', 'camera')),
  pain_area text DEFAULT '',
  messages jsonb DEFAULT '[]',
  posture_analysis jsonb DEFAULT '{}',
  diagnosis_summary text DEFAULT '',
  recommendations text[] DEFAULT '{}',
  severity_level text DEFAULT 'mild' CHECK (severity_level IN ('mild', 'moderate', 'severe')),
  report_generated boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE ai_consultations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own consultations"
  ON ai_consultations FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create consultations"
  ON ai_consultations FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid() OR user_id IS NULL);

CREATE POLICY "Users can update own consultations"
  ON ai_consultations FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Doctors can view patient consultations"
  ON ai_consultations FOR SELECT
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role IN ('doctor', 'admin'))
  );

-- Pain reports
CREATE TABLE IF NOT EXISTS pain_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  consultation_id uuid REFERENCES ai_consultations(id) ON DELETE SET NULL,
  doctor_id uuid REFERENCES doctors(id) ON DELETE SET NULL,
  pain_location text NOT NULL,
  pain_intensity integer DEFAULT 5 CHECK (pain_intensity >= 1 AND pain_intensity <= 10),
  pain_duration text DEFAULT '',
  pain_type text DEFAULT '',
  diagnosis text DEFAULT '',
  treatment_plan text DEFAULT '',
  exercises jsonb DEFAULT '[]',
  follow_up_date date,
  is_reviewed boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE pain_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own reports"
  ON pain_reports FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create reports"
  ON pain_reports FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Doctors and admins can view reports"
  ON pain_reports FOR SELECT
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role IN ('doctor', 'admin'))
  );

CREATE POLICY "Doctors can update reports"
  ON pain_reports FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role IN ('doctor', 'admin'))
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role IN ('doctor', 'admin'))
  );

-- Testimonials
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  user_name text NOT NULL,
  rating integer DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  review text NOT NULL,
  pain_treated text DEFAULT '',
  is_featured boolean DEFAULT false,
  is_approved boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view approved testimonials"
  ON testimonials FOR SELECT
  USING (is_approved = true);

CREATE POLICY "Authenticated users can create testimonials"
  ON testimonials FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can manage testimonials"
  ON testimonials FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

-- Insert sample testimonials
INSERT INTO testimonials (user_name, rating, review, pain_treated, is_featured, is_approved) VALUES
('Raj Davidson', 5, 'I have been using their platform for over two years to help manage my chronic back pain and the results have been very encouraging.', 'Back Pain', true, true),
('Katja Kowalski', 5, 'I suggest the online room for anyone who requires physiotherapy treatment but struggles to visit a local physiotherapist. Dr. Khushbu was incredibly professional and very encouraging.', 'Knee Pain', true, true),
('Priyanka Shah', 5, 'My experience with HealingMonk has been exceptional. Dr. Krishnapriya was amazing - she really understood my condition and the exercises she suggested were perfect.', 'Neck Pain', true, true),
('Rajkumar Rao', 5, 'I cannot recommend them enough! I met Dr. Sejal after I was completely bedridden. With their compassionate approach, I recovered completely.', 'Lower Back', true, true);

-- Insert sample doctor data (will need profile_id once auth is set up)
-- Function to handle new user creation
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO profiles (id, full_name, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.email, ''),
    COALESCE(NEW.raw_user_meta_data->>'role', 'user')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

/*
  # Portfolio Database Schema

  1. New Tables
    - `contact_messages`
      - `id` (uuid, primary key)
      - `name` (text, required)
      - `email` (text, required)
      - `subject` (text, optional)
      - `message` (text, required)
      - `created_at` (timestamptz)
      - `read` (boolean, default false)
    
    - `projects`
      - `id` (uuid, primary key)
      - `title` (text, required)
      - `description` (text)
      - `tech_stack` (text array)
      - `live_url` (text, optional)
      - `github_url` (text, optional)
      - `image_url` (text, optional)
      - `featured` (boolean, default false)
      - `order_index` (integer, default 0)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Public read access for projects (featured only)
    - Authenticated admin access for contact messages
    - Public insert access for contact form submissions
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text DEFAULT '',
  message text NOT NULL,
  read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  tech_stack text[] DEFAULT '{}',
  live_url text DEFAULT '',
  github_url text DEFAULT '',
  image_url text DEFAULT '',
  featured boolean DEFAULT false,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact messages"
  ON contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Public can view featured projects"
  ON projects
  FOR SELECT
  TO anon
  USING (featured = true);

CREATE POLICY "Authenticated users can view all projects"
  ON projects
  FOR SELECT
  TO authenticated
  USING (true);
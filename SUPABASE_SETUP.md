# Supabase Setup Guide

## Database Setup

### 1. Create the orders table

Run this SQL in your Supabase SQL Editor:

```sql
-- Create orders table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  contact_type TEXT,
  contact_username TEXT,
  name TEXT,
  aesthetic TEXT,
  services TEXT[],
  selected_tools TEXT[],
  subscription_tier TEXT,
  selected_services JSONB,
  selected_resources TEXT[],
  total_amount DECIMAL(10,2),
  status TEXT DEFAULT 'pending',
  profile_image TEXT,
  stripe_session_id TEXT UNIQUE,
  stripe_subscription_id TEXT,
  payment_status TEXT DEFAULT 'pending',
  subscription_paid BOOLEAN DEFAULT FALSE,
  one_time_paid BOOLEAN DEFAULT FALSE
);

-- Enable Row Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (for admin access)
CREATE POLICY "Allow all operations on orders" ON orders
  FOR ALL USING (true);
```

### 2. Migration: Add Unique Constraint (if table already exists)

If you already have the orders table, run this migration to add the unique constraint:

```sql
-- Add unique constraint to prevent duplicate orders with same session ID
ALTER TABLE orders ADD CONSTRAINT orders_stripe_session_id_unique UNIQUE (stripe_session_id);
```

### 3. Create the carts table for persistent cart storage

Run this SQL in your Supabase SQL Editor:

```sql
-- Create carts table for persistent cart storage
CREATE TABLE carts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT UNIQUE NOT NULL,
  cart_data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE carts ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (for cart management)
CREATE POLICY "Allow all operations on carts" ON carts
  FOR ALL USING (true);

-- Create index on session_id for faster lookups
CREATE INDEX idx_carts_session_id ON carts(session_id);
```

### 4. Storage Setup

1. Go to Storage in your Supabase dashboard
2. Create a new bucket called `profile-images`
3. Set the bucket to public
4. In the bucket settings, go to Policies
5. Add these policies:

**For SELECT (download):**
```sql
SELECT policy "Public Access" on storage.objects for select using ( bucket_id = 'profile-images' );
```

**For INSERT (upload):**
```sql
SELECT policy "Public Upload" on storage.objects for insert with check ( bucket_id = 'profile-images' );
```

**For UPDATE:**
```sql
SELECT policy "Public Update" on storage.objects for update using ( bucket_id = 'profile-images' );
```

**For DELETE:**
```sql
SELECT policy "Public Delete" on storage.objects for delete using ( bucket_id = 'profile-images' );
```

## Environment Variables

Make sure your `.env.local` file has:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## Notes

- The `orders` table stores all order information including payment status
- The `carts` table stores session-based cart data for persistence across redirects
- Both tables use Row Level Security (RLS) with policies that allow all operations
- The `profile-images` bucket is set to public for easy image access
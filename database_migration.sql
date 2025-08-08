-- Migration to update contact_info to contact_type and contact_username
-- Run this in your Supabase SQL Editor

-- Add new columns
ALTER TABLE orders ADD COLUMN contact_type TEXT;
ALTER TABLE orders ADD COLUMN contact_username TEXT;

-- Update existing records to have default values
UPDATE orders SET 
  contact_type = 'discord',
  contact_username = contact_info
WHERE contact_type IS NULL;

-- Make the new columns NOT NULL after setting default values
ALTER TABLE orders ALTER COLUMN contact_type SET NOT NULL;
ALTER TABLE orders ALTER COLUMN contact_username SET NOT NULL;

-- Drop the old contact_info column
ALTER TABLE orders DROP COLUMN contact_info; 
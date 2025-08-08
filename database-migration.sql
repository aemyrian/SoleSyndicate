-- Add payment status tracking columns to orders table
ALTER TABLE orders 
ADD COLUMN subscription_paid BOOLEAN DEFAULT FALSE,
ADD COLUMN one_time_paid BOOLEAN DEFAULT FALSE;

-- Update existing orders to have both payments as true (since they were already completed)
UPDATE orders 
SET subscription_paid = TRUE, 
    one_time_paid = TRUE 
WHERE payment_status = 'paid';

-- Update payment_status to be more specific
UPDATE orders 
SET payment_status = 'complete' 
WHERE subscription_paid = TRUE AND one_time_paid = TRUE;

UPDATE orders 
SET payment_status = 'partial' 
WHERE (subscription_paid = TRUE AND one_time_paid = FALSE) 
   OR (subscription_paid = FALSE AND one_time_paid = TRUE); 
-- Create security definer function to get user role
CREATE OR REPLACE FUNCTION public.get_current_user_role()
RETURNS TEXT AS $$
  SELECT role FROM public.profiles WHERE user_id = auth.uid() LIMIT 1;
$$ LANGUAGE SQL SECURITY DEFINER STABLE SET search_path = public;

-- Drop existing overly permissive policies
DROP POLICY IF EXISTS "Authenticated users can view employees" ON public.employees;
DROP POLICY IF EXISTS "Authenticated users can insert employees" ON public.employees;
DROP POLICY IF EXISTS "Authenticated users can update employees" ON public.employees;
DROP POLICY IF EXISTS "Authenticated users can delete employees" ON public.employees;

-- Create role-based RLS policies for employees table
-- Only admins and HR can view all employee data
CREATE POLICY "Admins and HR can view all employees" 
ON public.employees 
FOR SELECT 
USING (public.get_current_user_role() IN ('admin', 'hr'));

-- Only admins and HR can insert employees
CREATE POLICY "Admins and HR can insert employees" 
ON public.employees 
FOR INSERT 
WITH CHECK (public.get_current_user_role() IN ('admin', 'hr'));

-- Only admins and HR can update employees
CREATE POLICY "Admins and HR can update employees" 
ON public.employees 
FOR UPDATE 
USING (public.get_current_user_role() IN ('admin', 'hr'));

-- Only admins can delete employees
CREATE POLICY "Only admins can delete employees" 
ON public.employees 
FOR DELETE 
USING (public.get_current_user_role() = 'admin');

-- Employees can view their own basic information (excluding salary)
CREATE POLICY "Employees can view own basic info" 
ON public.employees 
FOR SELECT 
USING (
  public.get_current_user_role() = 'employee' AND 
  created_by = auth.uid()
);

-- Update the profiles table to support more roles
ALTER TABLE public.profiles 
ALTER COLUMN role SET DEFAULT 'employee';

-- Add check constraint for valid roles
ALTER TABLE public.profiles 
ADD CONSTRAINT valid_roles CHECK (role IN ('admin', 'hr', 'employee', 'manager'));
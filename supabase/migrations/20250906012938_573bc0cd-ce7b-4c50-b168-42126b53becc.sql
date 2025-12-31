-- Add RLS policies for MENIKA table to fix security warning
CREATE POLICY "Allow authenticated users to view MENIKA" 
ON public.MENIKA 
FOR SELECT 
TO authenticated 
USING (true);

CREATE POLICY "Allow authenticated users to insert MENIKA" 
ON public.MENIKA 
FOR INSERT 
TO authenticated 
WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update MENIKA" 
ON public.MENIKA 
FOR UPDATE 
TO authenticated 
USING (true);

CREATE POLICY "Allow authenticated users to delete MENIKA" 
ON public.MENIKA 
FOR DELETE 
TO authenticated 
USING (true);
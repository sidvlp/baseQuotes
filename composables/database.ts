import { createClient } from '@supabase/supabase-js'
import type { Database } from '../database.types'



const supabase = createClient<Database>(
  'https://zbymxltswiumzqqzotwz.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpieW14bHRzd2l1bXpxcXpvdHd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mjc3MTA0MTEsImV4cCI6MjA0MzI4NjQxMX0.DXmznTJbau9fhclfqKin4EIWtUyTsA2dkXlTPIPfER8'
)


export { supabase };
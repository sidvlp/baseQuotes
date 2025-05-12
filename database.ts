import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'


const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseKey = process.env.SUPABASE_KEY as string;
const supabase = createClient(supabaseUrl, supabaseKey, {db: {schema: "bachelor_basequotes_sid_wannink"} });



export { supabase };
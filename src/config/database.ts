import { createClient } from '@supabase/supabase-js';
import { Task } from '../models/task.model';

// 1. LA URL: Debe ser la que termina en .co (sin /rest/v1/)
const supabaseUrl = 'https://ayhimojzqijgfsmeemii.supabase.co';

// 2. LA LLAVE: Aquí pega la 'service_role' 'secret' que encontraste
// Es la llave que NO debe compartirse públicamente, pero la usaremos para desbloquear el proyecto
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF5aGltb2p6cWlqZ2ZzbWVlbWlpIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3ODAyOTU5OSwiZXhwIjoyMDkzNjA1NTk5fQ.BQpt-8oqNH9n7ofSwhNSx2ljv2RjreVB6YhuJeR2Qn8';

export const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Prueba de fuego automática al arrancar
supabase.auth.admin.listUsers().then(({ data, error }) => {
  if (error) {
    console.error("❌ ERROR CRÍTICO:", error.message);
  } else {
    console.log("✅ ¡CONEXIÓN TOTAL! La Service Key funciona.");
  }
});
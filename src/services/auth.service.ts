import { supabase } from '../config/database';

export const registerUser = async (email: string, password: string) => {
  // Supabase maneja la encriptación por nosotros
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) throw error;
  return data;
};
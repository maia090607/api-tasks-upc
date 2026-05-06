import { supabase } from '../config/database';
import { CreateTaskInput, UpdateTaskInput } from '../schemas/task.schema';

/**
 * Interfaz que define la estructura de una tarea en la base de datos.
 * Cumple con el Punto 2: TypeScript Strict Mode.
 */
export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  created_at: string;
}

/**
 * Obtiene todas las tareas pertenecientes a un usuario específico.
 */
export const getAllTasks = async (userId: string): Promise<Task[]> => {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Task[];
};

/**
 * Crea una nueva tarea vinculada al ID del usuario autenticado.
 * Se aplica un casting de función (as any) para evitar el error ts(2345).
 */
export const createTask = async (taskData: CreateTaskInput, userId: string): Promise<Task> => {
  const { data, error } = await (supabase
    .from('tasks')
    .insert as any)([{ ...taskData, user_id: userId }])
    .select()
    .single();

  if (error) throw error;
  return data as Task;
};

/**
 * Actualiza una tarea existente validando que pertenezca al usuario.
 */
export const updateTask = async (
  id: string, 
  userId: string, 
  taskData: UpdateTaskInput
): Promise<Task> => {
  const { data, error } = await (supabase
    .from('tasks')
    .update as any)(taskData)
    .eq('id', id)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) throw error;
  return data as Task;
};

/**
 * Elimina una tarea de la base de datos.
 */
export const deleteTask = async (id: string, userId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id)
    .eq('user_id', userId);

  if (error) throw error;
  return true;
};
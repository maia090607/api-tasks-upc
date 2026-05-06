export interface Task {
  id:          string;
  title:       string;
  description: string | null;
  completed:   boolean;
  priority:    'low' | 'medium' | 'high';
  user_id:     string;
  created_at:  string;
  updated_at:  string;
}

// Usamos Omit en lugar de Pick para que sea más fácil de mantener 
// si agregas más campos opcionales en el futuro.
export type CreateTaskDTO = Pick<Task, 'title' | 'description' | 'priority'>;

// UpdateTaskDTO debe permitir actualizar los campos de creación más el estado de completado
export type UpdateTaskDTO = Partial<CreateTaskDTO & { completed: boolean }>;

// Esta interfaz es vital para el manejo de errores profesional (punto 5 y 6)
export interface ApiResponse<T> {
  success: boolean;
  data?:   T;
  message?: string;
  count?:  number;
  errors?: any[]; // Añadido para capturar los errores de validación de Zod
}
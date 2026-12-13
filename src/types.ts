export interface Task {
    _id: string;
    title: string;
    description: string;
  }
  
  export type NewTask = Omit<Task, "_id">;
  
  export interface LoginPayload {
    email: string;
    password: string;
  }
  
  export interface SignupPayload extends LoginPayload {
    name: string;
  }
  
  export interface AuthResponse {
    success: boolean;
    msg?: string;
    accessToken: string;
  }
  
  // Your backend uses `status` and `result` in the task routes
  export interface TaskListResponse {
    status: boolean;
    result: Task[];
  }
  
  export interface TaskResponse {
    status: boolean;
    result: Task;
  }
  
  export interface MutationResponse {
    status: boolean;
  }
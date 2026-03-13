export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'List' | 'In Progress' | 'Done';

export interface Todo {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  createdAt: number;
}

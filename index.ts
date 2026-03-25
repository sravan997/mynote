export interface Entry {
  id: string;
  type: 'Task' | 'Strategy Idea' | 'Important Note';
  content: string;
  priority: 'High' | 'Medium';
  timestamp: string;
  status: 'Pending' | 'Done';
  starred?: boolean;
  image?: string;
}
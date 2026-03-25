export interface Entry {
  id: string;
  type: 'Task' | 'Idea' | 'Note';
  content: string;
  priority: 'High' | 'Medium';
  timestamp: string;
  status: 'Pending' | 'Done';
  image?: string; // Base64 string for uploaded image
}
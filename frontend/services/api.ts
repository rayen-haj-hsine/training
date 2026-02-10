
export interface Task {
  _id: string;
  title: string;
  description: string;
  completed: boolean;
}

const API_URL = 'http://localhost:3000';

export async function apiFetch<T>(path:string): Promise<T> {
  const response = await fetch(`${API_URL}/${path}`);
    if (!response.ok) throw new Error(`API request failed with status ${response.status}`);
  return response.json() ;
}

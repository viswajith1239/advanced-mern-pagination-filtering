import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export interface DocumentType {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  amount: number;
  createdAt: string;
}

export interface FetchDocumentsResponse {
  total: number;
  page: number;
  limit: number;
  data: DocumentType[];
}

export interface FetchDocumentsParams {
  search?: string;
  startDate?: string;
  endDate?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
  tags?: string;
}

export const fetchDocuments = async (params: FetchDocumentsParams = {}): Promise<FetchDocumentsResponse> => {
  const response = await axios.get<FetchDocumentsResponse>(`${API}/api/documents`, { params });
  return response.data;
};

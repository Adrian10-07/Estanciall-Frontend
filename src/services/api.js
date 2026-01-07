import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

export const reportService = {
  /**
   * Envía el archivo CSV al backend para su análisis
   */
  analyzeReport: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await apiClient.post('/analyze', formData);
      return response.data;
    } catch (error) {
      console.error("Error en reportService:", error);
      throw error;
    }
  },
};
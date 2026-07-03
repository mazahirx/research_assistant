import axios from 'axios';

// Assuming your FastAPI runs on port 8000 locally
const API_BASE_URL = 'http://localhost:8000';

export const uploadDocument = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

export const queryDocument = async (query) => {
    const response = await axios.post(`${API_BASE_URL}/query`, { query });
    return response.data;
};
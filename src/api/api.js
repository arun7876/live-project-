import axios from 'axios';

const predictionApiUrl = import.meta.env.VITE_PREDICTION_API_URL || 'http://localhost:5000';

const api = axios.create({
    baseURL: predictionApiUrl
});

export const getPrediction = async (symptoms) => {
    try {
        const response = await api.post('/predict', { symptoms });
        return response.data;
    } catch (error) {
        console.error('Prediction error:', error);
        throw error;
    }
};

export default api;

import axios from 'axios';

const API_KEY = import.meta.env.VITE_API_KEY;
console.log('Clé API chargée :', API_KEY ? 'OK' : 'NON DÉFINIE');

const api = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  params: {
    appid: API_KEY,
    units: 'metric',
    lang: 'fr'
  }
});

export const getMeteoDakar = async () => {
  try {
    const response = await api.get('/weather', { params: { q: 'Dakar,SN' } });
    return response.data;
  } catch (error) {
    console.error('Erreur API:', error);
    throw error;
  }
};
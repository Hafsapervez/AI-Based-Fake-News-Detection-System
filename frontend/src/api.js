// src/api.js
import axios from 'axios';

const API_URL = "https://fff3862fef01.ngrok-free.app/factcheck";

export const checkFakeNews = async (claim) => {
  const response = await axios.post(API_URL, { claim });
  return response.data;
};


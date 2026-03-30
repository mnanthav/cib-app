/*===========================================================================
  File: ./client/src/utils/api/index.js
  ---------
  Created on: 2026-01-15
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
import axios from "axios";
//------------------------------------------------------------- API instance
const axiosInstance = (
  baseURL, 
  token,
  contentType="application/json; charset=utf-8"
) => {
  // Create a new axios instance with baseUrl and default configs
  const instance = axios.create({
    baseURL,
    timeout: 60000, // Set timeout to 60 seconds
    headers: {
      'Content-Type': contentType,
      "Access-Control-Allow-Origin": "*", // Allow all origins
    },
  });

  // If token is provided, set Authorization header
  instance.interceptors.request.use((config) => {
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  });

  // Handle errors
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      console.error('API Error:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        message: error.message,
        url: error.config?.url,
      });
      return Promise.reject(error);
    }
  );

  // Return the configured axios instance
  return instance;
};

//------------------------------------------------------------- EXPORT api
export default axiosInstance;
//===========================================================================
//-----------------------------
// 
// {/*  */}
/* 
*/
/* 
const api = axios.create({
    baseURL: process.env.REACT_APP_API_BASE_URL,
    timeout: 10000,
    head
    withCredentials: true
});
*/
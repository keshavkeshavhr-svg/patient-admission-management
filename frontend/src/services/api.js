import axios from 'axios';

// Base URL for Django API
const API_BASE_URL = 'https://patient-admission-management-1-du7v.onrender.com/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Patient API functions
const patientAPI = {
  // Get all patients with optional filters and search
  getAllPatients: async (params = {}) => {
    try {
      const response = await api.get('/patients/', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching patients:', error);
      throw error;
    }
  },

  // Get single patient by ID
  getPatientById: async (id) => {
    try {
      const response = await api.get(`/patients/${id}/`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching patient ${id}:`, error);
      throw error;
    }
  },

  // Create new patient
  createPatient: async (patientData) => {
    try {
      const response = await api.post('/patients/', patientData);
      return response.data;
    } catch (error) {
      console.error('Error creating patient:', error);
      throw error;
    }
  },

  // Update patient
  updatePatient: async (id, patientData) => {
    try {
      const response = await api.put(`/patients/${id}/`, patientData);
      return response.data;
    } catch (error) {
      console.error(`Error updating patient ${id}:`, error);
      throw error;
    }
  },

  // Delete patient
  deletePatient: async (id) => {
    try {
      const response = await api.delete(`/patients/${id}/`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting patient ${id}:`, error);
      throw error;
    }
  },

  // Discharge patient
  dischargePatient: async (id) => {
    try {
      const response = await api.post(`/patients/${id}/discharge/`);
      return response.data;
    } catch (error) {
      console.error(`Error discharging patient ${id}:`, error);
      throw error;
    }
  },

  // Search patients by name
  searchPatients: async (searchTerm) => {
    try {
      const response = await api.get('/patients/', {
        params: { search: searchTerm }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching patients:', error);
      throw error;
    }
  },

  // Filter patients
  filterPatients: async (filters) => {
    try {
      const response = await api.get('/patients/', {
        params: filters
      });
      return response.data;
    } catch (error) {
      console.error('Error filtering patients:', error);
      throw error;
    }
  },
};

export default patientAPI;

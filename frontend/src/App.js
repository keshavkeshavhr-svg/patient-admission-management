import React, { useState, useEffect } from 'react';
import './App.css';
import patientAPI from './services/api';

function App() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch patients on component mount
  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await patientAPI.getAllPatients();
      setPatients(data);
    } catch (err) {
      setError('Failed to fetch patients. Make sure Django server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Patient Admission Management System</h1>
        <p>DScribe - Full Stack Developer Intern Task</p>
      </header>

      <main className="App-main">
        <h2>Connection Test</h2>

        {loading && <p>Loading patients...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && (
          <div>
            <p className="success">✅ Connected to Django Backend Successfully!</p>
            <p>Total Patients: {patients.length}</p>

            {patients.length > 0 && (
              <div className="patient-list">
                <h3>Patients:</h3>
                <ul>
                  {patients.map((patient) => (
                    <li key={patient.id}>
                      {patient.name} - {patient.age} years - {patient.ward} - {patient.status}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;


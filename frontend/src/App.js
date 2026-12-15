import React, { useState, useEffect } from 'react';
import './App.css';
import patientAPI from './services/api';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import PatientList from './components/PatientList';

function App() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    ward: '',
    department: '',
    doctor: '',
    status: ''
  });

  // Fetch patients on component mount and when filters/search change
  useEffect(() => {
    fetchPatients();
  }, [searchTerm, filters]);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError(null);

      // Build query params
      const params = { ...filters };
      if (searchTerm) {
        params.search = searchTerm;
      }

      // Remove empty filters
      Object.keys(params).forEach(key => {
        if (!params[key]) delete params[key];
      });

      const data = await patientAPI.getAllPatients(params);
      setPatients(data);
    } catch (err) {
      setError('Failed to fetch patients. Make sure Django server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      ward: '',
      department: '',
      doctor: '',
      status: ''
    });
  };

  const handleEdit = (patient) => {
    // TODO: Open edit modal
    console.log('Edit patient:', patient);
    alert(`Edit functionality coming in next module!\nPatient: ${patient.name}`);
  };

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete patient "${name}"?\n\nThis action cannot be undone.`
    );

    if (confirmed) {
      try {
        await patientAPI.deletePatient(id);
        alert(`Patient "${name}" has been deleted successfully.`);
        fetchPatients(); // Refresh the list
      } catch (err) {
        alert('Failed to delete patient. Please try again.');
        console.error(err);
      }
    }
  };

  const handleDischarge = async (id, name) => {
    const confirmed = window.confirm(
      `Mark patient "${name}" as Discharged?`
    );

    if (confirmed) {
      try {
        await patientAPI.dischargePatient(id);
        alert(`Patient "${name}" has been marked as discharged.`);
        fetchPatients(); // Refresh the list
      } catch (err) {
        alert('Failed to discharge patient. Please try again.');
        console.error(err);
      }
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Patient Admission Management System</h1>
        <p>DScribe - Full Stack Developer Intern Task</p>
      </header>

      <main className="App-main">
        <div className="dashboard-header">
          <h2>Patient Dashboard</h2>
          <button className="btn-add-patient">
            + Add New Patient
          </button>
        </div>

        <SearchBar onSearch={handleSearch} />

        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />

        {loading && (
          <div className="loading">
            <p>Loading patients...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="patient-count">
              <p>Total Patients: <strong>{patients.length}</strong></p>
            </div>

            <PatientList
              patients={patients}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onDischarge={handleDischarge}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;



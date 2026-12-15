import React from 'react';
import './PatientList.css';

function PatientList({ patients, onEdit, onDelete, onDischarge }) {
  if (patients.length === 0) {
    return (
      <div className="no-patients">
        <p>No patients found. Add a new patient to get started.</p>
      </div>
    );
  }

  return (
    <div className="patient-list">
      <div className="patient-grid">
        {patients.map((patient) => (
          <div key={patient.id} className="patient-card">
            <div className="patient-header">
              <h3>{patient.name}</h3>
              <span className={`status-badge ${patient.status.toLowerCase()}`}>
                {patient.status}
              </span>
            </div>

            <div className="patient-info">
              <div className="info-row">
                <span className="label">Age:</span>
                <span className="value">{patient.age} years</span>
              </div>

              <div className="info-row">
                <span className="label">Gender:</span>
                <span className="value">{patient.gender}</span>
              </div>

              <div className="info-row">
                <span className="label">Ward:</span>
                <span className="value">{patient.ward}</span>
              </div>

              <div className="info-row">
                <span className="label">Department:</span>
                <span className="value">{patient.department}</span>
              </div>

              <div className="info-row">
                <span className="label">Doctor:</span>
                <span className="value">{patient.doctor}</span>
              </div>

              <div className="info-row">
                <span className="label">Admission Date:</span>
                <span className="value">
                  {new Date(patient.admission_date).toLocaleDateString('en-IN')}
                </span>
              </div>
            </div>

            <div className="patient-actions">
              {patient.status === 'Admitted' && (
                <button
                  className="btn btn-discharge"
                  onClick={() => onDischarge(patient.id, patient.name)}
                  title="Mark as Discharged"
                >
                  Discharge
                </button>
              )}

              <button
                className="btn btn-edit"
                onClick={() => onEdit(patient)}
                title="Edit Patient"
              >
                Edit
              </button>

              <button
                className="btn btn-delete"
                onClick={() => onDelete(patient.id, patient.name)}
                title="Delete Patient"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PatientList;

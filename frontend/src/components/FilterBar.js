import React from 'react';
import './FilterBar.css';

function FilterBar({ filters, onFilterChange, onClearFilters }) {
  const wards = ['General Ward', 'ICU', 'Private Ward', 'Emergency Ward', 'Pediatric Ward'];
  const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'General Medicine', 'Surgery', 'Emergency'];
  const doctors = ['Dr. Sharma', 'Dr. Patel', 'Dr. Kumar', 'Dr. Singh', 'Dr. Reddy', 'Dr. Gupta', 'Dr. Mehta'];
  const statuses = ['Admitted', 'Discharged'];

  const handleFilterChange = (filterType, value) => {
    onFilterChange(filterType, value);
  };

  const hasActiveFilters = filters.ward || filters.department || filters.doctor || filters.status;

  return (
    <div className="filter-bar">
      <div className="filter-title">
        <h3>Filter Patients</h3>
        {hasActiveFilters && (
          <button className="clear-filters-btn" onClick={onClearFilters}>
            Clear All Filters
          </button>
        )}
      </div>

      <div className="filter-controls">
        <div className="filter-group">
          <label>Ward:</label>
          <select
            value={filters.ward || ''}
            onChange={(e) => handleFilterChange('ward', e.target.value)}
          >
            <option value="">All Wards</option>
            {wards.map((ward) => (
              <option key={ward} value={ward}>{ward}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Department:</label>
          <select
            value={filters.department || ''}
            onChange={(e) => handleFilterChange('department', e.target.value)}
          >
            <option value="">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Doctor:</label>
          <select
            value={filters.doctor || ''}
            onChange={(e) => handleFilterChange('doctor', e.target.value)}
          >
            <option value="">All Doctors</option>
            {doctors.map((doctor) => (
              <option key={doctor} value={doctor}>{doctor}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Status:</label>
          <select
            value={filters.status || ''}
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="">All Status</option>
            {statuses.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;

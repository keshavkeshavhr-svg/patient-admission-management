import React, { useState, useEffect } from 'react';
import './PatientForm.css';

function PatientForm({ patient, onSubmit, onCancel }) {
  const isEditMode = !!patient;

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    ward: '',
    department: '',
    doctor: '',
    admission_date: '',
    status: 'Admitted'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Populate form if editing
  useEffect(() => {
    if (patient) {
      setFormData({
        name: patient.name || '',
        age: patient.age || '',
        gender: patient.gender || '',
        ward: patient.ward || '',
        department: patient.department || '',
        doctor: patient.doctor || '',
        admission_date: patient.admission_date || '',
        status: patient.status || 'Admitted'
      });
    }
  }, [patient]);

  const wards = ['General Ward', 'ICU', 'Private Ward', 'Emergency Ward', 'Pediatric Ward'];
  const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'General Medicine', 'Surgery', 'Emergency'];
  const doctors = ['Dr. Sharma', 'Dr. Patel', 'Dr. Kumar', 'Dr. Singh', 'Dr. Reddy', 'Dr. Gupta', 'Dr. Mehta'];
  const genders = ['Male', 'Female', 'Other'];
  const statuses = ['Admitted', 'Discharged'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Name validation - letters only
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (!/^[a-zA-Z\s.]+$/.test(formData.name)) {
      newErrors.name = 'Name must contain only letters, spaces, and periods';
    }

    // Age validation
    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (formData.age < 0) {
      newErrors.age = 'Age cannot be negative';
    } else if (formData.age > 120) {
      newErrors.age = 'Age cannot exceed 120';
    }

    // Gender validation
    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }

    // Ward validation
    if (!formData.ward) {
      newErrors.ward = 'Ward is required';
    }

    // Department validation
    if (!formData.department) {
      newErrors.department = 'Department is required';
    }

    // Doctor validation
    if (!formData.doctor) {
      newErrors.doctor = 'Doctor is required';
    }

    // Admission date validation
    if (!formData.admission_date) {
      newErrors.admission_date = 'Admission date is required';
    } else {
      const selectedDate = new Date(formData.admission_date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate > today) {
        newErrors.admission_date = 'Admission date cannot be in the future';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="patient-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <h3>Patient Information</h3>

        <div className="form-group">
          <label htmlFor="name">Name <span className="required">*</span></label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter patient name"
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="age">Age <span className="required">*</span></label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="0-120"
              min="0"
              max="120"
              className={errors.age ? 'error' : ''}
            />
            {errors.age && <span className="error-message">{errors.age}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="gender">Gender <span className="required">*</span></label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className={errors.gender ? 'error' : ''}
            >
              <option value="">Select Gender</option>
              {genders.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
            {errors.gender && <span className="error-message">{errors.gender}</span>}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Hospital Details</h3>

        <div className="form-group">
          <label htmlFor="ward">Ward <span className="required">*</span></label>
          <select
            id="ward"
            name="ward"
            value={formData.ward}
            onChange={handleChange}
            className={errors.ward ? 'error' : ''}
          >
            <option value="">Select Ward</option>
            {wards.map(w => (
              <option key={w} value={w}>{w}</option>
            ))}
          </select>
          {errors.ward && <span className="error-message">{errors.ward}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="department">Department <span className="required">*</span></label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className={errors.department ? 'error' : ''}
          >
            <option value="">Select Department</option>
            {departments.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          {errors.department && <span className="error-message">{errors.department}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="doctor">Doctor <span className="required">*</span></label>
          <select
            id="doctor"
            name="doctor"
            value={formData.doctor}
            onChange={handleChange}
            className={errors.doctor ? 'error' : ''}
          >
            <option value="">Select Doctor</option>
            {doctors.map(doc => (
              <option key={doc} value={doc}>{doc}</option>
            ))}
          </select>
          {errors.doctor && <span className="error-message">{errors.doctor}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="admission_date">Admission Date <span className="required">*</span></label>
            <input
              type="date"
              id="admission_date"
              name="admission_date"
              value={formData.admission_date}
              onChange={handleChange}
              max={new Date().toISOString().split('T')[0]}
              className={errors.admission_date ? 'error' : ''}
            />
            {errors.admission_date && <span className="error-message">{errors.admission_date}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="status">Status <span className="required">*</span></label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              {statuses.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn-cancel"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : (isEditMode ? 'Update Patient' : 'Add Patient')}
        </button>
      </div>
    </form>
  );
}

export default PatientForm;

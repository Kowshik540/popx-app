import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileFrame from '../components/MobileFrame';
import './Register.css';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Navigate to account settings after registration
    navigate('/account', { state: { user: formData } });
  };

  return (
    <MobileFrame>
      <div className="register-container">
        <h1 className="register-title">
          Create your<br />PopX account
        </h1>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="field-label">Full Name*</label>
            <input
              type="text"
              name="fullName"
              placeholder="Marry Doe"
              className="field-input"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label className="field-label">Phone number*</label>
            <input
              type="tel"
              name="phone"
              placeholder="Marry Doe"
              className="field-input"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label className="field-label">Email address*</label>
            <input
              type="email"
              name="email"
              placeholder="Marry Doe"
              className="field-input"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label className="field-label">Password*</label>
            <input
              type="password"
              name="password"
              placeholder="Marry Doe"
              className="field-input"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label className="field-label">Company name</label>
            <input
              type="text"
              name="company"
              placeholder="Marry Doe"
              className="field-input"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="agency-field">
            <p className="agency-label">
              Are you an Agency?<span className="required-star">*</span>
            </p>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                Yes
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                No
              </label>
            </div>
          </div>

          <button type="submit" className="submit-btn">
            Create Account
          </button>
        </form>
      </div>
    </MobileFrame>
  );
}

export default Register;

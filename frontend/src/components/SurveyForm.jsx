// SurveyForm.jsx
// Authors: Caroline Kung, Cynthia Kirupakaran
// Course: SWE645 - Component Based Software Development
// Purpose: React form component for new and edit student survey submissions

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:30800';

const CAMPUS_LIKES = ['Students', 'Location', 'Campus', 'Atmosphere', 'Dorm Rooms', 'Sports'];
const INTEREST_SOURCES = ['Friends', 'Television', 'Internet', 'Other'];
const LIKELIHOOD = ['Very Likely', 'Likely', 'Unlikely'];

const initialForm = {
  first_name: '', last_name: '', street_address: '', city: '', state: '', zip: '',
  telephone: '', email: '', date_of_survey: '', campus_likes: '',
  interest_source: '', recommend_likelihood: '',
};

const styles = {
  form: { backgroundColor: '#f9f9f9', padding: '25px', borderRadius: '8px', border: '1px solid #ddd' },
  row: { display: 'flex', gap: '15px', marginBottom: '15px', flexWrap: 'wrap' },
  field: { display: 'flex', flexDirection: 'column', flex: 1, minWidth: '200px' },
  label: { fontWeight: 'bold', marginBottom: '5px', color: '#333' },
  input: { padding: '8px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px' },
  section: { marginBottom: '20px' },
  sectionTitle: { fontWeight: 'bold', marginBottom: '10px', color: '#2e7d32', fontSize: '16px' },
  checkboxRow: { display: 'flex', flexWrap: 'wrap', gap: '10px' },
  checkboxLabel: { display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' },
  radioLabel: { display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', marginRight: '15px' },
  submitBtn: { backgroundColor: '#2e7d32', color: 'white', padding: '12px 30px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' },
  resetBtn: { backgroundColor: '#888', color: 'white', padding: '12px 30px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', marginLeft: '10px' },
  success: { backgroundColor: '#d4edda', color: '#155724', padding: '12px', borderRadius: '5px', marginBottom: '15px' },
  error: { backgroundColor: '#f8d7da', color: '#721c24', padding: '12px', borderRadius: '5px', marginBottom: '15px' },
};

export default function SurveyForm({ editingSurvey, onDone }) {
  const [form, setForm] = useState(initialForm);
  const [selectedLikes, setSelectedLikes] = useState([]);
  const [message, setMessage] = useState(null);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (editingSurvey) {
      setForm(editingSurvey);
      setSelectedLikes(editingSurvey.campus_likes ? editingSurvey.campus_likes.split(',').map(s => s.trim()) : []);
    } else {
      setForm(initialForm);
      setSelectedLikes([]);
    }
  }, [editingSurvey]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLikeToggle = (like) => {
    const updated = selectedLikes.includes(like)
      ? selectedLikes.filter(l => l !== like)
      : [...selectedLikes, like];
    setSelectedLikes(updated);
    setForm({ ...form, campus_likes: updated.join(', ') });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSurvey) {
        await axios.put(`${API_URL}/surveys/${editingSurvey.id}`, form);
        setMessage('Survey updated successfully!');
      } else {
        await axios.post(`${API_URL}/surveys/`, form);
        setMessage('Survey submitted successfully!');
        setForm(initialForm);
        setSelectedLikes([]);
      }
      setIsError(false);
      if (onDone) setTimeout(onDone, 1500);
    } catch (err) {
      setMessage('Error submitting survey. Please try again.');
      setIsError(true);
    }
  };

  return (
    <div style={styles.form}>
      <h2 style={{ color: '#2e7d32', marginBottom: '20px' }}>
        {editingSurvey ? 'Edit Survey' : 'Student Survey Form'}
      </h2>
      {message && <div style={isError ? styles.error : styles.success}>{message}</div>}
      <form onSubmit={handleSubmit}>
        <div style={styles.row}>
          {[['first_name', 'First Name'], ['last_name', 'Last Name']].map(([name, label]) => (
            <div key={name} style={styles.field}>
              <label style={styles.label}>{label} *</label>
              <input style={styles.input} name={name} value={form[name]} onChange={handleChange} required />
            </div>
          ))}
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Street Address *</label>
            <input style={styles.input} name="street_address" value={form.street_address} onChange={handleChange} required />
          </div>
        </div>
        <div style={styles.row}>
          {[['city', 'City'], ['state', 'State'], ['zip', 'Zip Code']].map(([name, label]) => (
            <div key={name} style={styles.field}>
              <label style={styles.label}>{label} *</label>
              <input style={styles.input} name={name} value={form[name]} onChange={handleChange} required />
            </div>
          ))}
        </div>
        <div style={styles.row}>
          {[['telephone', 'Telephone'], ['email', 'Email'], ['date_of_survey', 'Date of Survey']].map(([name, label]) => (
            <div key={name} style={styles.field}>
              <label style={styles.label}>{label} *</label>
              <input style={styles.input} type={name === 'email' ? 'email' : name === 'date_of_survey' ? 'date' : 'text'} name={name} value={form[name]} onChange={handleChange} required />
            </div>
          ))}
        </div>

        <div style={styles.section}>
          <div style={styles.sectionTitle}>What did you like most about the campus? (select all that apply)</div>
          <div style={styles.checkboxRow}>
            {CAMPUS_LIKES.map(like => (
              <label key={like} style={styles.checkboxLabel}>
                <input type="checkbox" checked={selectedLikes.includes(like)} onChange={() => handleLikeToggle(like)} />
                {like}
              </label>
            ))}
          </div>
        </div>

        <div style={styles.section}>
          <div style={styles.sectionTitle}>How did you become interested in the university? *</div>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {INTEREST_SOURCES.map(src => (
              <label key={src} style={styles.radioLabel}>
                <input type="radio" name="interest_source" value={src} checked={form.interest_source === src} onChange={handleChange} required />
                {src}
              </label>
            ))}
          </div>
        </div>

        <div style={styles.section}>
          <div style={styles.sectionTitle}>How likely are you to recommend this school? *</div>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {LIKELIHOOD.map(opt => (
              <label key={opt} style={styles.radioLabel}>
                <input type="radio" name="recommend_likelihood" value={opt} checked={form.recommend_likelihood === opt} onChange={handleChange} required />
                {opt}
              </label>
            ))}
          </div>
        </div>

        <div>
          <button type="submit" style={styles.submitBtn}>{editingSurvey ? 'Update Survey' : 'Submit Survey'}</button>
          <button type="button" style={styles.resetBtn} onClick={() => { setForm(initialForm); setSelectedLikes([]); setMessage(null); }}>Reset</button>
        </div>
      </form>
    </div>
  );
}

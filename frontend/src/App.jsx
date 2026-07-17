// App.jsx
// Authors: Caroline Kung, Cynthia Kirupakaran
// Course: SWE645 - Component Based Software Development
// Purpose: Main React application component for routing between survey form and survey list views.

import React, { useState } from 'react';
import SurveyForm from './components/SurveyForm';
import SurveyList from './components/SurveyList';

const styles = {
  app: { fontFamily: 'Arial, sans-serif', maxWidth: '900px', margin: '0 auto', padding: '20px' },
  header: { backgroundColor: '#2e7d32', color: 'white', padding: '20px', borderRadius: '8px', marginBottom: '20px', textAlign: 'center' },
  nav: { display: 'flex', gap: '10px', marginBottom: '20px' },
  btn: { padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' },
  activeBtn: { backgroundColor: '#2e7d32', color: 'white' },
  inactiveBtn: { backgroundColor: '#e0e0e0', color: '#333' },
};

export default function App() {
  const [view, setView] = useState('form');
  const [editingSurvey, setEditingSurvey] = useState(null);

  const handleEdit = (survey) => {
    setEditingSurvey(survey);
    setView('form');
  };

  const handleFormDone = () => {
    setEditingSurvey(null);
    setView('list');
  };

  return (
    <div style={styles.app}>
      <div style={styles.header}>
        <h1>George Mason University — Student Survey</h1>
        <p>SWE645 Assignment 3 | Caroline Kung & Cynthia Kirupakaran</p>
      </div>
      <div style={styles.nav}>
        <button style={{ ...styles.btn, ...(view === 'form' ? styles.activeBtn : styles.inactiveBtn) }} onClick={() => { setView('form'); setEditingSurvey(null); }}>
          Submit Survey
        </button>
        <button style={{ ...styles.btn, ...(view === 'list' ? styles.activeBtn : styles.inactiveBtn) }} onClick={() => setView('list')}>
          View All Surveys
        </button>
      </div>
      {view === 'form' ? (
        <SurveyForm editingSurvey={editingSurvey} onDone={handleFormDone} />
      ) : (
        <SurveyList onEdit={handleEdit} />
      )}
    </div>
  );
}

// SurveyList.jsx
// Authors: Caroline Kung, Cynthia Kirupakaran
// Course: SWE645 - Component Based Software Development
// Purpose: React component to display all submitted surveys, with the option to edit or delete each entry.

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:30800';

const styles = {
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  th: { backgroundColor: '#2e7d32', color: 'white', padding: '10px', textAlign: 'left', fontSize: '13px' },
  td: { padding: '10px', borderBottom: '1px solid #ddd', fontSize: '13px' },
  editBtn: { backgroundColor: '#28a745', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', marginRight: '5px' },
  deleteBtn: { backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' },
  empty: { textAlign: 'center', padding: '40px', color: '#888' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' },
};

export default function SurveyList({ onEdit }) {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSurveys = async () => {
    try {
      const res = await axios.get(`${API_URL}/surveys/`);
      setSurveys(res.data);
    } catch (err) {
      console.error('Error fetching surveys:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSurveys(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this survey?')) return;
    try {
      await axios.delete(`${API_URL}/surveys/${id}`);
      setSurveys(surveys.filter(s => s.id !== id));
    } catch (err) {
      alert('Error deleting survey.');
    }
  };

  if (loading) return <p>Loading surveys...</p>;

  return (
    <div>
      <div style={styles.header}>
        <h2 style={{ color: '#2e7d32' }}>All Surveys ({surveys.length})</h2>
        <button onClick={fetchSurveys} style={{ padding: '8px 15px', cursor: 'pointer' }}>Refresh</button>
      </div>
      {surveys.length === 0 ? (
        <div style={styles.empty}>No surveys submitted yet.</div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={styles.table}>
            <thead>
              <tr>
                {['ID', 'Name', 'City, State', 'Email', 'Date', 'Likes', 'Heard From', 'Recommend', 'Actions'].map(h => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {surveys.map(s => (
                <tr key={s.id} style={{ backgroundColor: s.id % 2 === 0 ? '#f9f9f9' : 'white' }}>
                  <td style={styles.td}>{s.id}</td>
                  <td style={styles.td}>{s.first_name} {s.last_name}</td>
                  <td style={styles.td}>{s.city}, {s.state}</td>
                  <td style={styles.td}>{s.email}</td>
                  <td style={styles.td}>{s.date_of_survey}</td>
                  <td style={styles.td}>{s.campus_likes}</td>
                  <td style={styles.td}>{s.interest_source}</td>
                  <td style={styles.td}>{s.recommend_likelihood}</td>
                  <td style={styles.td}>
                    <button style={styles.editBtn} onClick={() => onEdit(s)}>Edit</button>
                    <button style={styles.deleteBtn} onClick={() => handleDelete(s.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

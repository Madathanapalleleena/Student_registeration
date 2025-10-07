import React, { useState } from 'react';
import './App.css';

function App() {
  const [form, setForm] = useState({ name: '', rollNo: '', gender: '', skills: [] });
  const [message, setMessage] = useState(null);
  const API = process.env.REACT_APP_API_URL || 'http://localhost:4000';

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSkills = (e) => {
    const { value, checked } = e.target;
    setForm(prev => ({
      ...prev,
      skills: checked ? [...prev.skills, value] : prev.skills.filter(s => s !== value)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      setMessage('Student saved!');
      setForm({ name: '', rollNo: '', gender: '', skills: [] });
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="form-container">
      <h2>Student Registration</h2>
      {message && <p className="msg">{message}</p>}
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Roll No</label>
        <input name="rollNo" value={form.rollNo} onChange={handleChange} required />

        <label>Gender</label>
        <div className="radio-group">
          <label><input type="radio" name="gender" value="Male" checked={form.gender === 'Male'} onChange={handleChange} /> Male</label>
          <label><input type="radio" name="gender" value="Female" checked={form.gender === 'Female'} onChange={handleChange} /> Female</label>
        </div>

        <label>Skills</label>
        <div className="checkbox-group">
          {['C', 'C++', 'Java', 'JS', 'Ruby'].map(s => (
            <label key={s}><input type="checkbox" value={s} checked={form.skills.includes(s)} onChange={handleSkills} /> {s}</label>
          ))}
        </div>

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default App;

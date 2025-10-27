// UserForm.jsx

import React, { useState } from 'react';
import './UserForm.css';

const UserForm = () => {
  // State untuk daftar pengguna
  const [users, setUsers] = useState([]);

  // State untuk input form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // State untuk validasi error
  const [errors, setErrors] = useState({});

  // Fungsi validasi
  const validateForm = () => {
    const newErrors = {};
    if (!name) newErrors.name = 'Nama tidak boleh kosong';
    if (!email) {
      newErrors.email = 'Email tidak boleh kosong';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Format email tidak valid';
    }
    if (!age) {
      newErrors.age = 'Usia tidak boleh kosong';
    } else if (isNaN(age) || age <= 0) {
      newErrors.age = 'Usia harus angka positif';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Buat user baru
      const newUser = {
        id: Date.now(),
        name,
        email,
        age: parseInt(age),
        isSubscribed,
        registeredAt: new Date().toISOString()
      };

      // Update state users (functional update)
      setUsers(prevUsers => [...prevUsers, newUser]);

      // Reset form
      setName('');
      setEmail('');
      setAge('');
      setIsSubscribed(false);
      setErrors({});
    }
  };

  // Delete user
  const deleteUser = (userId) => {
    setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="user-form" noValidate>
        <h2>Registrasi Pengguna</h2>

        <div className="form-group">
          <label htmlFor="name">Nama:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama"
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Masukkan email"
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="age">Usia:</label>
          <input
            type="number"
            id="age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Masukkan usia"
          />
          {errors.age && <p className="error-text">{errors.age}</p>}
        </div>

        <div className="form-group form-group-checkbox">
          <label>
            <input
              type="checkbox"
              checked={isSubscribed}
              onChange={(e) => setIsSubscribed(e.target.checked)}
            />
            Subscribe to newsletter
          </label>
        </div>

        <button type="submit" className="submit-btn">
          Tambah User
        </button>
      </form>

      <div className="user-list-container">
        <h3>Daftar Pengguna</h3>
        {users.length === 0 ? (
          <p>Belum ada pengguna yang terdaftar.</p>
        ) : (
          <div className="user-grid">
            {users.map(user => (
              <div key={user.id} className="user-card">
                <button
                  onClick={() => deleteUser(user.id)}
                  className="delete-user-btn"
                >
                  &times;
                </button>
                <h4>{user.name}</h4>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Usia:</strong> {user.age}</p>
                <p>
                  <strong>Terdaftar:</strong>{' '}
                  {new Date(user.registeredAt).toLocaleDateString()}
                </p>
                <p>
                  <strong>Subscribe:</strong> {user.isSubscribed ? 'Ya' : 'Tidak'}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserForm;
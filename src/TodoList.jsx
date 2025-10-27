// TodoList.jsx

import React, { useState, useMemo } from 'react';
import './TodoList.css'; // Kita akan buat file ini di langkah berikutnya

const TodoList = () => {
  const [todos, setTodos] = useState([
    // Contoh data awal agar tidak kosong
    { id: 1, text: 'Belajar React Hooks', completed: false },
    { id: 2, text: 'Buat proyek TodoList', completed: true },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed

  // --- Implement Functions ---

  // 1. Menambah Todo baru
  const handleAddTodo = (e) => {
    e.preventDefault(); // Mencegah form refresh halaman
    if (inputValue.trim() === '') return; // Jangan tambah jika input kosong

    const newTodo = {
      id: Date.now(), // ID unik sederhana
      text: inputValue,
      completed: false,
    };

    // Menambah todo baru di atas daftar (fungsional update)
    setTodos(prevTodos => [newTodo, ...prevTodos]);
    setInputValue(''); // Reset input field
  };

  // 2. Toggle status Selesai/Belum
  const handleToggleComplete = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // 3. Menghapus Todo
  const handleDeleteTodo = (id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  // --- Kalkulasi & Filtering (Optimized) ---

  // 4. Memoized list untuk todos yang difilter
  const filteredTodos = useMemo(() => {
    // console.log('Calculating filtered todos...'); // Untuk cek performa
    if (filter === 'active') {
      return todos.filter(todo => !todo.completed);
    }
    if (filter === 'completed') {
      return todos.filter(todo => todo.completed);
    }
    return todos; // 'all'
  }, [todos, filter]); // Hanya kalkulasi ulang jika todos atau filter berubah

  // 5. Memoized untuk statistik
  const activeCount = useMemo(() => {
    return todos.filter(todo => !todo.completed).length;
  }, [todos]); // Hanya kalkulasi ulang jika todos berubah

  const totalCount = todos.length;

  // --- Implement UI ---

  return (
    <div className="todo-container">
      <header className="todo-header">
        <h1>Daftar Tugasku</h1>
      </header>

      {/* Input untuk menambah todo baru */}
      <form className="todo-form" onSubmit={handleAddTodo}>
        <input
          type="text"
          className="todo-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Apa yang akan kamu lakukan?"
        />
        <button type="submit" className="add-btn">
          Tambah
        </button>
      </form>

      {/* Tombol Filter */}
      <div className="filter-tabs">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Semua
        </button>
        <button
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Aktif
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Selesai
        </button>
      </div>

      {/* List todo items */}
      <ul className="todo-list">
        {filteredTodos.length === 0 ? (
          <p className="empty-state">
            {filter === 'completed' ? 'Tidak ada tugas selesai.' : 'Tidak ada tugas.'}
          </p>
        ) : (
          filteredTodos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <label className="todo-label">
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo.id)}
                />
                {/* Ini adalah checkbox kustom untuk estetika */}
                <span className="custom-checkbox"></span>
                <span className="todo-text">{todo.text}</span>
              </label>
              <button onClick={() => handleDeleteTodo(todo.id)} className="delete-btn">
                &times;
              </button>
            </li>
          ))
        )}
      </ul>

      {/* Counter total todos dan active todos */}
      <footer className="todo-stats">
        <p>Total Tugas: <strong>{totalCount}</strong></p>
        <p>Tugas Aktif: <strong>{activeCount}</strong></p>
      </footer>
    </div>
  );
};

export default TodoList;
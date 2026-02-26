import React, { useState, ChangeEvent, FormEvent } from 'react';
import './App.css';

interface Task {
  id: number | null;
  task: string;
  category: string;
}

const App: React.FC = () => {
  const [data, setData] = useState<Task[]>([
    { id: 1, task: 'Implement TypeScript Refactor', category: 'Engineering' }
  ]);

  const [form, setForm] = useState<Task>({ 
    id: null, 
    task: '', 
    category: '' 
  });

  const [isEdit, setIsEdit] = useState<boolean>(false);

  const handleInput = (e: ChangeEvent<HTMLInputElement>): void => {
    setForm({ 
      ...form, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!form.task || !form.category) return;

    if (isEdit) {
      setData(data.map((item) => (item.id === form.id ? form : item)));
      setIsEdit(false);
    } else {
      const newTask: Task = { 
        ...form, 
        id: Date.now() 
      };
      setData([...data, newTask]);
    }
    setForm({ id: null, task: '', category: '' });
  };

  const startEdit = (item: Task): void => {
    setIsEdit(true);
    setForm(item);
  };

  const deleteData = (id: number | null): void => {
    if (id === null) return;
    setData(data.filter((item) => item.id !== id));
  };

  return (
    <div className="crud-container">
      <h2>CRUD TESTING ISD</h2>
      
      <form className="crud-form" onSubmit={handleSubmit}>
        <input 
          className="crud-input"
          name="task" 
          placeholder="Task Name" 
          value={form.task} 
          onChange={handleInput} 
        />
        <input 
          className="crud-input"
          name="category" 
          placeholder="Category" 
          value={form.category} 
          onChange={handleInput} 
        />
        <button type="submit" className={isEdit ? "btn-update" : "btn-add"}>
          {isEdit ? 'Update' : 'Add Task'}
        </button>
      </form>

      <div className="table-responsive">
        <table className="crud-table">
          <thead>
            <tr>
              <th>Task Description</th>
              <th>Category</th>
              <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td className="task-cell">{item.task}</td>
                <td>
                  <span className="category-badge">{item.category}</span>
                </td>
                <td className="action-btns">
                  <button className="btn-edit" onClick={() => startEdit(item)}>Edit</button>
                  <button className="btn-delete" onClick={() => deleteData(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
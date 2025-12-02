import React, { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

const STORAGE_KEY = 'candiclie_tasks_v1'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('All')
  const [editing, setEditing] = useState(null)

  // Load tasks once
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setTasks(JSON.parse(raw))
    } catch (e) {
      console.error('Failed to load tasks', e)
    }
  }, [])

  // Persist tasks when changed
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (data) => {
    const newTask = { ...data, id: Date.now().toString() }
    setTasks(prev => [newTask, ...prev])
  }

  const updateTask = (id, updated) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t))
    setEditing(null)
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const startEdit = (task) => setEditing(task)
  const cancelEdit = () => setEditing(null)

  const filtered = tasks.filter(t => filter === 'All' ? true : t.status === filter)

  return (
    <div className="container">
      <header className="my-6">
        <h1 className="text-2xl font-semibold">Task Manager</h1>
        <p className="text-sm text-gray-600">Build for CandiClie evaluation</p>
      </header>

      <main className="space-y-4">
        <div className="card">
          <TaskForm onAdd={addTask} editing={editing} onUpdate={updateTask} onCancel={cancelEdit} />
        </div>

        <div className="flex items-center justify-between">
          <div className="space-x-2">
            {['All','Pending','In-Progress','Completed'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded ${filter === f ? 'bg-blue-600 text-white' : 'bg-white border'}`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="text-sm text-gray-700">
            Total: {tasks.length} | Showing: {filtered.length}
          </div>
        </div>

        <div className="card">
          <TaskList tasks={filtered} onDelete={deleteTask} onEdit={startEdit} onToggleStatus={(id,status)=>updateTask(id,{status})} />
        </div>
      </main>

      <footer className="text-center text-sm text-gray-500 mt-6">
        Data stored in browser localStorage
      </footer>
    </div>
  )
}

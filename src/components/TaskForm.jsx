import React, { useState, useEffect } from 'react'

export default function TaskForm({ onAdd, editing, onUpdate, onCancel }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('Pending')

  useEffect(() => {
    if (editing) {
      setTitle(editing.title || '')
      setDescription(editing.description || '')
      setStatus(editing.status || 'Pending')
    } else {
      setTitle('')
      setDescription('')
      setStatus('Pending')
    }
  }, [editing])

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return alert('Please enter a title')
    const payload = { title: title.trim(), description: description.trim(), status }
    if (editing) {
      onUpdate(editing.id, payload)
    } else {
      onAdd(payload)
      // clear
      setTitle('')
      setDescription('')
      setStatus('Pending')
    }
  }

  return (
    <form onSubmit={submit}>
      <h2 className="text-lg font-medium">{editing ? 'Edit Task' : 'New Task'}</h2>

      <div className="mt-3">
        <input
          className="form-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
        />
      </div>

      <div className="mt-3">
        <textarea
          className="form-input"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
        />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <select className="form-input w-1/3" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Pending</option>
          <option>In-Progress</option>
          <option>Completed</option>
        </select>

        <div className="space-x-2">
          <button type="submit" className="btn btn-primary">
            {editing ? 'Update' : 'Add'}
          </button>
          {editing && (
            <button type="button" className="btn btn-alt" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  )
}

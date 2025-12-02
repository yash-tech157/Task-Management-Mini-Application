import React from 'react'

function TaskItem({ task, onDelete, onEdit, onToggleStatus }) {
  return (
    <div className="flex items-start justify-between border-b py-3">
      <div>
        <h3 className="font-semibold">{task.title}</h3>
        {task.description && <p className="text-sm text-gray-600 mt-1">{task.description}</p>}
        <div className="text-xs text-gray-500 mt-1">Status: <strong>{task.status}</strong></div>
      </div>

      <div className="flex flex-col items-end space-y-2">
        <select
          value={task.status}
          onChange={(e) => onToggleStatus(task.id, e.target.value)}
          className="form-input w-40"
        >
          <option>Pending</option>
          <option>In-Progress</option>
          <option>Completed</option>
        </select>

        <div className="flex space-x-2">
          <button className="px-3 py-1 border rounded" onClick={() => onEdit(task)}>Edit</button>
          <button className="btn btn-danger" onClick={() => onDelete(task.id)}>Delete</button>
        </div>
      </div>
    </div>
  )
}

export default function TaskList({ tasks, onDelete, onEdit, onToggleStatus }) {
  if (!tasks || tasks.length === 0) {
    return <div className="text-center text-gray-500 py-6">No tasks to show</div>
  }

  return (
    <div className="space-y-2">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} onDelete={onDelete} onEdit={onEdit} onToggleStatus={onToggleStatus} />
      ))}
    </div>
  )
}

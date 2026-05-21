import React from 'react'

const TodoItem = ({ todo, deleteTodo, toggleTodo, editTodo }) => {
  const [isEditing, setIsEditing] = React.useState(false)
  const [editText, setEditText] = React.useState(todo.text)

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleSave = () => {
    editTodo(todo.id, editText)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }

  return (
    <div className={`flex items-center justify-between p-4 rounded-xl ${todo.completed ? 'bg-green-100' : 'bg-gray-100'}`}>
      {isEditing ? (
        <input
          type='text'
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className='flex-1 border border-gray-300 p-2 rounded-xl outline-none'
        />
      ) : (
        <p className={`${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
          {todo.text}
        </p>
      )}
      <div className='flex gap-2'>
        {isEditing ? (
          <>
            <button onClick={handleSave} className='bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition'>
              Save
            </button>
            <button onClick={handleCancel} className='bg-gray-600 text-white px-4 py-2 rounded-xl hover:bg-gray-700 transition'>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button onClick={handleEdit} className='bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition'>
              Edit
            </button>
            <button onClick={() => toggleTodo(todo.id)} className={`px-4 py-2 rounded-xl transition ${todo.completed ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-green-600 hover:bg-green-700'} text-white`}>
              {todo.completed ? 'Mark Pending' : 'Mark Completed'}
            </button>
            <button onClick={() => deleteTodo(todo.id)} className='bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700 transition'>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TodoItem
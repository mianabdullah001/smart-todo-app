import React from 'react'

const TodoForm = ({ addTodo }) => {

  const [task, setTask] = React.useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    addTodo(task)
    setTask('')
  }
   return (
    <form onSubmit={handleSubmit} className='flex gap-3'>

      <input
        type='text'
        placeholder='Enter your task...'
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className='flex-1 border border-gray-300 p-3 rounded-xl outline-none'
      />

      <button className='bg-blue-600 text-white px-6 rounded-xl hover:bg-blue-700 transition'>
        Add
      </button>

    </form>
  )
}

export default TodoForm
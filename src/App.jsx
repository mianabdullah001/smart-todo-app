import React from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import SearchBar from './components/SearchBar'
import FilterBar from './components/FilterBar'

const App = () => {

  const [todos, setTodos] = React.useState([])
  const [search, setSearch] = React.useState('')
  const [filter, setFilter] = React.useState('all')

  // Load Todos from LocalStorage
  // React.useEffect(() => {

  //   const savedTodos = localStorage.getItem('todos')

  //   if (savedTodos) {
  //     setTodos(JSON.parse(savedTodos))
  //   } else {
  //     setTodos([])
  //   }

  // }, [])

  // Save Todos to LocalStorage
  React.useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // Add Todo
  const addTodo = (text) => {

    if (text.trim() === '') return

    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    }

    setTodos([newTodo, ...todos])
  }

  // Delete Todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // Toggle Complete
  const toggleTodo = (id) => {

    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  // Edit Todo
  const editTodo = (id, newText) => {

    if (newText.trim() === '') return

    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    )
  }

  // Search + Filter Todos
  const filteredTodos = todos
    .filter(todo =>
      todo.text.toLowerCase().includes(search.toLowerCase())
    )
    .filter(todo => {

      if (filter === 'completed') return todo.completed

      if (filter === 'pending') return !todo.completed

      return true
    })

  return (
    <div className='min-h-screen bg-gray-100 p-6'>

      <div className='max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-lg'>

        <h1 className='text-4xl font-bold text-center mb-6 text-blue-600'>
          Smart Todo App
        </h1>

        <TodoForm addTodo={addTodo} />

        <div className='mt-6 flex flex-col md:flex-row gap-4'>

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <FilterBar
            filter={filter}
            setFilter={setFilter}
          />

        </div>

        <TodoList
          todos={filteredTodos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
        />

      </div>

    </div>
  )
}

export default App
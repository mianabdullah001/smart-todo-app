import TodoItem from './TodoItem'

const TodoList = ({ todos, deleteTodo, toggleTodo, editTodo }) => {

  if (todos.length === 0) {
    return (
      <p className='text-center text-gray-500 mt-8'>
        No Todos Found
      </p>
    )
  }

  return (
    <div className='mt-6 space-y-4'>

      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
        />
      ))}

    </div>
  )
}

export default TodoList
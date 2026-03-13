"use client"
import { type ChangeEventHandler, useState } from 'react'

interface TodoFormProps {
  addTodo: (todo: string) => void
}

const TodoForm = ({ addTodo }: TodoFormProps) => {
  const [todo, setTodo] = useState('')

  const handleTodoFormChanged: ChangeEventHandler<HTMLInputElement> = (event) => {
    setTodo(event.target.value)
  }

  const handleAddTodo = () => {
    if (!todo.trim()) return
    addTodo(todo)
    setTodo('')
  }

  return (
    <>
      <input type="text" onChange={handleTodoFormChanged} value={todo} />
      <button onClick={handleAddTodo}>Add Todo</button>
    </>
  )
}

interface Todo {
  id: number;
  content: string;
}

interface TodoListProps {
  todos: Todo[]
}

const TodoList = ({ todos }: TodoListProps) => {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.content}</li>
      ))}
    </ul>
  )
}

const IndexPage = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, content: 'Todo#1' },
    { id: 2, content: 'Todo#2' },
    { id: 3, content: 'Todo#3' },
  ])

  const [isCheck, setIsCheck] = useState(false)

  const addTodo = (todo: string) => {
    setTodos([{ id: todos.length + 1, content: todo }, ...todos])
  }

  const handleIsCheck: ChangeEventHandler<HTMLInputElement> = (event) => {
    setIsCheck(event.target.checked)
    console.log(isCheck);
    
  }

  return (
    <>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} />

      {isCheck && <div>Checked</div>}

      <input 
        type="checkbox"
        onChange={handleIsCheck}
      />
    </>
  )
}

export default IndexPage
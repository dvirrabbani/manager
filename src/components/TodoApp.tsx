import { useEffect, useMemo, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Todo } from '../types/todo'
import TodoItem from './TodoItem'
import { v4 as uuidv4 } from 'uuid'

export default function TodoApp() {
    const [todos, setTodos] = useLocalStorage<Todo[]>('todos', [])
    // Controlled input state for text field, ephemeral UI state.
    const [text, setText] = useState('')

    // calc the value of remaning(not Completed todos), only when object todos refenece is changing,  
    const remaining = useMemo(() => todos.filter((t) => !t.completed).length, [todos])


    const addTodo = () => {
        const trimmed = text.trim()
        // 
        if (!trimmed) return
        const newTodo: Todo = {
            id: uuidv4(),
            text: trimmed,
            completed: false,
            createdAt: new Date().toISOString(),
        }
        setTodos((prev) => [newTodo, ...prev])
        setText('')
    };

    // pass 
    const toggleTodo = (id: string) => {
        setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
    }

    const deleteTodo = (id: string) => setTodos((prev) => prev.filter((t) => t.id !== id))

    useEffect(() => {
        console.log("has been chagne", remaining)
    }, [remaining])

    return (
        <section className="todo-app">
            <div className="todo-header">
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addTodo()}
                    placeholder="Add a new todo and press Enter"
                    className="todo-input"
                />
                <button onClick={addTodo} className="add-btn">
                    Add
                </button>
            </div>

            <p className="remaining">{remaining} remaining</p>

            <ul className="todo-list">
                {todos.length === 0 ? (
                    <li className="empty">No todos yet — add your first one!</li>
                ) : (
                    todos.map((todo) => (
                        <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
                    ))
                )}
            </ul>

            <div className="todo-footer">
                <button
                    className="clear-btn"
                    onClick={() => setTodos((prev) => prev.filter((t) => !t.completed))}
                >
                    Clear completed
                </button>
                <button className="reset-btn" onClick={() => setTodos([])}>
                    Reset
                </button>
            </div>
        </section>
    )
}

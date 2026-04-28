import React from 'react'
import { useState } from 'react'

const ToDo = () => {
    const [newTodo, setNewTodo] = useState('')
    const [todos, setTodos] = useState([])


    const handleSubmit = (e) => {
        e.preventDefault();
        if (newTodo) {

            setTodos([...todos, { text: newTodo, completed: false }])
            setNewTodo('')
        }
    }
    const handleDelete = (index) => {
        const newTodos = [...todos];
        newTodos[index].completed = !newTodos[index].completed
        setTodos(newTodos)
    }


    return (
        <div>
            <h1>TODo LiST</h1>
            <form onSubmit={handleSubmit}>
                <input type="text"
                    value={newTodo}
                    onChange={(e) => {
                        setNewTodo(e.target.value)
                    }}
                />
                <button type='submite'>Click Me</button>
            </form>
            <ul>
                {todos.map((todo, index) => (
                    <li key={index}><span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>{todo.text}</span>
                        <button onClick={() => {
                            handleDelete(index)
                        }}>
                            Delete
                        </button>
                    </li>

                ))}
            </ul>
        </div>
    )
}

export default ToDo

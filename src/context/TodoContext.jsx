import { createContext, useContext, useState } from "react";

const TodoContext = createContext()

export const TodoProvider = ({ children }) => {

    const [todos, setTodos] = useState([{
        id: 1,
        title: "My Title",
        description: "My Description"
    }])

    const [edit, setEdit] = useState({
        todo: {},
        isEdit: false
    })

    const removeTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id))
    }


    const addTodo = (todo) => {
        setTodos([todo, ...todos])
    }

    const editTodo = (oldTodo) => {
        setEdit({
            todo: oldTodo,
            isEdit: true
        })
    }


    const updateTodo = (updatedTodo) => {
        setTodos(todos.map(todo => todo.id ? updatedTodo : todo))
        setEdit({ todo: {}, isEdit: false })
    }


    return (
        <TodoContext.Provider value={{ todos, removeTodo, addTodo, editTodo, edit, updateTodo }}>
            {children}
        </TodoContext.Provider>
    )
}

export default TodoContext
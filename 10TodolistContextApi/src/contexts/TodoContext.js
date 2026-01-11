import { createContext, useContext } from "react";

export const TodoContext = createContext({
    todos:[
        {
            id:1,
            todoMsg:"Todo msg",
            completed: true
        }
    ],
    addTodo: (todo)=>{},
    updateTodo: (id,todo)=>{},
    deleteTodo: (id)=>{},
    toggleComplete: (id)=>{}
});

export const TodoProvider = TodoContext.Provider 

export const useTodo = ()=>{
    return useContext(TodoContext)
}
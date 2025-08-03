import { color } from "framer-motion";
import { useState, useRef } from "react";
import {TiDeleteOutline} from "react-icons/ti";
import {FaRegEdit} from "react-icons/fa";

function Card(){

    const [todos, setTodos] = useState([]);
    const inputRef = useRef();
    const handleAddTodo = () =>{
        const text = inputRef.current.value;
        const newItem= {completed: false, text} ;
        setTodos([...todos, newItem]);
        inputRef.current.value = "";
    }
    const handleCompleteTodo = (index) =>{
        const newTodos = [...todos];
        newTodos[index].completed = !newTodos[index].completed;
        setTodos(newTodos);
    }
    const handleDeleteTodo = (index) =>{
        const newTodos = [...todos];
        newTodos.splice(index, 1)
        setTodos(newTodos)
    }

    return(
        <div className="card">
            <h2 className="card__title">What's Your Plan Today</h2>
            <div className="card__box">
                <input type="text" placeholder="Add a Todo" className="card__input" ref={inputRef}/>
                <button className="card__btn" onClick={handleAddTodo}>Add Todo</button>
            </div>
        <div/>

            {todos.map(({text, completed}, index) =>{
                return(
                    <div className="tasks" key={index} >
                        <div className="tasks__box">
                            <h3 className={ completed ? "done" :"tasks__task"}  onClick={() => handleCompleteTodo(index)}>{text}</h3>
                            <span className="tasks__icon" key={index} onClick={() => handleDeleteTodo(index)}>X</span>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
export default Card;
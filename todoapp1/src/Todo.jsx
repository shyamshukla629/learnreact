import React,{useState} from 'react'

function Todo() {
  const [task, setTasks] = useState(0)
  const[todos,setTodos]=useState([]);
  const addTodo=()=>{
    if(task.trim()==="")return;
    const newTodo={
      id: Date.now(),
      text: task,
      completed:false,
    };
    setTodos([...todos,newTodo])
    setTasks("");

  };
  const toggleComplete=(id)=>{
    setTodos(todos.map((todo)=>todo.id===id
  ?{...todo ,completed:!todo.completed}:todo)
);
  }
  const deleteTodo=(id)=>{
    setTodos(todos.filter((todo)=>todo.id!==id));
  }
  return (
    <div className="container">
      <h1>React Todo App </h1>
    <div className="input-section">
    <input type="text"
    placeholder="Enter a task"
    value={task} 
    onChange={(e)=>setTask(e.target.value)}
    onKeyDown={(e)=>e.key==="Enter"&& addTodo()}/>
    <button onClick={addTodo}>Submit</button>
    </div>
   <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              onClick={() => toggleComplete(todo.id)}
              className={todo.completed ? "completed" : ""}
            >
              {todo.text}
            </span>

            <button
              className="delete-btn"
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Todo
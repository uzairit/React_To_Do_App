import { useRef, useState } from "react";
import Header from "./components/Header";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";

function App() {
  const todoNameElement = useRef();
  const [todos, setTodo] = useState([]);

  const add = () => {
    setTodo([...todos, todoNameElement.current.value]);
  };

  const del = (index) => {
    setTodo(todos.filter((_, i) => i !== index));
  };

  const edit = (index) => {
    const pr = prompt("Edit Todo", todos[index]);
    if (pr !== null && pr.trim() !== "") {
      const updateTodo = todos.map((item, i) => (i === index ? pr : item));
      setTodo(updateTodo);
    } else {
      alert("Please Fill");
    }
  };

  return (
    <div className="main">
      <Header />
      <AddTodo todoNameElement={todoNameElement} add={add} />
      <TodoItems todos={todos} del={del} edit={edit} />
    </div>
  );
}

export default App;
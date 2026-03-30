import { useState } from "react";
import TodoList from "./components/TodoList";

function App() {
  const [tasks, setTasks] = useState([]);

  return (
    <div>
      <h1>Minha Lista de Tarefas</h1>
      <TodoList tasks={tasks} setTasks={setTasks} />
    </div>
  );
}

export default App;
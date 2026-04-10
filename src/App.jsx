import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task === "" || date === "") return;
    setTodos([...todos, { task, date }]);
    setTask("");
    setDate("");
  };

  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div className="container text-center mt-5">
      <h1 className="mb-5">TODO List</h1>

      {/* Input Row */}
      <div className="row mb-4">
        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Add ToDo here"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <input
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <button className="btn btn-success w-100" onClick={addTodo}>
            Add
          </button>
        </div>
      </div>

      {/* Todo List */}
      {todos.map((todo, index) => (
        <div className="row align-items-center mb-3" key={index}>
          <div className="col-md-5 text-start">
            {todo.task}
          </div>

          <div className="col-md-4">
            {todo.date}
          </div>

          <div className="col-md-3">
            <button
              className="btn btn-danger w-100"
              onClick={() => deleteTodo(index)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
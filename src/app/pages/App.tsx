import "./App.css";
import TodoCard from "./TodoCard";

function App() {
  return (
    <>
      <h1 className="title">To Do</h1>
      <p className="subtitle">Create new list by typing into the empty card.</p>
      <TodoCard></TodoCard>
    </>
  );
}

export default App;

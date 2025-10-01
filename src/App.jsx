import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import './App.css';
import Todoitems from "./components/Todoitems";
function App() {
  const todoList = [
    { todo: "Buy Groceries", dueDate: "2023-10-01" },
    { todo: "Walk the Dog", dueDate: "2023-10-02" },
    { todo: "Read a Book", dueDate: "2023-10-03" }
  ];
  return (
    <center className="todo-container" >
      <AppName />
      <AddTodo />
      <Todoitems todoList={todoList} />
      

    </center>
  );
}

export default App;

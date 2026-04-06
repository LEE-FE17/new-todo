import { useState } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./todoList";
import Filter from "./Filter";
import "./Todo.css";

function Todo() {
  const [todoList, setTodoList] = useState([
    { id: 0, todo: "밥먹기", isComplete: false },
    { id: 1, todo: "밥먹기", isComplete: true },
    { id: 2, todo: "밥먹기", isComplete: false },
  ]);
  const [selectedFilterId, setSelectedFilterId] = useState(0);

  const getFilteredList = () => {
    if (selectedFilterId === 1) {
      return todoList.filter((item) => item.isComplete === false);
    } else if (selectedFilterId === 2) {
      return todoList.filter((item) => item.isComplete === true);
    }
    return todoList;
  };

  return (
    <div className="todo-container">
      <h1>Todo List</h1>
      <Filter selectedFilterId={selectedFilterId} setSelectedFilterId={setSelectedFilterId} />
      <TodoInput todoList={todoList} setTodoList={setTodoList} />
      <TodoList todoList={getFilteredList()} setTodoList={setTodoList} />
    </div>
  );
}

export default Todo;

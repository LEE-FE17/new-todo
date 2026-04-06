import { useState } from "react";

function TodoList({ todoList, setTodoList }) {
  const [editingId, setEditingId] = useState(null);
  const [editInput, setEditInput] = useState("");

  const toggleCheckbox = (id, e) => {
    const newArr = todoList.map((item) => {
      if (item.id === id) {
        return { ...item, isComplete: e.target.checked };
      }
      return item;
    });
    setTodoList(newArr);
  };

  const handleEditButtonClick = (id, todo) => {
    if (editingId === null) {
      setEditInput(todo);
      setEditingId(id);
    } else {
      const newArr = todoList.map((item) => {
        if (item.id === id) {
          return { ...item, todo: editInput };
        }
        return item;
      });
      setTodoList(newArr);
      setEditingId(null);
    }
  };

  const handleDeleteButtonClick = (id) => {
    const newArr = todoList.filter((item) => item.id !== id);
    setTodoList(newArr);
  };

  return (
    <div>
      {todoList.map((item) => (
        <div key={item.id}>
          <input
            type="checkbox"
            checked={item.isComplete}
            onChange={(e) => toggleCheckbox(item.id, e)}
          />
          {editingId === item.id ? (
            <input
              value={editInput}
              onChange={(e) => setEditInput(e.target.value)}
            />
          ) : (
            item.todo
          )}
          <button onClick={() => handleEditButtonClick(item.id, item.todo)}>
            {editingId === item.id ? "✅" : "🔄"}
          </button>
          <button onClick={() => handleDeleteButtonClick(item.id)}>❎</button>
        </div>
      ))}
    </div>
  );
}

export default TodoList;

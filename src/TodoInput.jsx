import { useState, useEffect } from "react";

function generateId() {
  return `${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}

function TodoInput({ todoList, setTodoList }) {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    console.log(inputValue);
  }, [inputValue]);

  useEffect(() => {
    console.log(todoList);
  }, [todoList]);

  const handleClick = () => {
    const newArr = [...todoList];
    newArr.push({ id: generateId(), todo: inputValue, isComplete: false });
    setTodoList(newArr);
  };

  return (
    <div>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="할 일을 입력하세요"
      />
      <button onClick={handleClick}>등록</button>
    </div>
  );
}

export default TodoInput;

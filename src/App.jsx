import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "./Redux/Features/themeSlice";
import { addTodo, deleteTodo } from "./Redux/Features/todoSlice";

const App = () => {
  const [text, SetText] = useState("");
  const theme = useSelector((state) => state.themes);
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const handleTheme = () => {
    dispatch(toggleTheme());
  };

  const handleAddTodo = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      SetText("");
    }
  };

  const handleDeleteTodo = (id) => {
    if (id) {
      dispatch(deleteTodo(id));
    }
  };

  return (
    <div
      className={
        theme === "dark"
          ? "bg-black text-white h-screen text-center"
          : "bg-white text-black h-screen text-center"
      }>
      <h1>Hello World Welcome</h1>
      <button
        type="button"
        onClick={handleTheme}
        className={
          theme === "dark"
            ? "bg-black text-white border-2"
            : "bg-white text-black border-2"
        }>
        Switch to {theme === "light" ? "Dark" : "Light"}
      </button>

      <div className="m-10">
        <input
          type="text"
          value={text}
          placeholder="Enter  text"
          onChange={(e) => SetText(e.target.value)}
        />
        <button type="button" className="btn" onClick={handleAddTodo}>
          Add Todo
        </button>
      </div>

      {todos.map((ele) => {
        return (
          <div key={ele.id} className="flex gap-10">
            <h1>{ele.id}</h1>
            <h1>{ele.text}</h1>
            <h1>{ele.completed}</h1>
            <button className="btn" onClick={() => handleDeleteTodo(ele.id)}>
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default App;

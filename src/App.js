import React, { useState } from "react";
import TodoList from "./TodoList";
import "./App.css";

function App() {

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark app" : "app"}>

      <h1>Enhanced To-Do List</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Dark Mode
      </button>

      <TodoList />

    </div>
  );
}

export default App;
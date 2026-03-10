import React, { useState, useEffect } from "react";
import TodoItem from "./TodoItem";

function TodoList() {

  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [deadline, setDeadline] = useState("");

  const addTask = () => {

    if (task === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      deadline: deadline
    };

    setTasks([...tasks, newTask]);
    setTask("");
    setDeadline("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(
      tasks.map(t =>
        t.id === id ? { ...t, text: newText } : t
      )
    );
  };

  useEffect(() => {

    const interval = setInterval(() => {

      const now = new Date();

      tasks.forEach(t => {

        if (t.deadline) {

          const due = new Date(t.deadline);

          const diff = due - now;

          if (diff < 60000 && diff > 0) {
            alert(`Reminder: "${t.text}" is due soon!`);
          }

        }

      });

    }, 30000);

    return () => clearInterval(interval);

  }, [tasks]);

  return (
    <div>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <input
        type="datetime-local"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      {tasks.map(t => (
        <TodoItem
          key={t.id}
          task={t}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      ))}

    </div>
  );
}

export default TodoList;
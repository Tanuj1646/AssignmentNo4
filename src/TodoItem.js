import React, { useState } from "react";

function TodoItem({ task, deleteTask, editTask }) {

  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const saveEdit = () => {
    editTask(task.id, newText);
    setIsEditing(false);
  };

  return (
    <div className="task">

      {isEditing ? (
        <>
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />

          <button onClick={saveEdit}>Save</button>
        </>
      ) : (
        <>
          <p>{task.text}</p>
          <small>Deadline: {task.deadline}</small>
        </>
      )}

      <button onClick={() => setIsEditing(true)}>Edit</button>

      <button onClick={() => deleteTask(task.id)}>
        Delete
      </button>

    </div>
  );
}

export default TodoItem;
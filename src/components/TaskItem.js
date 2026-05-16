import React, { useState, useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

const TaskItem = ({ task }) => {
  const { removeTask, editTask } = useContext(TaskContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description);

  const handleEdit = () => {
    if (!editedTitle.trim()) return;
    editTask({ ...task, title: editedTitle, description: editedDescription });
    setIsEditing(false);
  };

  return (
    <li style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', marginBottom: '12px' }}>
      {isEditing ? (
        <div>
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            style={{ width: '100%', marginBottom: '8px', padding: '6px' }}
          />
          <textarea
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            style={{ width: '100%', marginBottom: '8px', padding: '6px' }}
          />
          <button onClick={handleEdit}>Salvar</button>
          <button onClick={() => setIsEditing(false)} style={{ marginLeft: '8px' }}>Cancelar</button>
        </div>
      ) : (
        <div>
          <strong>{task.title}</strong>
          {task.description && <p style={{ margin: '6px 0' }}>{task.description}</p>}
          <button onClick={() => setIsEditing(true)}>Editar</button>
          <button onClick={() => removeTask(task.id)} style={{ marginLeft: '8px', color: 'red' }}>Excluir</button>
        </div>
      )}
    </li>
  );
};

export default TaskItem;

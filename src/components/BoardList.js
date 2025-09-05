import { useState } from 'react';

function BoardList({ boards, onAdd, onSelect, onDelete, onRename }) {
  const [newBoardName, setNewBoardName] = useState('');

  return (
    <div className="board-list">
      <h2>Список досок</h2>
      <ul>
        {boards.map((board, index) => (
          <li key={index}>
            <strong>{board.name}</strong>
            <div>
              <button onClick={() => onSelect(index)}>Открыть</button>
              <button onClick={() => {
                const newName = prompt("Новое имя доски:", board.name);
                if (newName) onRename(index, newName);
              }}>✏️</button>
              <button onClick={() => onDelete(index)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="add-board">
        <input
          value={newBoardName}
          onChange={(e) => setNewBoardName(e.target.value)}
          placeholder="Имя доски"
        />
        <button onClick={() => {
          if (newBoardName.trim() !== '') {
            onAdd(newBoardName.trim());
            setNewBoardName('');
          }
        }}>Создать доску</button>
      </div>
    </div>
  );
}

export default BoardList;
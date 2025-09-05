import Column from './Column';
import { useState } from 'react';
import { Droppable, Draggable } from 'react-beautiful-dnd';

function Board({ board, setBoard, onBack }) {
  const [newColumnTitle, setNewColumnTitle] = useState('');

  const handleAddColumn = () => {
    if (newColumnTitle.trim() === '') return;
    const updated = {
      ...board,
      columns: [...board.columns, { title: newColumnTitle, cards: [] }],
    };
    setBoard(updated);
    setNewColumnTitle('');
  };

  return (
    <div className="board">
      <button onClick={onBack} className="back-button">
        🔙 Назад
      </button>
      <h2>{board.name}</h2>
      <Droppable droppableId="all-columns" direction="horizontal" type="column">
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="columns"
          >
            {board.columns.map((col, idx) => (
              <Draggable key={`col-${idx}`} draggableId={`col-${idx}`} index={idx}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <Column
                      columnId={idx.toString()}
                      title={col.title}
                      cards={col.cards}
                      onChange={(updatedCol) => {
                        const newCols = [...board.columns];
                        newCols[idx] = updatedCol;
                        setBoard({ ...board, columns: newCols });
                      }}
                      onDelete={() => {
                        const newCols = board.columns.filter((_, i) => i !== idx);
                        setBoard({ ...board, columns: newCols });
                      }}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
      <div className="add-column">
        <input
          value={newColumnTitle}
          onChange={(e) => setNewColumnTitle(e.target.value)}
          placeholder="Название столбца"
        />
        <button onClick={handleAddColumn}>Добавить столбец</button>
      </div>
    </div>
  );
}

export default Board;
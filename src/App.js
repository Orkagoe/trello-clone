import { useState, useEffect } from 'react';
import Board from './components/Board';
import BoardList from './components/BoardList';
import { DragDropContext } from 'react-beautiful-dnd';

function App() {
  const [boards, setBoards] = useState(() => {
    const savedBoards = localStorage.getItem('taskBoards');
    return savedBoards ? JSON.parse(savedBoards) : [];
  });
  const [selectedBoardIndex, setSelectedBoardIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem('taskBoards', JSON.stringify(boards));
  }, [boards]);

  const handleAddBoard = (name) => {
    setBoards([...boards, { name, columns: [] }]);
  };

  const handleDeleteBoard = (index) => {
    const newBoards = [...boards];
    newBoards.splice(index, 1);
    setBoards(newBoards);
    setSelectedBoardIndex(null);
  };

  const handleRenameBoard = (index, newName) => {
    const updated = [...boards];
    updated[index].name = newName;
    setBoards(updated);
  };

  const onDragEnd = (result) => {
    console.log('Drag result:', result);
    const { source, destination, type } = result;
    if (!destination || !source) return;

    if (selectedBoardIndex === null) return;

    const board = boards[selectedBoardIndex];
    if (type === 'column') {
      const newCols = Array.from(board.columns);
      const [movedCol] = newCols.splice(source.index, 1);
      newCols.splice(destination.index, 0, movedCol);
      const newBoards = [...boards];
      newBoards[selectedBoardIndex] = { ...board, columns: newCols };
      setBoards(newBoards);
      return;
    }

    const sourceColIndex = parseInt(source.droppableId);
    const destColIndex = parseInt(destination.droppableId);
    const sourceCol = board.columns[sourceColIndex];
    const destCol = board.columns[destColIndex];

    if (sourceColIndex === destColIndex) {
      const newCards = Array.from(sourceCol.cards);
      const [moved] = newCards.splice(source.index, 1);
      newCards.splice(destination.index, 0, moved);
      const newColumns = [...board.columns];
      newColumns[sourceColIndex] = { ...sourceCol, cards: newCards };
      const newBoards = [...boards];
      newBoards[selectedBoardIndex] = { ...board, columns: newColumns };
      setBoards(newBoards);
    } else {
      const sourceCards = Array.from(sourceCol.cards);
      const destCards = Array.from(destCol.cards);
      const [moved] = sourceCards.splice(source.index, 1);
      destCards.splice(destination.index, 0, moved);
      const newColumns = [...board.columns];
      newColumns[sourceColIndex] = { ...sourceCol, cards: sourceCards };
      newColumns[destColIndex] = { ...destCol, cards: destCards };
      const newBoards = [...boards];
      newBoards[selectedBoardIndex] = { ...board, columns: newColumns };
      setBoards(newBoards);
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">📝 Task Board App</h1>
      <DragDropContext onDragEnd={onDragEnd}>
        {selectedBoardIndex === null ? (
          <BoardList
            boards={boards}
            onAdd={handleAddBoard}
            onSelect={setSelectedBoardIndex}
            onDelete={handleDeleteBoard}
            onRename={handleRenameBoard}
          />
        ) : (
          <Board
            board={boards[selectedBoardIndex]}
            setBoard={(updatedBoard) => {
              const newBoards = [...boards];
              newBoards[selectedBoardIndex] = updatedBoard;
              setBoards(newBoards);
            }}
            onBack={() => setSelectedBoardIndex(null)}
          />
        )}
      </DragDropContext>
    </div>
  );
}

export default App;
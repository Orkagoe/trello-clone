import { useState, useEffect } from 'react';
import { Droppable, Draggable } from 'react-beautiful-dnd';

function Column({ title, cards: initialCards, onChange, onDelete, columnId }) {
  const [cards, setCards] = useState(initialCards);
  const [newCard, setNewCard] = useState('');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [currentTitle, setCurrentTitle] = useState(title);

  useEffect(() => {
    setCards(initialCards);
  }, [initialCards]);

  useEffect(() => {
    setCurrentTitle(title);
  }, [title]);

  const handleAddCard = () => {
    if (newCard.trim() === '') return;
    const updatedCards = [...cards, { text: newCard, status: null }];
    setCards(updatedCards);
    setNewCard('');
    if (onChange) onChange({ title: currentTitle, cards: updatedCards });
  };

  const handleDeleteCard = (indexToDelete) => {
    const updatedCards = cards.filter((_, index) => index !== indexToDelete);
    setCards(updatedCards);
    if (onChange) onChange({ title: currentTitle, cards: updatedCards });
  };

  const handleTitleBlur = () => {
    setIsEditingTitle(false);
    if (currentTitle.trim() === '') {
      setCurrentTitle(title);
      return;
    }
    if (onChange && currentTitle !== title) {
      onChange({ title: currentTitle, cards });
    }
  };

  const handleCardClick = (index) => {
    const updatedCards = [...cards];
    const card = updatedCards[index];
    if (!card.status) {
      card.status = 'inProgress';
    } else if (card.status === 'inProgress') {
      card.status = 'completed';
    } else {
      card.status = null; // Опционально: сброс статуса
    }
    setCards(updatedCards);
    if (onChange) onChange({ title: currentTitle, cards: updatedCards });
  };

  const handleCardDoubleClick = (index) => {
    const updatedCards = [...cards];
    const card = updatedCards[index];
    if (card.status !== 'completed') {
      card.status = 'completed'; // Устанавливаем статус "completed" при двойном клике
    }
    setCards(updatedCards);
    if (onChange) onChange({ title: currentTitle, cards: updatedCards });
  };

  return (
    <div className="column">
      {isEditingTitle ? (
        <input
          value={currentTitle}
          onChange={(e) => setCurrentTitle(e.target.value)}
          onBlur={handleTitleBlur}
          onKeyDown={(e) => {
            if (e.key === 'Enter') e.target.blur();
          }}
          className="title-input"
          autoFocus
        />
      ) : (
        <h3 onDoubleClick={() => setIsEditingTitle(true)}>{currentTitle}</h3>
      )}
      <Droppable droppableId={columnId}>
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="cards"
          >
            {cards.map((card, idx) => (
              <Draggable key={idx} draggableId={`${columnId}-${idx}`} index={idx}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`card ${card.status === 'inProgress' ? 'in-progress' : ''} ${
                      card.status === 'completed' ? 'completed' : ''
                    }`}
                    onClick={() => handleCardClick(idx)}
                    onDoubleClick={() => handleCardDoubleClick(idx)}
                  >
                    <span>
                      {card.text} {card.status === 'completed' ? '✅' : ''}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteCard(idx);
                      }}
                    >
                      ❌
                    </button>
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
      <input
        value={newCard}
        onChange={(e) => setNewCard(e.target.value)}
        placeholder="New card"
        className="add-card-input"
      />
      <button onClick={handleAddCard} className="add-card-button">
        Add Card
      </button>
      <button onClick={onDelete} className="delete-column-button">
        Удалить столбец
      </button>
    </div>
  );
}

export default Column;
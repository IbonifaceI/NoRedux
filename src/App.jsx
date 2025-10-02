import React, { useState } from 'react';

const TodoApp = () => {
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState([]);

  // Функция добавления нового элемента списка
  const handleAddTodo = () => {
    if (!inputValue.trim()) return;
    
    // Проверяем наличие схожих записей
    let duplicateIndex = todos.findIndex(todo =>
      todo.text.toLowerCase() === inputValue.trim().toLowerCase()
    );

    if (duplicateIndex !== -1) {
      alert('Такая задача уже существует!');
      return;
    }

    setTodos([...todos, { text: inputValue, completed: false }]);
    setInputValue('');
  };

  // Обработчик изменения чекбокса
  const toggleComplete = index => {
    setTodos(prevTodos => prevTodos.map((todo, i) => (
      i === index ? {...todo, completed: !todo.completed} : todo
    )));
  };

  // Удаление задачи
  const removeTodo = index => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <h1 className="title">ToDo (No Redux)</h1>
      <div className="form-container">
        <input
          type="text"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder="Новая задача..."
          className="input-field"
        />
        <button onClick={handleAddTodo} className="add-button">
          Добавить
        </button>
      </div>
      
      <ul className="todo-list">
        {todos.length > 0 &&
          todos.map((todo, index) => (
            <li key={index} className={`list-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(index)}
                className="checkbox"
              />
              <span>{todo.text}</span>
              <button onClick={() => removeTodo(index)} className="remove-button">
                ×
              </button>
            </li>
          ))
        }
      </ul>
    </div>
  );
};

// Дополнительные стили для визуального улучшения
const styles = `
body {
  background-image: url('/src/assets/background.png'); 
  background-position: center;
  color: #333; /* Темно-серый цвет текста */
  font-family: Arial, sans-serif;
  line-height: 1.5;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.app-container {
  font-family: Comic Sans MS, Brush Script MT, cursive;
  max-width: 600px;
  width: 100%;
  box-shadow: 0 4px 8px rgba(0,0,0,.1);
  padding: 2em;
  background-color: rgba(38, 3, 107, 0.9); /* Полупрозрачный белый фон */
  border-radius: 10px;
  position: relative;
}

.title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  color: #5A55AF;
}

.form-container {
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
}

.input-field {
  flex-grow: 1;
  padding: .8em;
  font-size: 1.2rem;
  border: none;
  color: black;
  outline: none;
  border-radius: 5px;
  background-color: #EDEDED;
  transition: all 0.3s ease-in-out;
}

.add-button {
  margin-left: 1em;
  padding: .8em 1.5em;
  font-size: 1.2rem;
  background-color: #5A55AF;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
}

.add-button:hover {
  background-color: #4D4B9C;
}

.todo-list {
  list-style-type: none;
  padding: 0;
  margin-top: 1.5rem;
}

.list-item {
  display: flex;
  align-items: center;
  padding: .8em;
  margin-bottom: .5em;
  border-radius: 5px;
  background-color: #F5F5DC;
  transition: all 0.3s ease-in-out;
}

.list-item span {
  flex-grow: 1;
  margin-right: 1em;
  font-size: 1.2rem;
}

.remove-button {
  padding: .5em .8em;
  font-size: 1.2rem;
  background-color: transparent;
  color: red;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
}

.remove-button:hover {
  color: darkred;
}

.checkbox {
  margin-right: 1em;
  transform: scale(1.3); /* Немного увеличиваем размер checkbox */
}

.completed {
  opacity: 0.5;
  text-decoration: line-through;
}
`;

document.head.innerHTML += `<style>${styles}</style>`;

export default TodoApp;
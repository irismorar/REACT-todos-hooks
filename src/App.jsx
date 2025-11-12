import "./App.css";
import { useTodos } from "./useTodos";

export default function App() {
  const {
    changeUserInput,
    createTodo,
    editTodo,
    toggleTodoCompleted,
    deleteTodo,
    setFilterAll,
    setFilterActive,
    setFilterCompleted,
    itemsLeft,
    clearCompletedTodos,
    setIsEditingTodoId,
    setTodoPriority,
    todoPriority,
    userInput,
    isEditingTodoId,
    todos,
    filter,
    filteredTodos,
  } = useTodos();
  return (
    <section className="app-container">
      <header>
        <h1>TODOS</h1>
        <section className="create-todo-container">
          <input
            type="text"
            value={userInput}
            placeholder="What needs to be done?"
            onChange={(event) => {
              changeUserInput(event.target.value);
            }}
          />
          <select
            id="select-priority"
            value={todoPriority}
            onChange={(event) => {
              setTodoPriority(event.target.value);
            }}
          >
            <option value="">Select priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button
            className="add-todo-button"
            onClick={() => {
              createTodo();
            }}
          >
            Add
          </button>
        </section>
      </header>
      <main>
        <ul>
          {filteredTodos.map((todo) => {
            console.log(todo);
            if (todo.id === isEditingTodoId) {
              return (
                <li key={todo.id}>
                  <input
                    type="text"
                    className="edit-input"
                    defaultValue={todo.text}
                    onKeyUp={(event) => {
                      if (event.key === "Enter") {
                        editTodo(todo.id, event.target.value);
                        setIsEditingTodoId(null);
                      }
                      if (event.key === "Escape") {
                        setIsEditingTodoId(null);
                      }
                    }}
                    onBlur={() => {
                      setIsEditingTodoId(null);
                    }}
                  />
                </li>
              );
            }
            return (
              <li
                key={todo.id}
                onDoubleClick={() => {
                  setIsEditingTodoId(todo.id);
                }}
              >
                <div>
                  <input
                    type="checkbox"
                    id={todo.id}
                    checked={todo.completed}
                    onChange={() => {
                      toggleTodoCompleted(todo);
                    }}
                  />
                </div>

                <label
                  htmlFor={todo.id}
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    opacity: todo.completed ? ".4" : "1",
                  }}
                >
                  {todo.text}
                </label>

                <div className="priority">{todo.priority}</div>

                <div>
                  <button
                    onClick={() => {
                      deleteTodo(todo);
                    }}
                  >
                    ❌
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </main>
      {!!todos.length && (
        <footer>
          <section className="remaining-todos-container">
            {itemsLeft()}
            {itemsLeft() > 1 ? " items " : " item "}
            left
          </section>
          <section className="filters-container">
            <button
              onClick={() => {
                setFilterAll();
              }}
              data-isactive={filter === "all"}
            >
              All
            </button>
            <button
              onClick={() => {
                setFilterActive();
              }}
              data-isactive={filter === "active"}
            >
              Active
            </button>
            <button
              onClick={() => {
                setFilterCompleted();
              }}
              data-isactive={filter === "completed"}
            >
              Completed
            </button>
          </section>
          <div
            onClick={() => {
              clearCompletedTodos();
            }}
          >
            Clear completed
          </div>
        </footer>
      )}
    </section>
  );
}

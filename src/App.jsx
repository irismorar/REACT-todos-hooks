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
    userInput,
    todos,
    filter,
    filteredTodos,
  } = useTodos();
  return (
    <section className="app-container">
      <header>
        <h1>TODOS</h1>
        <input
          type="text"
          value={userInput}
          placeholder="What needs to be done?"
          onKeyUp={(event) => {
            if (event.key === "Enter") {
              createTodo();
            }
          }}
          onChange={(event) => {
            changeUserInput(event.target.value);
          }}
        />
      </header>
      <main>
        <ul>
          {filteredTodos.map((todo) => {
            return (
              <li key={todo.id}>
                <section>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => {
                      toggleTodoCompleted(todo);
                    }}
                  />
                  <label
                    style={{
                      textDecoration: todo.completed ? "line-through" : "none",
                      opacity: todo.completed ? ".4" : "1",
                    }}
                  >
                    {todo.text}
                  </label>
                </section>
                <button
                  className="delete-todo-button"
                  onClick={() => {
                    deleteTodo(todo);
                  }}
                >
                  ❌
                </button>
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
              data-isActive={filter === "all"}
            >
              All
            </button>
            <button
              onClick={() => {
                setFilterActive();
              }}
              data-isActive={filter === "active"}
            >
              Active
            </button>
            <button
              onClick={() => {
                setFilterCompleted();
              }}
              data-isActive={filter === "completed"}
            >
              Completed
            </button>
          </section>
          <div
            onClick={() => {
              clearCompletedTodos();
            }}
          >
            Delete completed
          </div>
        </footer>
      )}
    </section>
  );
}

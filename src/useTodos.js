import { useState, useCallback } from "react";

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [filter, setFilter] = useState("all"); // "active", "completed"
  const [isEditingTodoId, setIsEditingTodoId] = useState(null);
  const [todoPriority, setTodoPriority] = useState("");

  const changeUserInput = useCallback((newText) => {
    setUserInput(newText);
  }, []);

  const createTodo = useCallback(() => {
    if (userInput.trim() === "") {
      return;
    }
    const newTodos = [
      ...todos,
      {
        id: crypto.randomUUID(),
        text: userInput.trim(),
        completed: false,
        priority: todoPriority,
      },
    ];
    setTodos(newTodos);
    setUserInput("");
    setTodoPriority("");
  }, [todos, userInput, todoPriority]);

  const editTodo = useCallback(
    (id, newText) => {
      const afterEdit = todos.map((todo) => {
        return todo.id === id ? { ...todo, text: newText } : todo;
      });
      setTodos(afterEdit);
    },
    [todos]
  );

  const toggleTodoCompleted = useCallback(
    (item) => {
      const afterToggle = todos.map((todo) => {
        return item.id === todo.id
          ? { ...todo, completed: !todo.completed }
          : todo;
      });
      setTodos(afterToggle);
    },
    [todos]
  );

  const deleteTodo = useCallback(
    (item) => {
      const afterDelete = todos.filter((todo) => {
        return todo.id !== item.id;
      });
      setTodos(afterDelete);
    },
    [todos]
  );

  const setFilterAll = useCallback(() => {
    setFilter("all");
  }, []);

  const setFilterActive = useCallback(() => {
    setFilter("active");
  }, []);

  const setFilterCompleted = useCallback(() => {
    setFilter("completed");
  }, []);

  const clearCompletedTodos = useCallback(() => {
    const afterClearing = todos.filter((todo) => {
      return !todo.completed;
    });
    setTodos(afterClearing);
  }, [todos]);

  const itemsLeft = useCallback(() => {
    const totalItemsLeft = todos.filter((todo) => {
      return !todo.completed;
    });
    return totalItemsLeft.length;
  }, [todos]);

  const filteredTodos = todos.filter((todo) => {
    if (filter === "all") {
      return true;
    }
    if (filter === "active") {
      return !todo.completed;
    }
    if (filter === "completed") {
      return todo.completed;
    }
  });

  return {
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
  };
}

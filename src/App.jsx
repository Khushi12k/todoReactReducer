import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";

import React, { useReducer } from 'react';

const App = () => {

  const initstate = {
    input: "",
    tasks: [],
    isEditing: false,
    editId: null
  };

  function reducer(state, action) {
    switch (action.type) {

      case "inputchange":
        return { ...state, input: action.payload };

      case "addTask":
        if (state.input.trim() === "") return state;

        if (state.isEditing) {
          return {
            ...state,
            tasks: state.tasks.map((obj) =>
              obj.id === state.editId ? { ...obj, task: state.input } : obj
            ),
            input: "",
            isEditing: false,
            editId: null
          };
        }

        return {
          ...state,
          tasks: [...state.tasks, { id: Date.now(), task: state.input }],
          input: ""
        };

      case "delete":
        return {
          ...state,
          tasks: state.tasks.filter(e => e.id !== action.payload)
        };

      case "edit":
        const selected = state.tasks.find(e => e.id === action.payload);
        return {
          ...state,
          isEditing: true,
          editId: selected.id,
          input: selected.task
        };

      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(reducer, initstate);

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          dispatch({ type: "addTask" });
        }}
      >
        <input
          type="text"
          placeholder="enter name"
          value={state.input}
          onChange={(e) =>
            dispatch({ type: "inputchange", payload: e.target.value })
          }
        />
        <button className="btn" type="submit">
          {state.isEditing ? "Edit Task" : "Add Task"}
        </button>
      </form>

      <ul>
        {state.tasks.map((obj) => (
          <li key={obj.id}>
            {obj.task}

            <MdDeleteForever
              className="deleteIcon"
              onClick={() =>
                dispatch({ type: "delete", payload: obj.id })
              }
            />

            <FaEdit
              className="editIcon"
              onClick={() => dispatch({ type: "edit", payload: obj.id })}
            />

            <input
              type="checkbox"
              onClick={() => dispatch({ type: "check", payload: obj.id })}
            />
          </li>
        ))}
      </ul>
    </>
  );
};

export default App;

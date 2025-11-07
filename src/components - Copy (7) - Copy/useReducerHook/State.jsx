import React from "react";
import { useReducer } from "react";

const initialState = 0;
const reducer = (state, action) => {
  if (action.type === "INCREMENT") {
    return (state = state + 1);
  }
  if (action.type === "DECREMENT") {
    return (state = state - 1);
  }
};
function State() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <h1>{state}</h1>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>Inc</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>Dec</button>
    </div>
  );
}

export default State;

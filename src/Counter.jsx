// import React, { useReducer } from "react";

// const App = () => {
//   const initstate = {
//     counter: 0,
//   };

//   function reduce(state, action) {
//     switch (action.type) {
//       case "sum":
//         return { counter: state.counter + 1 };

//       case "minus":
//         return { counter: state.counter - 1 };

//       case "reset":
//         return { counter: 0 };

//       default:
//         return state; 
//     }
//   }

//   const [state, dispatch] = useReducer(reduce, initstate);

//   return (
//     <>
     
//       <button onClick={() => dispatch({ type: "sum" })}>+</button>
//        <p>{state.counter}</p>
//       <button onClick={() => dispatch({ type: "minus" })}>-</button>
//       <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
//     </>
//   );
// };

// export default App;
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import { Provider } from 'react-redux';
// import store from './store';
// import App from './App';
// import './index.css';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <Provider store={store}>
//       <App />
//     </Provider>
//   </React.StrictMode>
// );
import React from "react";
import ReactDOM from "react-dom/client";

console.log("INDEX JS IS RUNNING");

function Test() {
  console.log("TEST COMPONENT IS RUNNING");
  return (
    <h1 style={{ color: "red", padding: "40px" }}>
      HELLO YAZHINI
    </h1>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Test />);
import "./App.css";
import { Routes, Route } from "react-router-dom";
import InputRef from "./components/useRefHook/InputRef";
import Data from "./components/useRefHook/Input/Data";
import Memo from "./components/useMemoHook/Memo";
import State from "./components/useReducerHook/State";
import UseRef from "./components/useRefHook/New/UseRef";
import UseCallBackHook from "./components/useCallBackHook/UseCallBackHook";
function App() {
  return (
    <Routes>
      <Route path="/memo" element={<Memo />} />
      <Route path="/state" element={<State />} />
      <Route path="/callback" element={<UseCallBackHook />} />
      <Route
        path="/ref"
        element={
          <>
            <InputRef />
            <Data />
            <br />
            <h1 style={{ color: "red" }}>this is of another video</h1>
            <UseRef />
          </>
        }
      />
    </Routes>
  );
}

export default App;

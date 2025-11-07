// useCallback is a hook that lets u cache a function between re-render

import React, { useCallback, useState } from "react";
import List from "./List";
function UseCallBackHook() {
  const [data, setData] = useState(1);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const blacktheme = {
    backgroundColor: "black",
    color: "white",
  };
  const whitetheme = {
    backgroundColor: "white",
    color: "black",
  };
  const listData = useCallback(() => {
    return [data, data + 1, data + 2];
  }, [data]);

  const toggleColor = () => {
    setIsDarkMode(!isDarkMode);
  };
  return (
    <div style={isDarkMode ? blacktheme : whitetheme}>
      <input
        type="number"
        value={data}
        onChange={(e) => {
          setData(e.target.value);
        }}
      />
      <List data={listData} />
      <button onClick={toggleColor}>Change background</button>
    </div>
  );
}

export default UseCallBackHook;

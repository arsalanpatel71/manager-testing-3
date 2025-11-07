import React, { useMemo, useState } from "react";
import { findNthPrime } from "./PrimeNumber";

function Memo() {
  const [data, setData] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const findNumber = useMemo(() => findNthPrime(data), [data]);

  const DarkStyle = {
    backgroundColor: "black",
    color: "white",
  };
  const LightStyle = {
    backgroundColor: "white",
    color: "black",
  };
  return (
    <div style={isDark ? DarkStyle : LightStyle}>
      <div>
        <label>Find Prime number </label>
        <input
          type="number"
          style={{ margin: "10px", padding: "10px" }}
          onChange={(e) => setData(e.target.value)}
        />
      </div>
      <div style={{ margin: "10px", padding: "10px" }}>{findNumber}</div>
      <div>
        <button onClick={() => setIsDark(!isDark)}>Change Color</button>
      </div>
    </div>
  );
}

export default Memo;

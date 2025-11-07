import React, { useEffect, useRef, useState } from "react";

function InputRef() {
  const [stateData, setStateData] = useState(0);
  console.log(stateData);
  const data = useRef(0);

  return (
    <div>
      <div className="state" style={{ padding: "10px" }}>
        <span style={{ fontWeight: "bold", margin: "10px" }}>{stateData}</span>
        <button
          onClick={() => {
            setStateData(stateData + 1);
          }}
        >
          Increase State
        </button>
      </div>

      <div className="ref" style={{ padding: "10px" }}>
        <span style={{ fontWeight: "bold", margin: "10px" }}>
          {data.current}
        </span>
        <button
          onClick={() => {
            data.current += 1;
            console.log(data);
          }}
        >
          Increase Ref
        </button>
      </div>
    </div>
  );
}

export default InputRef;

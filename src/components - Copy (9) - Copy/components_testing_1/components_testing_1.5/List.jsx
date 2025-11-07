import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

function List({ data }) {
  const [items, setItem] = useState([]);
  useEffect(() => {
    console.log("value changes");
    setItem(data());
  }, [data]);
  return (
    <div>
      {items.map((items, index) => {
        return (
          <div key={index}>
            <h1>{items}</h1>;
          </div>
        );
      })}
    </div>
  );
}

export default List;

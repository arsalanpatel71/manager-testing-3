// DEFINATION: its a hook which lets u reference a value which doesnt need rendering,its gives us an object

// useRef basically helps you to avoid re-renders
// function UseRef() {
//   const [data, setData] = useState();
//   const [noOfRenders, setNoOfRenders] = useState(0);

//   useEffect(() => {
//     setNoOfRenders((prev) => prev + 1);
//     console.log(noOfRenders);
//   }, []);
//   return (
//     <div>
//       <input
//         type="text"
//         placeholder="data will displayed"
//         onChange={(e) => setData(e.target.value)}
//       />
//       <h1>{data}</h1>
//       <h1>{noOfRenders}</h1>
//     </div>
//   );
// }

// this function will run in infinte loop,
// now in the below code the ref wouldnt be re-render everytime it changes
import React, { useEffect, useState, useRef } from "react";

function UseRef() {
  const [data, setData] = useState();
  const noOfRenders = useRef(0);
  const inputRef = useRef();
  const prevValue = useRef();
  useEffect(() => {
    noOfRenders.current += 1;
    console.log("Number of renders are ", noOfRenders.current);
  });

  function focusOnClick() {
    inputRef.current.focus();
  }

  useEffect(() => {
    prevValue.current = data;
    console.log(data);
    console.log(prevValue.current);
  }, [data]);
  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        placeholder="data will displayed"
        onChange={(e) => setData(e.target.value)}
      />
      <h1>{data}</h1>
      <h1>{noOfRenders.current}</h1>
      {/* the popular use case of use Ref is to reference element inside ur html
           each element inside our html has a ref attribute */}
      <button onClick={focusOnClick}>Focus on input field</button>
      {/* another popular case of this is to use store prev value  */}
      <h1>the prev value is {prevValue.current}</h1>
    </div>
  );
}

export default UseRef;

// its useful to access the dom elements directly and also it helps us to reduce the number of re-renders as it persist value
// across re-renders

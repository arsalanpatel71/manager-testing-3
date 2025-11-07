import React, { useEffect } from "react";
import Input from "./Input";
import { useRef } from "react";
function Data() {
  const firstnameRef = useRef(null);
  const lastnameRef = useRef(null);
  const submitRef = useRef(null);

  useEffect(() => {
    firstnameRef.current.focus();
  }, []);
  function handlefirstnameRef(e) {
    if (e.key === "Enter") {
      lastnameRef.current.focus();
    }
  }
  function handlelastnameRef(e) {
    if (e.key === "Enter") {
      submitRef.current.focus();
    }
  }
  function handlesubmitRef() {}
  return (
    <div>
      <input
        type="text"
        placeholder="First Name"
        name="First Name"
        ref={firstnameRef}
        onKeyDown={handlefirstnameRef}
      />
      <input
        type="text"
        placeholder="Last Name"
        name="Last Name"
        ref={lastnameRef}
        onKeyDown={handlelastnameRef}
      />
      <button ref={submitRef} onKeyDown={handlesubmitRef}>
        Submit
      </button>
    </div>
  );
}

export default Data;

import { useEffect, useState } from "react";
import { CircularProgress } from "@mui/material";
import CounterStyle from "./counter.module.css";

function Counter() {
  let [count, setCount] = useState(0);
  let [loader, setLoader] = useState(false);

  function increment() {
    count = count + 1;
    setCount(count);
  }
  function decrement() {
    count = count - 1;
    setCount(count);
  }

  useEffect(() => {
    console.log("component mounted");
  }, []);

  useEffect(() => {
    console.log("count updated");
    setLoader(true);
    setTimeout(() => {
      setLoader(false);
    }, 1000);
  }, [count]);

  useEffect(() => {
    return () => {
      console.log("component unmounted");
    };
  }, []);

  return (
    <div className={CounterStyle.Counter}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={decrement}>-</button>

        {loader ? <CircularProgress /> : <p>{count}</p>}

        <button onClick={increment}>+</button>
      </div>
    </div>
  );
}

export default Counter;

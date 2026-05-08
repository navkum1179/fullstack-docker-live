import { useState, useEffect } from "react";

import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  let headers = new Headers();
  headers.append("Origin", "http://localhost:5003");

  useEffect(() => {
    fetch("http://localhost:3004/api/message", {
      mode: "cors",
      method: "GET",
      headers: headers,
    })
      .then((res) => res.json())
      .then((data) => setMessage(data.message));
  }, []);
  return (
    <>
      <h1>Wecome to Naveen Kumar Application</h1>
      <p>Data {message}</p>
    </>
  );
}

export default App;

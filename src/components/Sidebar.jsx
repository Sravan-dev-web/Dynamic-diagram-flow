import React, { useState } from "react";
import "./Sidebar.css";

function Sidebar({ addNode, addEdge }) {
  const [label, setLabel] = useState("");
  const [source, setSource] = useState("");
  const [target, setTarget] = useState("");

  return (
    <div className="sidebar">
      <h3>Add Node</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addNode(label);
          setLabel("");
        }}
      >
        <label>Node Label</label>
        <input
          type="text"
          placeholder="Enter node label"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
        <button type="submit">Add Node</button>
      </form>

      <hr />

      <h3>Add Edge</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addEdge(source, target);
          setSource("");
          setTarget("");
        }}
      >
        <label>Source Node ID</label>
        <input
          type="text"
          placeholder="e.g. 1"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />

        <label>Target Node ID</label>
        <input
          type="text"
          placeholder="e.g. 2"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
        />

        <button type="submit">Add Edge</button>
      </form>
    </div>
  );
}

export default Sidebar;

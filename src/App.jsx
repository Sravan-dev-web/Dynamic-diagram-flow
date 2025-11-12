import React, { useState, useEffect, useCallback } from 'react';
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';
import metadata from './metadata.json';

function App() {
  // Initialize state using React Flow hooks
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  useEffect(() => {
    // Load nodes and edges from metadata.json on mount
    setNodes(metadata.nodes || []);
    setEdges(metadata.edges || []);
  }, []);

  // Add new node
  const addNode = () => {
    const newNode = {
      id: `${nodes.length + 1}`,
      type: 'default',
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { label: `Node ${nodes.length + 1}` },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  // Add new edge between last two nodes
  const addNewEdge = () => {
    if (nodes.length < 2) return alert('Need at least 2 nodes to connect!');
    const newEdge = {
      id: `e${edges.length + 1}`,
      source: nodes[nodes.length - 2].id,
      target: nodes[nodes.length - 1].id,
      type: 'smoothstep',
    };
    setEdges((eds) => [...eds, newEdge]);
  };

  // Handle connection from UI (drag connection)
  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <div style={{ position: 'absolute', zIndex: 10, padding: 10 }}>
        <button onClick={addNode}>Add Node</button>
        <button onClick={addNewEdge} style={{ marginLeft: '10px' }}>
          Add Edge
        </button>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}

export default App;

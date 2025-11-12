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
import "./App.css";

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [formType, setFormType] = useState('node'); // 'node' or 'edge'
  const [formData, setFormData] = useState({ label: '', source: '', target: '' });

  useEffect(() => {
    setNodes(metadata.nodes || []);
    setEdges(metadata.edges || []);
  }, []);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = (event, node) => {
    setSelectedNode(node);
  };

  const addNode = (label) => {
  // Generate random x, y positions
  const x = Math.floor(Math.random() * 600) + 100; // between 100–700
  const y = Math.floor(Math.random() * 400) + 100; // between 100–500

  const id = `${nodes.length + 1}`;
  const newNode = {
    id,
    type: 'default',
    position: { x, y },
    data: { label },
  };
  setNodes((nds) => [...nds, newNode]);
};


  const addEdgeManually = (source, target) => {
    const id = `e${edges.length + 1}`;
    const newEdge = { id, source, target, type: 'smoothstep' };
    setEdges((eds) => [...eds, newEdge]);
  };

  const editNode = (id, newLabel) => {
    setNodes((nds) =>
      nds.map((n) => (n.id === id ? { ...n, data: { label: newLabel } } : n))
    );
  };

  const deleteNode = (id) => {
    setNodes((nds) => nds.filter((n) => n.id !== id));
    setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formType === 'node') {
      addNode(formData.label);
    } else {
      if (!formData.source || !formData.target) return alert('Select source and target!');
      addEdgeManually(formData.source, formData.target);
    }
    setFormData({ label: '', source: '', target: '' });
    setShowSidebar(false);
  };

  const clearAll = () => {
    setNodes([]);
    setEdges([]);
    setSelectedNode(null);
  };

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex' }}>
      {/* Sidebar */}
      {showSidebar && (
        <div
          style={{
            width: '280px',
            background: '#f8f9fa',
            padding: '20px',
            boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
          }}
        >
          <h3 style={{ marginBottom: '15px' }}>
            {formType === 'node' ? 'Add Node' : 'Add Edge'}
          </h3>

          <form onSubmit={handleSubmit}>
            {formType === 'node' ? (
              <>
                <label>Node Label:</label>
                <input
                  type="text"
                  value={formData.label}
                  onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                  required
                />
              </>
            ) : (
              <>
                <label>Source Node ID:</label>
                <input
                  type="text"
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  required
                />
                <label>Target Node ID:</label>
                <input
                  type="text"
                  value={formData.target}
                  onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                  required
                />
              </>
            )}
            <button type="submit" style={{ marginTop: '10px' }}>
              Submit
            </button>
          </form>

          <button
            onClick={() => setShowSidebar(false)}
            style={{ marginTop: '15px', background: '#ccc' }}
          >
            Close
          </button>
        </div>
      )}

      {/* Main Diagram Area */}
      <div style={{ flex: 1, position: 'relative' }}>
        {/* Control buttons */}
        <div
          style={{
            position: 'absolute',
            zIndex: 10,
            top: 10,
            left: 10,
            background: 'white',
            padding: 10,
            borderRadius: 8,
            boxShadow: '0 0 5px rgba(0,0,0,0.2)',
          }}
        >
          <button onClick={() => { setFormType('node'); setShowSidebar(true); }}>+ Add Node</button>
          <button onClick={() => { setFormType('edge'); setShowSidebar(true); }} style={{ marginLeft: '10px' }}>+ Add Edge</button>
          <button onClick={() => {
            if (!selectedNode) return alert('Select a node to edit');
            const newLabel = prompt('Enter new label:', selectedNode.data.label);
            if (newLabel) editNode(selectedNode.id, newLabel);
          }} style={{ marginLeft: '10px' }}>✏️ Edit Node</button>
          <button onClick={() => {
            if (!selectedNode) return alert('Select a node to delete');
            deleteNode(selectedNode.id);
          }} style={{ marginLeft: '10px' }}>🗑 Delete Node</button>
          <button onClick={clearAll} style={{ padding: "3px", border: "1px solid black", borderRadius: "4px",  marginLeft: '10px', backgroundColor: 'red', color: 'white' }}>
            Clear All
          </button>
        </div>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          fitView
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
}

export default App;

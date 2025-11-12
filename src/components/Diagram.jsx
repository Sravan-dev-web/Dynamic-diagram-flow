import React from 'react';
import ReactFlow, {
ReactFlowProvider,
addEdge,
Controls,
Background,
MiniMap,
useNodesState,
useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';


function Diagram({ initialNodes, initialEdges, onNodesChangeState, onEdgesChangeState }) {
const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);


// Bubble updates up
React.useEffect(() => {
    onNodesChangeState(nodes);
}, [nodes]);


React.useEffect(() => {
    onEdgesChangeState(edges);
}, [edges]);


const onConnect = (connection) => {
    const newEdge = addEdge(connection, edges);
    setEdges(newEdge);
};


return (
    <div className="reactflow-wrapper">
        <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} fitView>
        <MiniMap />
        <Controls />
        <Background gap={16} />
        </ReactFlow>
    </div>
);
}


export default function DiagramWrapper(props) {
return (
    <ReactFlowProvider>
        <Diagram {...props} />
    </ReactFlowProvider>
  );
}
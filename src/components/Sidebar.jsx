import React from 'react';
import NodeForm from './components/NodeForm';
import EdgeForm from './components/EdgeForm';


export default function Sidebar({ nodes, edges, onAddNode, onEditNode, onDeleteNode, onAddEdge, onDeleteEdge, selectedNode, setSelectedNode, onReset }) {
return (
    <aside className="sidebar">
        <h3>Diagram Controls</h3>

        <div style={{ marginBottom: 12 }}>
            <button className="button" onClick={() => onReset()}>Reset to sample</button>
        </div>

        <section style={{ marginTop: 12 }}>
            <h4 className="small">Add / Edit Node</h4>
            <NodeForm onAddNode={onAddNode} onEditNode={onEditNode} selectedNode={selectedNode} />
            <div style={{ marginTop: 8 }}>
                <label className="small">Select Node to edit/delete</label>
                <select className="input" value={selectedNode?.id || ''} onChange={(e) => setSelectedNode(nodes.find(n => n.id === e.target.value) || null)}>
                    <option value="">--none--</option>
                    {nodes.map(n => <option key={n.id} value={n.id}>{n.data?.label || n.id}</option>)}
                </select>
                <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
                    <button className="button secondary" onClick={() => { if (selectedNode) onDeleteNode(selectedNode.id); }}>Delete Node</button>
                </div>
            </div>
        </section>

    <hr />

        <section>
            <h4 className="small">Add Edge</h4>
            <EdgeForm nodes={nodes} onAddEdge={onAddEdge} />


            <div style={{ marginTop: 8 }}>
                <label className="small">Existing edges</label>
                <div style={{ maxHeight: 160, overflow: 'auto', border: '1px solid #eee', padding: 8, borderRadius: 6 }}>
                {edges.length === 0 && <div className="note">No edges yet</div>}
                {edges.map(e => (
                <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
                <div className="small">{e.id}: {e.source} → {e.target}</div>
                <button className="button secondary" onClick={() => onDeleteEdge(e.id)}>Delete</button>
                </div>
              ))}
              </div>
            </div>
        </section>

    <hr />
        <div className="note">Tips: Drag nodes, connect using the small handles, or use forms above to modify the flow. State is persisted to localStorage.</div>
    </aside>
);
}
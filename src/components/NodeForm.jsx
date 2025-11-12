import React from 'react';

export default function NodeForm({ onAddNode, onEditNode, selectedNode }) {
const [id, setId] = React.useState('');
const [label, setLabel] = React.useState('');
const [x, setX] = React.useState(200);
const [y, setY] = React.useState(200);

React.useEffect(() => {
    if (selectedNode) {
    setId(selectedNode.id);
    setLabel(selectedNode.data?.label || '');
    setX(selectedNode.position?.x || 200);
    setY(selectedNode.position?.y || 200);
    } else {
    setId(''); setLabel(''); setX(200); setY(200);
    }
}, [selectedNode]);


const submit = (e) => {
    e.preventDefault();
    const node = {
    id: id || String(Date.now()),
    type: 'default',
    position: { x: Number(x), y: Number(y) },
      data: { label }
    };
    if (selectedNode) onEditNode(node);
    else onAddNode(node);
};


return (
<form onSubmit={submit}>
    <div className="form-row">
        <label className="small">Node ID (optional)</label>
        <input className="input" value={id} onChange={e => setId(e.target.value)} placeholder="auto-generated if empty" />
    </div>
    <div className="form-row">
        <label className="small">Label</label>
        <input className="input" value={label} onChange={e => setLabel(e.target.value)} required />
    </div>
    <div className="form-row">
        <label className="small">X</label>
        <input className="input" type="number" value={x} onChange={e => setX(e.target.value)} />
    </div>
    <div className="form-row">
        <label className="small">Y</label>
        <input className="input" type="number" value={y} onChange={e => setY(e.target.value)} />
    </div>
    <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit" className="button">{selectedNode ? 'Update Node' : 'Add Node'}</button>
    </div>
</form>
);
}

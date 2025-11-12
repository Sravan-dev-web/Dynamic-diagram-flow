import React from 'react';


export default function EdgeForm({ nodes, onAddEdge }) {
const [source, setSource] = React.useState('');
const [target, setTarget] = React.useState('');


const submit = (e) => {
    e.preventDefault();
    if (!source || !target) return;
    const eid = `e${source}-${target}-${Date.now()}`;
    onAddEdge({ id: eid, source, target, type: 'smoothstep' });
    setSource(''); setTarget('');
};


return (
    <form onSubmit={submit}>
        <div className="form-row">
            <label className="small">Source</label>
            <select className="input" value={source} onChange={e => setSource(e.target.value)}>
            <option value="">--select--</option>
            {nodes.map(n => <option key={n.id} value={n.id}>{n.data?.label || n.id}</option>)}
            </select>
        </div>
        <div className="form-row">
            <label className="small">Target</label>
            <select className="input" value={target} onChange={e => setTarget(e.target.value)}>
            <option value="">--select--</option>
            {nodes.map(n => <option key={n.id} value={n.id}>{n.data?.label || n.id}</option>)}
            </select>
        </div>
        <div>
            <button type="submit" className="button">Add Edge</button>
        </div>
    </form>
);
}
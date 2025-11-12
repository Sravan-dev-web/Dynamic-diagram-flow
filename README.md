Dynamic Diagram Flow using React Flow

This project is an interactive React application that dynamically creates diagram flows using metadata.
Users can add, edit, remove, and connect nodes and edges using React Flow.
The app is fully responsive and includes a sidebar UI for entering metadata.

Project Overview:

Built using React and React Flow

Dynamic node and edge creation

Real-time diagram updates

Responsive layout for all screen sizes

Sidebar form for adding and editing data

Folder Structure:
src/
├── components/
│ ├── Diagram.js → React Flow rendering logic
│ ├── Sidebar.js → Sidebar form for node and edge input
│ ├── Sidebar.css → Styling for sidebar layout
├── metadata.json → Example nodes and edges
├── App.js → Main app component with state
├── App.css → Global and responsive styles
└── main.jsx → Entry point

Setup and Installation:

Clone the repository:
git clone https://github.com/
<your-username>/Dynamic-diagram-flow.git
cd Dynamic-diagram-flow

Install dependencies:
npm install

Start the application:
npm run dev
(Default URL: http://localhost:5173/
)

Metadata Example:
{
"nodes": [
{ "id": "1", "type": "default", "position": { "x": 100, "y": 150 }, "data": { "label": "Start Node" } },
{ "id": "2", "type": "default", "position": { "x": 400, "y": 150 }, "data": { "label": "Process Node" } },
{ "id": "3", "type": "default", "position": { "x": 700, "y": 150 }, "data": { "label": "End Node" } }
],
"edges": [
{ "id": "e1-2", "source": "1", "target": "2", "type": "smoothstep" },
{ "id": "e2-3", "source": "2", "target": "3", "type": "smoothstep" }
]
}

Usage:

Add Node: Enter label and click "Add Node"

Add Edge: Enter source and target IDs, then click "Add Edge"

Edit/Delete: Modify or remove nodes and edges

Lock Button: Prevents dragging of nodes

Fit View: Centers the diagram

Testing Checklist:

Add a node → New node appears

Add an edge → Nodes are connected

Delete a node → Node and connected edges removed

Edit label → Diagram updates instantly

Resize window → Diagram fits automatically

Lock mode → Disables drag

Reload → Data loads from metadata.json

Debugging:

Check browser console for missing IDs or invalid connections

Ensure unique node IDs

Verify metadata JSON structure

Future Enhancements:

Collapsible sidebar

Custom node colors and shapes

Import/export JSON data

LocalStorage persistence

Drag-and-drop node creation
import { useState } from 'react'
import data from "./data/data.json";
import TableRow from './components/TableRow';
import './App.css'

function App() {

  const [expanded, setExpanded] = useState({});
  const [selected, setSelected] = useState({});
  

  return (
   <div className='p-6 flex justify-center'>
    <div className="w-full max-w-xl bg-white p-4 rounded shadow">
    <h1 className='text-3xl text-center font-bold mb-6'>
      Expandable Table
    </h1>

    {data.rows.map((row) => (
      <TableRow 
      key={row.id} 
      row={row}
      expanded={expanded}
      setExpanded={setExpanded}
        selected={selected}
       setSelected={setSelected}
      level={0}
      />
    ))}
    </div>
   </div>
  )
}

export default App

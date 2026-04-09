import React from 'react'
import { FiPlus, FiMinus } from "react-icons/fi";

const TableRow = ({ row, expanded, setExpanded, level, selected, setSelected }) => {

    const isExpanded = expanded[row.id];

    const isSelected = selected[row.id];

    const toggleExpand = () => {
        setExpanded((prev) => ({
            ...prev,
            [row.id]: !prev[row.id]
        }));
    };

    const toggleSelect = () => {
         setSelected((prev) => ({
    ...prev,
    [row.id]: !prev[row.id]
  }));
    };
  return (
    <div>
        <div
  onClick={toggleSelect}
  style={{ marginLeft: level * 20 }}
  className={`border p-2 mb-2 cursor-pointer  ${
    isSelected ? "bg-blue-200" : "bg-white"
  }`}
>
            {/* expand button */}
            {row.children.length > 0 && (
                <button className='mr-2 cursor-pointer border rounded items-center'
  onClick={(e) => {
    e.stopPropagation();
    toggleExpand();
  }}
>
                    {isExpanded ? <FiMinus/> : <FiPlus/>}
                </button>
            )}
            {row.text1} | {row.text2} 


        </div>

        {/* show children */}
          {isExpanded &&
        row.children.map((child) => (
          <TableRow
            key={child.id}
            row={child}
            expanded={expanded}
            setExpanded={setExpanded}
             selected={selected}
            setSelected={setSelected}
            level={level + 1}
          />
        ))}
    </div>
  );
}

export default TableRow

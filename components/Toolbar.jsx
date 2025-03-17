import React, { useState } from 'react';
import { FaPlus, FaRobot, FaDownload, FaSave, FaTrash } from 'react-icons/fa';
import AIButton from './AIButton';
import ExportMenu from './ExportMenu';

const Toolbar = ({ onAddNote, onClearBoard, notes }) => {
  const [showExportMenu, setShowExportMenu] = useState(false);
  
  return (
    <div className="flex space-x-4">
      <button
        onClick={onAddNote}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center"
      >
        <FaPlus className="mr-2" /> Add Note
      </button>
      
      <AIButton notes={notes} />
      
      <div className="relative">
        <button
          onClick={() => setShowExportMenu(!showExportMenu)}
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded flex items-center"
        >
          <FaDownload className="mr-2" /> Export
        </button>
        
        {showExportMenu && (
          <ExportMenu 
            notes={notes} 
            onClose={() => setShowExportMenu(false)} 
          />
        )}
      </div>
      
      <button
        onClick={onClearBoard}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded flex items-center"
      >
        <FaTrash className="mr-2" /> Clear Board
      </button>
    </div>
  );
};

export default Toolbar; 
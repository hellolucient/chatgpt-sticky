import React, { useState, useEffect } from 'react';
import StickyNote from './StickyNote';
import Toolbar from './Toolbar';
import { v4 as uuidv4 } from 'uuid';

const Board = () => {
  const [notes, setNotes] = useState([]);
  const [boardName, setBoardName] = useState('Untitled Board');
  const [boardSize, setBoardSize] = useState({ width: 3000, height: 2000 }); // Large virtual board
  
  // Load notes from localStorage on initial render
  useEffect(() => {
    const savedNotes = localStorage.getItem('brainstorm-notes');
    const savedBoardName = localStorage.getItem('brainstorm-board-name');
    
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
    
    if (savedBoardName) {
      setBoardName(savedBoardName);
    }
  }, []);
  
  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('brainstorm-notes', JSON.stringify(notes));
  }, [notes]);
  
  // Save board name to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('brainstorm-board-name', boardName);
  }, [boardName]);
  
  // Listen for the custom event to add a note with content
  useEffect(() => {
    const handleAddNoteWithContent = (event) => {
      // Get the visible area of the board
      const boardElement = document.getElementById('board-container');
      const visibleWidth = boardElement.clientWidth;
      const visibleHeight = boardElement.clientHeight;
      
      // Get the scroll position
      const scrollLeft = boardElement.scrollLeft;
      const scrollTop = boardElement.scrollTop;
      
      // Calculate a position within the visible area
      const x = scrollLeft + Math.random() * (visibleWidth - 200);
      const y = scrollTop + Math.random() * (visibleHeight - 200);
      
      const newNote = {
        id: uuidv4(),
        content: event.detail.content,
        position: { x, y },
        color: 'yellow'
      };
      
      setNotes([...notes, newNote]);
    };
    
    window.addEventListener('addNoteWithContent', handleAddNoteWithContent);
    
    return () => {
      window.removeEventListener('addNoteWithContent', handleAddNoteWithContent);
    };
  }, [notes]);
  
  const addNote = () => {
    // Get the visible area of the board
    const boardElement = document.getElementById('board-container');
    const visibleWidth = boardElement.clientWidth;
    const visibleHeight = boardElement.clientHeight;
    
    // Get the scroll position
    const scrollLeft = boardElement.scrollLeft;
    const scrollTop = boardElement.scrollTop;
    
    // Calculate a position within the visible area
    const x = scrollLeft + Math.random() * (visibleWidth - 200);
    const y = scrollTop + Math.random() * (visibleHeight - 200);
    
    const newNote = {
      id: uuidv4(),
      content: '',
      position: { x, y },
      color: 'yellow'
    };
    
    setNotes([...notes, newNote]);
  };
  
  const updateNote = (id, updates) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, ...updates } : note
    ));
  };
  
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };
  
  const handleBoardNameChange = (e) => {
    setBoardName(e.target.value);
  };
  
  const clearBoard = () => {
    if (window.confirm('Are you sure you want to clear all notes?')) {
      setNotes([]);
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="p-4 bg-white shadow-md flex justify-between items-center">
        <input
          type="text"
          value={boardName}
          onChange={handleBoardNameChange}
          className="text-xl font-bold focus:outline-none border-b-2 border-transparent focus:border-blue-500"
        />
        <Toolbar 
          onAddNote={addNote} 
          onClearBoard={clearBoard}
          notes={notes}
        />
      </div>
      
      <div 
        id="board-container"
        className="flex-1 bg-gray-100 overflow-auto relative"
        style={{ cursor: 'grab' }}
      >
        <div 
          className="absolute"
          style={{ 
            width: `${boardSize.width}px`, 
            height: `${boardSize.height}px`,
            backgroundImage: 'radial-gradient(circle, #e5e5e5 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}
        >
          {notes.map(note => (
            <StickyNote
              key={note.id}
              id={note.id}
              initialContent={note.content}
              initialPosition={note.position}
              initialColor={note.color}
              onDelete={deleteNote}
              onUpdate={updateNote}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Board; 
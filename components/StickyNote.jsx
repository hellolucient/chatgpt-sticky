import React, { useState, useRef, useEffect } from 'react';
import Draggable from 'react-draggable';
import { FaTrash, FaPalette, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { SummarizerManager } from 'node-summarizer';

const StickyNote = ({ id, initialContent, initialPosition, initialColor, onDelete, onUpdate }) => {
  const [fullContent, setFullContent] = useState(initialContent || '');
  const [summary, setSummary] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [color, setColor] = useState(initialColor || 'yellow');
  const [expanded, setExpanded] = useState(false);
  const nodeRef = useRef(null);
  
  const colorOptions = ['yellow', 'blue', 'green', 'pink', 'purple', 'orange'];
  
  const colorClasses = {
    yellow: 'bg-yellow-200',
    blue: 'bg-blue-200',
    green: 'bg-green-200',
    pink: 'bg-pink-200',
    purple: 'bg-purple-200',
    orange: 'bg-orange-200'
  };
  
  // Generate summary when content changes
  useEffect(() => {
    if (fullContent) {
      // Simulate AI summary generation
      generateSummary(fullContent);
    }
  }, [fullContent]);
  
  const generateSummary = async (text) => {
    // For short text, just use it as is
    if (text.length <= 100) {
      setSummary(text);
      return;
    }
    
    try {
      // Create a new summarizer
      const summarizer = new SummarizerManager(text, 3); // 3 sentences max
      
      // Generate summary
      const result = await summarizer.getSummaryByRank();
      setSummary(result);
    } catch (error) {
      console.error('Error generating summary:', error);
      
      // Fallback to simple summarization
      if (text.includes('.')) {
        // Try to get the first sentence
        const firstSentence = text.split('.')[0];
        if (firstSentence.length < 100) {
          setSummary(firstSentence + '.');
        } else {
          // First sentence too long, truncate
          setSummary(text.substring(0, 100) + '...');
        }
      } else {
        // No periods, just truncate
        setSummary(text.substring(0, 100) + '...');
      }
    }
  };
  
  const handleDragStop = (e, data) => {
    onUpdate(id, {
      position: { x: data.x, y: data.y }
    });
  };
  
  const handleContentChange = (e) => {
    setFullContent(e.target.value);
    onUpdate(id, { content: e.target.value });
  };
  
  const handleContentBlur = () => {
    setIsEditing(false);
  };
  
  const handleColorChange = (newColor) => {
    setColor(newColor);
    setShowColorPicker(false);
    onUpdate(id, { color: newColor });
  };
  
  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  return (
    <Draggable
      nodeRef={nodeRef}
      defaultPosition={initialPosition || { x: 0, y: 0 }}
      onStop={handleDragStop}
      bounds="parent"
    >
      <div 
        ref={nodeRef}
        className={`w-64 p-4 rounded shadow-md relative ${colorClasses[color]} transition-all duration-300 ${expanded ? 'h-auto max-h-96' : 'h-64'}`}
      >
        <div className="absolute top-2 right-2 flex space-x-2">
          <button 
            onClick={() => setShowColorPicker(!showColorPicker)}
            className="text-gray-600 hover:text-gray-800"
          >
            <FaPalette />
          </button>
          <button 
            onClick={() => onDelete(id)}
            className="text-gray-600 hover:text-red-600"
          >
            <FaTrash />
          </button>
        </div>
        
        {showColorPicker && (
          <div className="absolute top-8 right-2 bg-white p-2 rounded shadow-md flex space-x-1">
            {colorOptions.map(colorOption => (
              <div 
                key={colorOption}
                className={`w-5 h-5 rounded-full ${colorClasses[colorOption]} cursor-pointer`}
                onClick={() => handleColorChange(colorOption)}
              />
            ))}
          </div>
        )}
        
        {isEditing ? (
          <textarea
            className="w-full h-full bg-transparent resize-none focus:outline-none"
            value={fullContent}
            onChange={handleContentChange}
            onBlur={handleContentBlur}
            autoFocus
            placeholder="Paste your text here..."
          />
        ) : (
          <div className="flex flex-col h-full">
            <div 
              className="flex-grow overflow-auto cursor-text"
              onClick={() => setIsEditing(true)}
            >
              {expanded ? fullContent : (summary || 'Click to add text')}
            </div>
            
            {fullContent && (
              <div className="mt-2 flex justify-center">
                <button
                  onClick={toggleExpand}
                  className="text-gray-600 hover:text-gray-800 flex items-center text-sm"
                >
                  {expanded ? (
                    <>
                      <FaChevronUp className="mr-1" /> Show Less
                    </>
                  ) : (
                    <>
                      <FaChevronDown className="mr-1" /> Show More
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </Draggable>
  );
};

export default StickyNote; 
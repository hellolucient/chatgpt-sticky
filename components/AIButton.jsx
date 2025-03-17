import React, { useState } from 'react';
import { FaRobot } from 'react-icons/fa';
import axios from 'axios';

const AIButton = ({ notes }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [aiSummary, setAiSummary] = useState(null);
  
  const handleAISummarize = async () => {
    // For MVP, we'll simulate AI summarization
    setIsLoading(true);
    
    try {
      // In a real implementation, you would call your AI API here
      // const response = await axios.post('/api/ai-summarize', { notes });
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate AI response
      const categories = {};
      const noteTexts = notes.map(note => note.content).filter(content => content.trim() !== '');
      
      if (noteTexts.length === 0) {
        alert('Add some notes with content before summarizing!');
        setIsLoading(false);
        return;
      }
      
      // Simple categorization based on keywords
      noteTexts.forEach(text => {
        if (text.toLowerCase().includes('feature')) {
          categories['Features'] = (categories['Features'] || []).concat(text);
        } else if (text.toLowerCase().includes('bug') || text.toLowerCase().includes('fix')) {
          categories['Bugs'] = (categories['Bugs'] || []).concat(text);
        } else if (text.toLowerCase().includes('idea')) {
          categories['Ideas'] = (categories['Ideas'] || []).concat(text);
        } else {
          categories['Miscellaneous'] = (categories['Miscellaneous'] || []).concat(text);
        }
      });
      
      const summary = {
        totalNotes: notes.length,
        categories,
        mainThemes: ['Brainstorming', 'Project Planning', 'Feature Development']
      };
      
      setAiSummary(summary);
    } catch (error) {
      console.error('Error summarizing with AI:', error);
      alert('Failed to summarize notes. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div>
      <button
        onClick={handleAISummarize}
        disabled={isLoading}
        className={`bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded flex items-center ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <FaRobot className="mr-2" /> 
        {isLoading ? 'Analyzing...' : 'AI Summarize'}
      </button>
      
      {aiSummary && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-2xl max-h-[80vh] overflow-auto">
            <h2 className="text-2xl font-bold mb-4">AI Summary</h2>
            
            <div className="mb-4">
              <p><strong>Total Notes:</strong> {aiSummary.totalNotes}</p>
              <p><strong>Main Themes:</strong> {aiSummary.mainThemes.join(', ')}</p>
            </div>
            
            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">Categories</h3>
              {Object.entries(aiSummary.categories).map(([category, items]) => (
                <div key={category} className="mb-3">
                  <h4 className="font-medium text-lg">{category} ({items.length})</h4>
                  <ul className="list-disc pl-5">
                    {items.map((item, index) => (
                      <li key={index} className="mb-1">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <button
              onClick={() => setAiSummary(null)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIButton; 
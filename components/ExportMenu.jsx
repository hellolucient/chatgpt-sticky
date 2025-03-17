import React from 'react';
import { FaFileAlt, FaFileCode, FaFileDownload } from 'react-icons/fa';

const ExportMenu = ({ notes, onClose }) => {
  const exportAsText = () => {
    const text = notes
      .map(note => note.content)
      .filter(content => content.trim() !== '')
      .join('\n\n---\n\n');
    
    downloadFile(text, 'brainstorm-notes.txt', 'text/plain');
    onClose();
  };
  
  const exportAsJSON = () => {
    const json = JSON.stringify(notes, null, 2);
    downloadFile(json, 'brainstorm-notes.json', 'application/json');
    onClose();
  };
  
  const exportAsHTML = () => {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Brainstorm Notes</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .note { 
            padding: 15px; 
            margin-bottom: 20px; 
            border-radius: 5px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          .yellow { background-color: #fff9c4; }
          .blue { background-color: #bbdefb; }
          .green { background-color: #c8e6c9; }
          .pink { background-color: #f8bbd0; }
          .purple { background-color: #e1bee7; }
          .orange { background-color: #ffe0b2; }
        </style>
      </head>
      <body>
        <h1>Brainstorm Notes</h1>
        ${notes
          .filter(note => note.content.trim() !== '')
          .map(note => `
            <div class="note ${note.color || 'yellow'}">
              ${note.content.replace(/\n/g, '<br>')}
            </div>
          `)
          .join('')}
      </body>
      </html>
    `;
    
    downloadFile(html, 'brainstorm-notes.html', 'text/html');
    onClose();
  };
  
  const downloadFile = (content, fileName, contentType) => {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="absolute top-full right-0 mt-2 bg-white shadow-md rounded p-2 z-10">
      <button
        onClick={exportAsText}
        className="flex items-center px-4 py-2 hover:bg-gray-100 w-full text-left"
      >
        <FaFileAlt className="mr-2" /> Text (.txt)
      </button>
      <button
        onClick={exportAsJSON}
        className="flex items-center px-4 py-2 hover:bg-gray-100 w-full text-left"
      >
        <FaFileCode className="mr-2" /> JSON (.json)
      </button>
      <button
        onClick={exportAsHTML}
        className="flex items-center px-4 py-2 hover:bg-gray-100 w-full text-left"
      >
        <FaFileDownload className="mr-2" /> HTML (.html)
      </button>
    </div>
  );
};

export default ExportMenu; 
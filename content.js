// Wait for the page to fully load
window.addEventListener('load', () => {
  // Function to add the button to ChatGPT messages
  function addButtonsToChatGPTMessages() {
    // Find all message containers that don't already have our button
    const messageContainers = document.querySelectorAll('.markdown');
    
    messageContainers.forEach(container => {
      // Skip if we've already added a button to this container
      if (container.querySelector('.brainstorm-button')) return;
      
      // Create the button
      const button = document.createElement('button');
      button.className = 'brainstorm-button';
      button.textContent = 'Send to Brainstorm';
      button.title = 'Send this text to your Brainstorming app';
      
      // Add click event
      button.addEventListener('click', () => {
        const text = container.textContent;
        sendToBrainstormApp(text);
      });
      
      // Add the button to the container
      container.appendChild(button);
    });
  }
  
  // Function to send text to your brainstorming app
  function sendToBrainstormApp(text) {
    // Get the app URL from storage or use default
    chrome.storage.sync.get(['brainstormAppUrl'], (result) => {
      const appUrl = result.brainstormAppUrl || 'http://localhost:3000';
      
      // Open the app in a new tab with the text as a URL parameter
      const encodedText = encodeURIComponent(text);
      const url = `${appUrl}?newNote=${encodedText}`;
      window.open(url, '_blank');
    });
  }
  
  // Run initially
  addButtonsToChatGPTMessages();
  
  // Set up a MutationObserver to detect when new messages are added
  const observer = new MutationObserver((mutations) => {
    addButtonsToChatGPTMessages();
  });
  
  // Start observing the chat container
  const chatContainer = document.querySelector('#__next');
  if (chatContainer) {
    observer.observe(chatContainer, { childList: true, subtree: true });
  }
}); 
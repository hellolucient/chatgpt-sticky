document.addEventListener('DOMContentLoaded', () => {
  const appUrlInput = document.getElementById('appUrl');
  const saveButton = document.getElementById('saveButton');
  
  // Load saved URL
  chrome.storage.sync.get(['brainstormAppUrl'], (result) => {
    if (result.brainstormAppUrl) {
      appUrlInput.value = result.brainstormAppUrl;
    } else {
      appUrlInput.value = 'http://localhost:3000';
    }
  });
  
  // Save URL when button is clicked
  saveButton.addEventListener('click', () => {
    const url = appUrlInput.value;
    chrome.storage.sync.set({ brainstormAppUrl: url }, () => {
      saveButton.textContent = 'Saved!';
      setTimeout(() => {
        saveButton.textContent = 'Save';
      }, 1500);
    });
  });
}); 
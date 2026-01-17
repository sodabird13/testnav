// App initialization
document.addEventListener('DOMContentLoaded', () => {
  const messageInput = document.getElementById('messageInput');
  const chatMessages = document.getElementById('chatMessages');
  const sendBtn = document.getElementById('sendBtn');
  
  // ==================== TEXTAREA AUTO-EXPAND ====================
  const computedStyle = window.getComputedStyle(messageInput);
  const lineHeight = parseFloat(computedStyle.lineHeight) || parseFloat(computedStyle.fontSize) * 1.4;
  const maxLines = 6;
  const maxHeight = lineHeight * maxLines;
  
  function adjustTextareaHeight() {
    messageInput.style.height = 'auto';
    const scrollHeight = messageInput.scrollHeight;
    
    if (scrollHeight <= maxHeight) {
      messageInput.style.height = scrollHeight + 'px';
      messageInput.style.overflowY = 'hidden';
    } else {
      messageInput.style.height = maxHeight + 'px';
      messageInput.style.overflowY = 'auto';
    }
  }
  
  messageInput.addEventListener('input', adjustTextareaHeight);
  messageInput.addEventListener('paste', () => setTimeout(adjustTextareaHeight, 0));
  
  // ==================== SEND MESSAGE FUNCTIONALITY ====================
  function sendMessage() {
    const text = messageInput.value.trim();
    if (text) {
      addMessage(text, true);
      messageInput.value = '';
      adjustTextareaHeight();
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  }
  
  // Send on Enter (Shift+Enter for new line)
  messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
  
  // Send button click
  sendBtn.addEventListener('click', sendMessage);
  
  // ==================== ADD MESSAGE TO CHAT ====================
  function addMessage(text, isSent) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isSent ? 'message-sent' : 'message-received'}`;
    
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
    
    if (isSent) {
      messageDiv.innerHTML = `
        <div class="message-bubble">${escapeHtml(text)}</div>
        <div class="message-time">${timeStr} <span class="read-receipt">✓✓</span></div>
      `;
    } else {
      messageDiv.innerHTML = `
        <img src="/avatar.png" alt="Sara" class="message-avatar">
        <div class="message-content">
          <div class="message-bubble">${escapeHtml(text)}</div>
          <div class="message-time">${timeStr}</div>
        </div>
      `;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
  
  // Initial scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
  
  // ==================== VIEW NAVIGATION ====================
  const navItems = document.querySelectorAll('.nav-item');
  const views = document.querySelectorAll('.view');
  
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Update active nav item
      navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      
      // Show corresponding view
      const viewName = item.dataset.view;
      views.forEach(view => {
        view.classList.remove('active');
        if (view.id === `view-${viewName}`) {
          view.classList.add('active');
        }
      });
    });
  });
  
  // ==================== SERVICE WORKER ====================
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js')
        .then(registration => {
          console.log('ServiceWorker registered:', registration.scope);
        })
        .catch(error => {
          console.log('ServiceWorker registration failed:', error);
        });
    });
  }
});

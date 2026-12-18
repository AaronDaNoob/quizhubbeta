export const SELECTORS = {
  chatInput: [
    'div.ProseMirror[contenteditable="true"]',
    '[data-testid="chat-input"]',
    'textarea[placeholder*="Message"]',
    'textarea'
  ],
  sendButton: [
    'button[aria-label="Send message"]',
    'button[data-testid="send-button"]',
    'button.send-button',
    'button:has(svg)'
  ],
  assistantMessages: [
    'div.font-claude-message',
    '[data-test-render-count]',
    '.markdown',
    '.prose'
  ],
  stopButton: [
    'button[aria-label="Stop generation"]',
    'button[aria-label="Stop"]',
    '[data-testid="stop-button"]'
  ]
}

// Main chat application functionality
class ARHVerifyDemo {
    constructor() {
        this.currentResponse = null;
        this.messageCount = 0;
        this.initializeElements();
        this.bindEvents();
        this.initializeWelcome();
    }

    initializeElements() {
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.verificationPanel = document.getElementById('verificationPanel');
        this.panelOverlay = document.getElementById('panelOverlay');
        this.closePanel = document.getElementById('closePanel');
        this.sourcesContainer = document.getElementById('sourcesContainer');
        this.themeToggle = document.getElementById('themeToggle');
        this.caretButton = document.getElementById('caretButton');
        this.caretDropdown = document.getElementById('caretDropdown');
        this.whyConfidenceBtn = document.getElementById('whyConfidenceBtn');
        this.confidenceExplanation = document.getElementById('confidenceExplanation');
    }

    bindEvents() {
        // Send message events
        this.sendButton.addEventListener('click', () => this.handleSendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.handleSendMessage();
            }
        });

        // Panel events
        this.closePanel.addEventListener('click', () => this.closeVerificationPanel());
        this.panelOverlay.addEventListener('click', () => this.closeVerificationPanel());

        // Theme toggle (placeholder functionality)
        this.themeToggle.addEventListener('click', (e) => {
            console.log('Theme toggle clicked');
            // Toggle functionality can be added here
        });

        // Input validation
        this.messageInput.addEventListener('input', () => {
            this.sendButton.disabled = !this.messageInput.value.trim();
        });
        
        // Caret dropdown events
        this.caretButton.addEventListener('click', () => this.toggleCaretDropdown());
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.caretButton.contains(e.target) && !this.caretDropdown.contains(e.target)) {
                this.closeCaretDropdown();
            }
        });
        
        // Add click handlers for dropdown items
        this.addCaretDropdownHandlers();
        
        // Confidence explanation toggle
        this.whyConfidenceBtn.addEventListener('click', () => this.toggleConfidenceExplanation());
    }

    initializeWelcome() {
        // Hide welcome section when first message is sent
        this.welcomeSection = document.querySelector('.welcome-section');
        
        // Add click handlers for suggested prompt cards
        this.addPromptCardHandlers();
    }

    addPromptCardHandlers() {
        const promptCards = document.querySelectorAll('.prompt-card');
        promptCards.forEach(card => {
            card.addEventListener('click', () => {
                const prompt = card.getAttribute('data-prompt');
                if (prompt) {
                    // Set the input value
                    this.messageInput.value = prompt;
                    
                    // Trigger the send message
                    this.handleSendMessage();
                }
            });
        });
    }
    
    
    toggleCaretDropdown() {
        if (this.caretDropdown.classList.contains('open')) {
            this.closeCaretDropdown();
        } else {
            this.openCaretDropdown();
        }
    }
    
    openCaretDropdown() {
        this.caretDropdown.classList.add('open');
        this.caretButton.classList.add('open');
    }
    
    closeCaretDropdown() {
        this.caretDropdown.classList.remove('open');
        this.caretButton.classList.remove('open');
    }

    toggleConfidenceExplanation() {
        const isOpen = this.confidenceExplanation.classList.contains('open');
        
        if (isOpen) {
            this.confidenceExplanation.classList.remove('open');
            this.whyConfidenceBtn.classList.remove('open');
        } else {
            this.confidenceExplanation.classList.add('open');
            this.whyConfidenceBtn.classList.add('open');
        }
    }
}

// Global function for source explanation accordion
function toggleSourceExplanation(button) {
    const sourceCard = button.closest('.source-card');
    const explanation = sourceCard.querySelector('.source-explanation');
    const isOpen = explanation.classList.contains('open');
    
    if (isOpen) {
        explanation.classList.remove('open');
        button.classList.remove('open');
    } else {
        explanation.classList.add('open');
        button.classList.add('open');
    }
}

// Function to generate source-specific explanations
function getSourceExplanation(confidence, platform) {
    const explanations = {
        'Red Hat Documentation': {
            high: 'This official Red Hat documentation provides authoritative, up-to-date information directly from the source, ensuring high accuracy and reliability for your query.',
            medium: 'This Red Hat documentation offers solid technical guidance, though some details may require cross-referencing with other sources for complete coverage.',
            low: 'This documentation provides basic information but may lack specific details or recent updates relevant to your particular use case.'
        },
        'Red Hat Support': {
            high: 'This Red Hat Support resource offers expert-level guidance with comprehensive coverage and proven solutions for production environments.',
            medium: 'This support documentation provides helpful information, though some advanced scenarios may require additional research or expert consultation.',
            low: 'This support resource offers general guidance but may not address the specific nuances of your particular situation or environment.'
        },
        'Red Hat Knowledgebase': {
            high: 'This knowledgebase article contains detailed, tested solutions with high confidence in their applicability to your specific query.',
            medium: 'This knowledgebase entry provides useful information, though some aspects may need verification against current best practices.',
            low: 'This knowledgebase resource offers basic guidance but may require additional validation or more recent information for your specific needs.'
        },
        'Red Hat Community': {
            high: 'This community resource contains well-vetted information from experienced users with strong relevance to your query.',
            medium: 'This community discussion provides helpful insights, though some information may need verification against official sources.',
            low: 'This community content offers general guidance but may lack the depth or specificity needed for your particular requirements.'
        },
        'Red Hat Developer': {
            high: 'This developer resource provides current, practical guidance with strong technical accuracy for your specific use case.',
            medium: 'This developer documentation offers useful information, though some details may need updating or additional context.',
            low: 'This developer resource provides basic guidance but may require additional research or more recent information for your specific needs.'
        },
        'Red Hat Consulting': {
            high: 'This consulting resource offers expert-level guidance with proven methodologies and high confidence in real-world applicability.',
            medium: 'This consulting documentation provides solid advice, though some approaches may need adaptation to your specific environment.',
            low: 'This consulting resource offers general guidance but may require customization or additional expertise for your particular situation.'
        },
        'Red Hat Training': {
            high: 'This training material provides comprehensive, structured learning content with high confidence in its educational value and accuracy.',
            medium: 'This training resource offers good foundational information, though some advanced topics may need additional exploration.',
            low: 'This training content provides basic coverage but may lack the depth or specificity needed for your particular learning objectives.'
        }
    };
    
    const platformKey = Object.keys(explanations).find(key => platform.includes(key)) || 'Red Hat Documentation';
    const confidenceLevel = confidence >= 75 ? 'high' : confidence >= 50 ? 'medium' : 'low';
    
    return explanations[platformKey][confidenceLevel];
}

class ChatInterface {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.initializeWelcome();
    }

    initializeElements() {
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.chatMessages = document.getElementById('chatMessages');
        this.verificationPanel = document.getElementById('verificationPanel');
        this.panelOverlay = document.getElementById('panelOverlay');
        this.closePanel = document.getElementById('closePanel');
        this.sourcesContainer = document.getElementById('sourcesContainer');
        this.themeToggle = document.getElementById('themeToggle');
        this.caretButton = document.getElementById('caretButton');
        this.caretDropdown = document.getElementById('caretDropdown');
        this.whyConfidenceBtn = document.getElementById('whyConfidenceBtn');
        this.confidenceExplanation = document.getElementById('confidenceExplanation');
    }

    bindEvents() {
        // Send message events
        this.sendButton.addEventListener('click', () => this.handleSendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSendMessage();
            }
        });

        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // New chat icon
        this.newChatIcon = document.getElementById('newChatIcon');
        this.newChatIcon.addEventListener('click', () => this.startNewChat());

        // Verification panel
        this.closePanel.addEventListener('click', () => this.closeVerificationPanel());
        this.panelOverlay.addEventListener('click', () => this.closeVerificationPanel());

        // Caret dropdown
        this.caretButton.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleCaretDropdown();
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.caretDropdown.contains(e.target) && !this.caretButton.contains(e.target)) {
                this.closeCaretDropdown();
            }
        });
        
        // Add click handlers for dropdown items
        this.addCaretDropdownHandlers();
        
        // Add prompt card handlers
        this.addPromptCardHandlers();
        
        // Confidence explanation toggle
        this.whyConfidenceBtn.addEventListener('click', () => this.toggleConfidenceExplanation());
    }

    initializeWelcome() {
        // Hide welcome section when first message is sent
        this.welcomeSection = document.querySelector('.welcome-section');
    }

    addCaretDropdownHandlers() {
        // Use event delegation for dropdown items
        document.addEventListener('click', (e) => {
            if (e.target.closest('.caret-dropdown-item')) {
                const item = e.target.closest('.caret-dropdown-item');
                const promptText = item.textContent.trim();
                this.messageInput.value = promptText;
                this.handleSendMessage();
                this.closeCaretDropdown();
            }
        });
    }

    openCaretDropdown() {
        this.caretDropdown.classList.add('open');
        this.caretButton.classList.add('open');
    }
    
    closeCaretDropdown() {
        this.caretDropdown.classList.remove('open');
        this.caretButton.classList.remove('open');
    }

    toggleCaretDropdown() {
        if (this.caretDropdown.classList.contains('open')) {
            this.closeCaretDropdown();
        } else {
            this.openCaretDropdown();
        }
    }

    toggleConfidenceExplanation() {
        const isOpen = this.confidenceExplanation.classList.contains('open');
        
        if (isOpen) {
            this.confidenceExplanation.classList.remove('open');
            this.whyConfidenceBtn.classList.remove('open');
        } else {
            this.confidenceExplanation.classList.add('open');
            this.whyConfidenceBtn.classList.add('open');
        }
    }

    addPromptCardHandlers() {
        // Handle welcome section prompt cards using event delegation
        document.addEventListener('click', (e) => {
            if (e.target.closest('.prompt-card')) {
                const card = e.target.closest('.prompt-card');
                const promptText = card.querySelector('.prompt-question').textContent.trim();
                this.messageInput.value = promptText;
                this.handleSendMessage();
            }
        });
    }

    startNewChat() {
        console.log('New chat clicked!');
        
        // Clear all messages
        this.chatMessages.innerHTML = '';
        
        // Show welcome section - try to find it if not already initialized
        if (!this.welcomeSection) {
            this.welcomeSection = document.querySelector('.welcome-section');
        }
        
        if (this.welcomeSection) {
            console.log('Showing welcome section');
            this.welcomeSection.style.display = 'block';
        } else {
            console.log('Welcome section not found');
        }
        
        // Reset message count
        this.messageCount = 0;
        this.currentResponse = null;
        
        // Close verification panel if open
        this.closeVerificationPanel();
        
        // Clear input
        this.messageInput.value = '';
        
        // Focus on input
        this.messageInput.focus();
    }

    async handleSendMessage() {
        const message = this.messageInput.value.trim();
        if (!message) return;

        // Clear input
        this.messageInput.value = '';
        this.sendButton.disabled = true;

        // Hide welcome section on first message
        if (this.welcomeSection) {
            this.welcomeSection.style.display = 'none';
        }

        // Add user message
        this.addUserMessage(message);

        // Get loading time based on question
        const loadingTime = this.getLoadingTime(message);

        // Show typing indicator (triple dots) for 4 seconds
        this.showTypingIndicator();

        // Wait 4 seconds, then fade out dots (400ms) and start loading messages
        await this.delay(4000);
        
        // Fade out typing indicator
        this.hideTypingIndicator();

        // Wait for fade out transition (400ms), then start loading messages
        await this.delay(400);

        // Show loading messages (adjust loading time to account for the 4.4s already elapsed)
        const remainingLoadingTime = Math.max(0, loadingTime - 4400);
        if (remainingLoadingTime > 0) {
            this.showLoadingMessages(remainingLoadingTime);
        }

        // Wait for the remaining loading time
        await this.delay(remainingLoadingTime);

        // Hide loading messages
        this.hideLoadingMessages();

        // Get AI response
        const response = responseDatabase.findResponse(message);
        this.currentResponse = response;

        // Add AI message
        this.addAIMessage(response);

        // Re-enable send button
        this.sendButton.disabled = false;

        // Scroll to bottom
        this.scrollToBottom();
    }

    addUserMessage(message) {
        const messageElement = this.createMessageElement('user', message);
        this.chatMessages.appendChild(messageElement);
        
        // Add AI avatar and timestamp below user message
        this.addAIAvatarAndTimestamp();
        
        this.scrollToBottom();
    }

    addAIAvatarAndTimestamp() {
        // Create AI message container
        const aiMessageDiv = document.createElement('div');
        aiMessageDiv.className = 'message ai-message';
        aiMessageDiv.id = 'aiMessageContainer';

        // Avatar with animated rainbow gradient
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar ai-avatar-animated';
        avatar.style.width = '40px';
        avatar.style.height = '40px';
        avatar.style.borderRadius = '50%';
        avatar.style.backgroundColor = '#1E1E1E';
        avatar.style.display = 'flex';
        avatar.style.alignItems = 'center';
        avatar.style.justifyContent = 'center';
        avatar.style.flexShrink = '0';
        avatar.style.padding = '0';
        avatar.innerHTML = this.createAnimatedAIAvatar();

        // Content
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';

        // AI Tag and Timestamp
        const timestampDiv = document.createElement('div');
        timestampDiv.className = 'message-timestamp';
        
        // AI Tag
        const aiTag = document.createElement('span');
        aiTag.className = 'ai-tag';
        aiTag.textContent = 'AI';
        
        // Timestamp
        const timestamp = document.createElement('span');
        timestamp.textContent = `  ${this.getCurrentTimestamp()}`;
        
        timestampDiv.appendChild(aiTag);
        timestampDiv.appendChild(timestamp);
        contentDiv.appendChild(timestampDiv);

        aiMessageDiv.appendChild(avatar);
        aiMessageDiv.appendChild(contentDiv);
        this.chatMessages.appendChild(aiMessageDiv);
    }

    createAnimatedAIAvatar() {
        const uniqueId = 'paint0_linear_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        return `
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 1C36.7029 1 47 11.2945 47 23.9922C46.9998 36.6897 36.7027 46.9834 24 46.9834C11.2973 46.9834 1.00023 36.6897 1 23.9922C1 11.2945 11.2971 1 24 1Z" fill="#1E1E1E" stroke="url(#${uniqueId})" stroke-width="2"/>
                <path d="M34.5832 24.4843L27.9286 23.0714L26.5157 16.4168C26.4662 16.1695 26.2473 16 26 16C25.7527 16 25.5338 16.1766 25.4843 16.4168L24.0714 23.0714L17.4168 24.4843C17.1695 24.5338 17 24.7527 17 25C17 25.2473 17.1766 25.4662 17.4168 25.5157L24.0714 26.9286L25.4843 33.5832C25.5338 33.8305 25.7527 34 26 34C26.2473 34 26.4662 33.8234 26.5157 33.5832L27.9286 26.9286L34.5832 25.5157C34.8305 25.4662 35 25.2473 35 25C35 24.7527 34.8234 24.5338 34.5832 24.4843Z" fill="white"/>
                <path d="M17 21C17.2439 21 17.4599 20.8258 17.5087 20.5888L18.0453 18.0453L20.5888 17.5087C20.8328 17.4599 21 17.2439 21 17C21 16.7561 20.8258 16.5401 20.5888 16.4913L18.0453 15.9547L17.5087 13.4111C17.4599 13.1672 17.2439 13 17 13C16.7561 13 16.5401 13.1742 16.4913 13.4111L15.9547 15.9547L13.4111 16.4913C13.1672 16.5401 13 16.7561 13 17C13 17.2439 13.1742 17.4599 13.4111 17.5087L15.9547 18.0453L16.4913 20.5888C16.5401 20.8328 16.7561 21 17 21Z" fill="white"/>
                <defs>
                    <linearGradient id="${uniqueId}" x1="0" y1="23.9917" x2="48" y2="23.9917" gradientUnits="userSpaceOnUse">
                        <stop class="rainbow-stop-1" stop-color="#ff0000"/>
                        <stop class="rainbow-stop-2" offset="1" stop-color="#8000ff"/>
                    </linearGradient>
                </defs>
            </svg>
        `;
    }

    createConfidenceAIAvatar(confidence) {
        const uniqueId = 'paint0_linear_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        return `
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 1C36.7029 1 47 11.2945 47 23.9922C46.9998 36.6897 36.7027 46.9834 24 46.9834C11.2973 46.9834 1.00023 36.6897 1 23.9922C1 11.2945 11.2971 1 24 1Z" fill="#1E1E1E" stroke="url(#${uniqueId})" stroke-width="2"/>
                <path d="M34.5832 24.4843L27.9286 23.0714L26.5157 16.4168C26.4662 16.1695 26.2473 16 26 16C25.7527 16 25.5338 16.1766 25.4843 16.4168L24.0714 23.0714L17.4168 24.4843C17.1695 24.5338 17 24.7527 17 25C17 25.2473 17.1766 25.4662 17.4168 25.5157L24.0714 26.9286L25.4843 33.5832C25.5338 33.8305 25.7527 34 26 34C26.2473 34 26.4662 33.8234 26.5157 33.5832L27.9286 26.9286L34.5832 25.5157C34.8305 25.4662 35 25.2473 35 25C35 24.7527 34.8234 24.5338 34.5832 24.4843Z" fill="white"/>
                <path d="M17 21C17.2439 21 17.4599 20.8258 17.5087 20.5888L18.0453 18.0453L20.5888 17.5087C20.8328 17.4599 21 17.2439 21 17C21 16.7561 20.8258 16.5401 20.5888 16.4913L18.0453 15.9547L17.5087 13.4111C17.4599 13.1672 17.2439 13 17 13C16.7561 13 16.5401 13.1742 16.4913 13.4111L15.9547 15.9547L13.4111 16.4913C13.1672 16.5401 13 16.7561 13 17C13 17.2439 13.1742 17.4599 13.4111 17.5087L15.9547 18.0453L16.4913 20.5888C16.5401 20.8328 16.7561 21 17 21Z" fill="white"/>
                <defs>
                    <linearGradient id="${uniqueId}" x1="0" y1="23.9917" x2="48" y2="23.9917" gradientUnits="userSpaceOnUse">
                        <stop class="confidence-stop-1" stop-color="#0080ff"/>
                        <stop class="confidence-stop-2" offset="1" stop-color="#00ff00"/>
                    </linearGradient>
                </defs>
            </svg>
        `;
    }

    getConfidenceClass(confidence) {
        if (confidence >= 88) return 'ai-avatar-confidence-88';
        if (confidence >= 75) return 'ai-avatar-confidence-75';
        if (confidence >= 62) return 'ai-avatar-confidence-62';
        if (confidence >= 50) return 'ai-avatar-confidence-50';
        return 'ai-avatar-confidence-49';
    }

    getBadgeConfidenceClass(confidence) {
        if (confidence >= 88) return 'confidence-88';
        if (confidence >= 75) return 'confidence-75';
        if (confidence >= 62) return 'confidence-62';
        if (confidence >= 50) return 'confidence-50';
        return 'confidence-49';
    }

    addAIMessage(response) {
        // Update the AI avatar with confidence-based gradient
        const aiContainer = document.getElementById('aiMessageContainer');
        if (aiContainer) {
            const avatar = aiContainer.querySelector('.message-avatar');
            if (avatar) {
                // Remove rainbow animation class
                avatar.classList.remove('ai-avatar-animated');
                
                // Add confidence class
                const confidence = response.confidence || 85; // Default to 85% if not specified
                const confidenceClass = this.getConfidenceClass(confidence);
                avatar.classList.add(confidenceClass);
                
                // Update the SVG with confidence gradient
                avatar.innerHTML = this.createConfidenceAIAvatar(confidence);
            }
        }

        const messageElement = this.createAIMessageElement(response);
        this.chatMessages.appendChild(messageElement);
        
        // Remove the AI container after adding the message
        if (aiContainer) {
            aiContainer.remove();
        }
        
        this.scrollToBottom();
    }

    createMessageElement(type, content, timestamp = null) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        
        if (type === 'user') {
            avatar.innerHTML = '<img src="user-avatar.png" alt="Ruby Von Rails" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">';
        }

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';

        if (timestamp) {
            const timestampDiv = document.createElement('div');
            timestampDiv.className = 'message-timestamp';
            timestampDiv.textContent = timestamp;
            contentDiv.appendChild(timestampDiv);
        }

        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        bubble.textContent = content;

        contentDiv.appendChild(bubble);
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(contentDiv);

        return messageDiv;
    }

    createAIMessageElement(response) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message ai-message';

        // Avatar with confidence-based gradient
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        const confidence = response.confidence || 85;
        const confidenceClass = this.getConfidenceClass(confidence);
        avatar.classList.add(confidenceClass);
        avatar.style.width = '40px';
        avatar.style.height = '40px';
        avatar.style.borderRadius = '50%';
        avatar.style.backgroundColor = '#1E1E1E';
        avatar.style.display = 'flex';
        avatar.style.alignItems = 'center';
        avatar.style.justifyContent = 'center';
        avatar.style.flexShrink = '0';
        avatar.style.padding = '0';
        avatar.innerHTML = this.createConfidenceAIAvatar(confidence);

        // Content
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';

        // AI Tag and Timestamp
        const timestampDiv = document.createElement('div');
        timestampDiv.className = 'message-timestamp';
        
        // AI Tag
        const aiTag = document.createElement('span');
        aiTag.className = 'ai-tag';
        aiTag.textContent = 'AI';
        
        // Timestamp
        const timestamp = document.createElement('span');
        timestamp.textContent = `  ${this.getCurrentTimestamp()}`;
        
        timestampDiv.appendChild(aiTag);
        timestampDiv.appendChild(timestamp);
        contentDiv.appendChild(timestampDiv);

        // Message text
        const textDiv = document.createElement('div');
        textDiv.className = 'message-text';
        textDiv.textContent = response.response;
        contentDiv.appendChild(textDiv);

        // Resource suggestions if available
        if (response.resources && response.resources.length > 0) {
            const resourcesDiv = this.createResourceSuggestions(response.resources);
            contentDiv.appendChild(resourcesDiv);
        }

        // Confidence section
        const confidenceSection = this.createConfidenceSection(response);
        contentDiv.appendChild(confidenceSection);

        // Message actions
        const actionsDiv = this.createMessageActions();
        contentDiv.appendChild(actionsDiv);

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(contentDiv);

        return messageDiv;
    }

    createResourceSuggestions(resources) {
        const container = document.createElement('div');
        container.className = 'resource-suggestions';

        resources.forEach(resource => {
            const card = document.createElement('div');
            card.className = 'resource-card';
            
            card.innerHTML = `
                <div class="resource-card-header">${resource.platform}</div>
                <div class="resource-card-title">${resource.title}</div>
            `;

            card.addEventListener('click', () => {
                console.log('Resource clicked:', resource.title);
                // Could open a modal or navigate to resource
            });

            container.appendChild(card);
        });

        // Always return the container with horizontal scrolling

        return container;
    }

    createConfidenceSection(response) {
        const section = document.createElement('div');
        section.className = 'confidence-section';

        // Confidence badge
        const badge = document.createElement('div');
        badge.className = 'confidence-badge';
        const confidenceClass = this.getBadgeConfidenceClass(response.confidence);
        badge.classList.add(confidenceClass);
        badge.textContent = `Confidence ${response.confidence}%`;

        // Verify sources button
        const verifyBtn = document.createElement('button');
        verifyBtn.className = 'verify-sources-btn';
        verifyBtn.textContent = 'Verify sources';
        verifyBtn.addEventListener('click', () => this.openVerificationPanel(response));

        section.appendChild(badge);
        section.appendChild(verifyBtn);

        return section;
    }

    createMessageActions() {
        const actions = document.createElement('div');
        actions.className = 'message-actions';

        const actionButtons = [
            { 
                icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"/></svg>', 
                action: 'like' 
            },
            { 
                icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 14V2M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z"/></svg>', 
                action: 'dislike' 
            },
            { 
                icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>', 
                action: 'copy' 
            }
        ];

        actionButtons.forEach(button => {
            const btn = document.createElement('button');
            btn.className = 'action-button';
            btn.innerHTML = button.icon;
            btn.title = button.action;
            btn.addEventListener('click', () => this.handleMessageAction(button.action));
            actions.appendChild(btn);
        });

        return actions;
    }

    openVerificationPanel(response) {
        this.populateVerificationPanel(response);
        this.verificationPanel.classList.add('open');
        this.panelOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeVerificationPanel() {
        this.verificationPanel.classList.remove('open');
        this.panelOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    populateVerificationPanel(response) {
        // Update confidence header
        const confidenceText = document.querySelector('.confidence-text');
        const confidenceDot = document.querySelector('.confidence-dot');
        
        if (confidenceText) {
            confidenceText.textContent = `Overall confidence ${response.confidence}%`;
        }
        
        if (confidenceDot) {
            // Set gradient based on confidence level
            const confidenceClass = this.getBadgeConfidenceClass(response.confidence);
            confidenceDot.className = `confidence-dot ${confidenceClass}`;
        }

        // Clear and populate sources
        this.sourcesContainer.innerHTML = '';

        response.resources.forEach(source => {
            const sourceCard = document.createElement('div');
            sourceCard.className = 'source-card';
            
            // Determine confidence level for styling
            let confidenceClass = 'confidence-49';
            if (source.confidence >= 88) confidenceClass = 'confidence-88';
            else if (source.confidence >= 75) confidenceClass = 'confidence-75';
            else if (source.confidence >= 62) confidenceClass = 'confidence-62';
            else if (source.confidence >= 50) confidenceClass = 'confidence-50';
            
            sourceCard.innerHTML = `
                <div class="source-header">
                    <div class="source-platform">${source.platform}</div>
                    <div class="source-date">Last updated: ${this.getRandomDate()}</div>
                </div>
                <div class="source-title">${source.title}</div>
                <div class="source-platform">${source.product || 'OpenShift Container Platform 4.x'}</div>
                <div class="source-snippet">${source.description}</div>
                <div class="source-confidence">
                    <div class="confidence-badge ${confidenceClass}">Confidence ${source.confidence}%</div>
                    <button class="confidence-why" onclick="toggleSourceExplanation(this)">
                        Why this confidence score?
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
                <div class="source-explanation">
                    <p>${getSourceExplanation(source.confidence, source.platform)}</p>
                </div>
            `;

            this.sourcesContainer.appendChild(sourceCard);
        });
    }

    getLoadingTime(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('how do i get started with openshift') || 
            lowerMessage.includes('get started with openshift')) {
            return 8800; // 8.8 seconds
        } else if (lowerMessage.includes('expert openshift best practices') || 
                   lowerMessage.includes('best practices')) {
            return 13200; // 13.2 seconds
        } else if (lowerMessage.includes('subscriptions') || 
                   lowerMessage.includes('subscription')) {
            return 30000; // 30 seconds
        } else if (lowerMessage.includes('experimental features') || 
                   lowerMessage.includes('experimental')) {
            return 60000; // 60 seconds
        }
        
        // Default loading time
        return 5000;
    }

    showLoadingMessages(loadingTime) {
        const aiContainer = document.getElementById('aiMessageContainer');
        if (!aiContainer) return;

        const contentDiv = aiContainer.querySelector('.message-content');
        if (!contentDiv) return;

        // Remove existing loading messages if any
        const existingLoading = contentDiv.querySelector('.loading-message-container');
        if (existingLoading) {
            existingLoading.remove();
        }

        // Create loading message container
        const loadingContainer = document.createElement('div');
        loadingContainer.className = 'loading-message-container';
        contentDiv.appendChild(loadingContainer);

        // Loading messages pool
        const loadingMessages = [
            'Gathering insights from our knowledgebase…',
            'Checking documentation and past discussions…',
            'Finding the most relevant references for your question…',
            'Curating results tailored to your search…',
            'Sharpening your answer…',
            'Almost done. Summarizing for clarity…',
            'Hang on, we\'re connecting a few dots…'
        ];

        // Fallback messages pool
        const fallbackMessages = [
            'Still processing your request. Thank you for your patience…',
            'Almost there. Finalizing results…',
            'Preparing your recommendations…',
            'Performing a deeper check to refine the output…',
            'Optimizing your answer for clarity…',
            'Verifying results before displaying them…'
        ];

        // Shuffle arrays for randomness
        const shuffledLoading = [...loadingMessages].sort(() => Math.random() - 0.5);
        const shuffledFallback = [...fallbackMessages].sort(() => Math.random() - 0.5);

        // Show 3 initial messages (4 seconds each = 12 seconds, plus 1.2 seconds for transitions)
        // Total: 13.2 seconds before fallback
        const initialMessages = shuffledLoading.slice(0, 3);
        let currentMessageIndex = 0;
        let fallbackShown = false;
        let startTime = Date.now();
        const messageDuration = 4000; // 4 seconds visible
        const transitionDuration = 400; // 400ms crossfade
        const totalMessageTime = messageDuration + transitionDuration; // 4.4 seconds per message
        const fallbackStartTime = 13200; // 13.2 seconds (3 messages × 4.4s)
        
        // Select one fallback message that will persist
        const persistentFallbackMessage = shuffledFallback[0];

        const showNextMessage = () => {
            const elapsedTime = Date.now() - startTime;
            
            // Check if we should continue
            if (elapsedTime >= loadingTime) {
                return;
            }

            // Get the current message element if it exists
            const currentMessage = loadingContainer.querySelector('.loading-message');
            
            let messageText;
            let isFallback = false;
            
            // Show initial messages first (max 3)
            if (currentMessageIndex < initialMessages.length) {
                messageText = initialMessages[currentMessageIndex];
                currentMessageIndex++;
            } else if (!fallbackShown) {
                // After 3 messages, show the persistent fallback message (only once)
                messageText = persistentFallbackMessage;
                fallbackShown = true;
                isFallback = true;
            } else {
                // Fallback already shown, don't schedule any more messages
                return;
            }

            // Create new message element
            const messageElement = document.createElement('div');
            messageElement.className = 'loading-message loading-message-enter';
            messageElement.textContent = messageText;
            
            // If there's a current message, fade it out first
            if (currentMessage) {
                currentMessage.classList.add('loading-message-exit');
                // Wait for fade out, then add new message
                setTimeout(() => {
                    loadingContainer.innerHTML = '';
                    loadingContainer.appendChild(messageElement);
                }, transitionDuration);
            } else {
                // First message, just add it
                loadingContainer.appendChild(messageElement);
            }

            // Only schedule next message if we haven't shown the fallback yet
            if (!isFallback) {
                // Schedule next message after the current message has been visible for 4 seconds
                // (plus transition time if not the first message)
                const delay = currentMessage ? totalMessageTime : messageDuration;
                const nextElapsedTime = elapsedTime + delay;
                if (nextElapsedTime < loadingTime) {
                    setTimeout(showNextMessage, delay);
                }
            }
            // If fallback is shown, it will persist until hideLoadingMessages() is called
        };

        // Start showing messages immediately
        showNextMessage();
        
        this.scrollToBottom();
    }

    showTypingIndicator() {
        // Find the AI message container and add typing dots to it
        const aiContainer = document.getElementById('aiMessageContainer');
        if (aiContainer) {
            const contentDiv = aiContainer.querySelector('.message-content');
            
            // Remove existing typing dots if any
            const existingDots = contentDiv.querySelector('.typing-dots');
            if (existingDots) {
                existingDots.remove();
            }
            
            // Add typing dots
            const typingDots = document.createElement('div');
            typingDots.className = 'typing-dots';
            typingDots.innerHTML = '<span></span><span></span><span></span>';
            contentDiv.appendChild(typingDots);
        }
        
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        // Remove typing dots from AI container with fade out
        const aiContainer = document.getElementById('aiMessageContainer');
        if (aiContainer) {
            const contentDiv = aiContainer.querySelector('.message-content');
            const typingDots = contentDiv.querySelector('.typing-dots');
            if (typingDots) {
                typingDots.classList.add('typing-dots-fade-out');
                // Remove after fade out completes
                setTimeout(() => {
                    typingDots.remove();
                }, 400);
            }
        }
    }

    hideLoadingMessages() {
        const aiContainer = document.getElementById('aiMessageContainer');
        if (aiContainer) {
            const contentDiv = aiContainer.querySelector('.message-content');
            if (contentDiv) {
                const loadingContainer = contentDiv.querySelector('.loading-message-container');
                if (loadingContainer) {
                    loadingContainer.remove();
                }
            }
        }
    }

    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 100);
    }

    handleMessageAction(action) {
        console.log('Message action:', action);
        // Implement action handling (like, dislike, copy, etc.)
    }

    getCurrentTimestamp() {
        const now = new Date();
        return now.toLocaleString('en-US', {
            month: 'numeric',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    }

    getRandomDate() {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const month = months[Math.floor(Math.random() * 12)];
        const year = 2024 + Math.floor(Math.random() * 2);
        return `${month} ${year}`;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Add some sample conversations for demo purposes
window.sampleQuestions = [
    "How do I get started with OpenShift?",
    "Help me migrate from Ubuntu to RHEL",
    "My OpenShift deployment is failing",
    "What's included in my Red Hat subscription?",
    "How do I set up an OpenShift cluster?",
    "Help me understand OpenShift resource limits"
];

// Initialize the chat when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ChatInterface();
});

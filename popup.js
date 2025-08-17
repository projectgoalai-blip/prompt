// Global state
let currentStep = 1;
let selectedStyle = '';
let originalPrompt = '';
let processedPrompt = '';
let dailyUsage = 0;

// Initialize the extension
document.addEventListener('DOMContentLoaded', async function() {
    await loadUserData();
    setupEventListeners();
    updateUI();
    checkDailyReset();
});

// Load user data from storage
async function loadUserData() {
    try {
        const result = await chrome.storage.local.get(['dailyUsage', 'lastUsageDate']);
        dailyUsage = result.dailyUsage || 0;
        
        // Check if we need to reset daily usage
        const today = new Date().toDateString();
        const lastUsageDate = result.lastUsageDate;
        
        if (lastUsageDate !== today) {
            dailyUsage = 0;
            await chrome.storage.local.set({
                dailyUsage: 0,
                lastUsageDate: today
            });
        }
    } catch (error) {
        console.error('Error loading user data:', error);
    }
}

// Setup all event listeners
function setupEventListeners() {
    // Step navigation
    document.getElementById('nextBtn').addEventListener('click', handleNext);
    document.getElementById('backBtn').addEventListener('click', () => goToStep(1));
    document.getElementById('makePromptBtn').addEventListener('click', handleMakePrompt);
    document.getElementById('newPromptBtn').addEventListener('click', () => {
        resetForm();
        goToStep(1);
    });
    
    // Copy functionality
    document.getElementById('copyBtn').addEventListener('click', handleCopy);
    
    // Style selection
    document.querySelectorAll('.style-card').forEach(option => {
        option.addEventListener('click', handleStyleSelection);
    });
    
    // Custom style input
    document.getElementById('customStyle').addEventListener('input', function() {
        if (selectedStyle === 'custom') {
            const makeBtn = document.getElementById('makePromptBtn');
            makeBtn.disabled = this.value.trim() === '';
        }
    });
    
    // Modal controls
    document.getElementById('closeModal').addEventListener('click', hideLimitModal);
    document.getElementById('okayBtn').addEventListener('click', hideLimitModal);
    
    // Theme toggle
    document.getElementById('themeBtn').addEventListener('click', toggleTheme);
    
    // Input validation
    document.getElementById('promptInput').addEventListener('input', function() {
        const nextBtn = document.getElementById('nextBtn');
        nextBtn.disabled = this.value.trim() === '';
    });
    
    // Load saved theme
    loadTheme();
}

// Handle next button click
function handleNext() {
    const input = document.getElementById('promptInput').value.trim();
    if (!input) {
        showError('Please enter a prompt first');
        return;
    }
    
    originalPrompt = input;
    goToStep(2);
}

// Handle style selection
function handleStyleSelection(event) {
    const styleCard = event.currentTarget;
    const style = styleCard.getAttribute('data-style');
    
    // Remove previous selection
    document.querySelectorAll('.style-card').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Add selection to clicked option
    styleCard.classList.add('selected');
    selectedStyle = style;
    
    // Show/hide custom input
    const customInput = document.getElementById('customStyleInput');
    const makeBtn = document.getElementById('makePromptBtn');
    
    if (style === 'custom') {
        customInput.classList.remove('hidden');
        makeBtn.disabled = document.getElementById('customStyle').value.trim() === '';
    } else {
        customInput.classList.add('hidden');
        makeBtn.disabled = false;
    }
}

// Handle make prompt button click
async function handleMakePrompt() {
    // Check usage limits
    if (dailyUsage >= 5) {
        showLimitModal();
        return;
    }
    
    if (!selectedStyle) {
        showError('Please select a style first');
        return;
    }
    
    if (selectedStyle === 'custom' && !document.getElementById('customStyle').value.trim()) {
        showError('Please enter your custom style');
        return;
    }
    
    // Process the prompt
    processedPrompt = await processPrompt(originalPrompt, selectedStyle);
    document.getElementById('outputPrompt').value = processedPrompt;
    
    // Update output stats
    updateOutputStats();
    
    // Update comparison text
    document.getElementById('originalText').textContent = originalPrompt.substring(0, 50) + (originalPrompt.length > 50 ? '...' : '');
    
    // Update usage
    dailyUsage++;
    await updateUsage();
    
    goToStep(3);
}

// Process prompt using templates
async function processPrompt(prompt, style) {
    try {
        let customStyleText = '';
        if (style === 'custom') {
            customStyleText = document.getElementById('customStyle').value.trim();
        }
        
        // Check if prompt needs expansion
        const needsExpansion = prompt.length < 20 || prompt.split(' ').length < 5;
        
        if (needsExpansion) {
            // Use auto-expander templates
            const expandedPrompt = expandPrompt(prompt);
            return applyStyleToPrompt(expandedPrompt, style, customStyleText);
        } else {
            // Apply style directly
            return applyStyleToPrompt(prompt, style, customStyleText);
        }
    } catch (error) {
        console.error('Error processing prompt:', error);
        return prompt; // Return original if processing fails
    }
}

// Handle copy to clipboard
async function handleCopy() {
    try {
        await navigator.clipboard.writeText(processedPrompt);
        
        // Visual feedback
        const copyBtn = document.getElementById('copyBtn');
        const btnText = copyBtn.querySelector('.btn-text');
        const btnIcon = copyBtn.querySelector('.btn-icon');
        const originalText = btnText.textContent;
        
        btnText.textContent = 'Copied!';
        btnIcon.textContent = '✅';
        copyBtn.classList.add('copied');
        
        setTimeout(() => {
            btnText.textContent = originalText;
            btnIcon.textContent = '✅';
            copyBtn.classList.remove('copied');
        }, 2000);
        
    } catch (error) {
        console.error('Failed to copy:', error);
        showError('Failed to copy to clipboard');
    }
}

// Update output statistics
function updateOutputStats() {
    const output = document.getElementById('outputPrompt').value;
    const wordCount = output.trim().split(/\s+/).length;
    const charCount = output.length;
    
    document.getElementById('wordCount').textContent = `${wordCount} words`;
    document.getElementById('charCount').textContent = `${charCount} characters`;
}

// Show/hide limit modal
function showLimitModal() {
    document.getElementById('limitModal').classList.remove('hidden');
}

function hideLimitModal() {
    document.getElementById('limitModal').classList.add('hidden');
}

// Navigation functions
function goToStep(step) {
    // Hide all steps
    document.querySelectorAll('.step-panel').forEach(s => s.classList.remove('active'));
    
    // Show target step
    document.getElementById(`step${step}`).classList.add('active');
    currentStep = step;
    
    updateUI();
}

// Update UI based on current state
function updateUI() {
    // Update usage display
    const usageDisplay = document.getElementById('usageDisplay');
    const usageText = usageDisplay.querySelector('.usage-text');
    usageText.textContent = `${dailyUsage}/5 prompts used today`;
    usageText.classList.remove('warning', 'danger');
    
    if (dailyUsage >= 5) {
        usageText.classList.add('danger');
    } else if (dailyUsage >= 3) {
        usageText.classList.add('warning');
    }
    
    // Enable/disable buttons based on inputs
    const nextBtn = document.getElementById('nextBtn');
    const promptInput = document.getElementById('promptInput');
    nextBtn.disabled = promptInput.value.trim() === '';
}

// Reset form to initial state
function resetForm() {
    document.getElementById('promptInput').value = '';
    document.getElementById('outputPrompt').value = '';
    document.getElementById('customStyle').value = '';
    document.getElementById('customStyleInput').classList.add('hidden');
    
    // Clear style selection
    document.querySelectorAll('.style-card').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    selectedStyle = '';
    originalPrompt = '';
    processedPrompt = '';
}

// Update usage in storage
async function updateUsage() {
    try {
        const today = new Date().toDateString();
        await chrome.storage.local.set({
            dailyUsage: dailyUsage,
            lastUsageDate: today
        });
        updateUI();
    } catch (error) {
        console.error('Error updating usage:', error);
    }
}

// Check if daily usage should be reset
async function checkDailyReset() {
    const now = new Date();
    const result = await chrome.storage.local.get(['lastResetCheck']);
    
    if (!result.lastResetCheck) {
        // First time running
        await chrome.storage.local.set({
            lastResetCheck: now.getTime()
        });
        return;
    }
    
    const lastCheck = new Date(result.lastResetCheck);
    
    // If it's a new day, reset usage
    if (now.toDateString() !== lastCheck.toDateString()) {
        dailyUsage = 0;
        await chrome.storage.local.set({
            dailyUsage: 0,
            lastUsageDate: now.toDateString(),
            lastResetCheck: now.getTime()
        });
        updateUI();
    }
}

// Theme management
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    
    // Update button icon
    const themeBtn = document.getElementById('themeBtn');
    themeBtn.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    
    // Save preference
    chrome.storage.local.set({ theme: newTheme });
}

async function loadTheme() {
    try {
        const result = await chrome.storage.local.get(['theme']);
        const theme = result.theme || 'light';
        
        document.documentElement.setAttribute('data-theme', theme);
        
        const themeBtn = document.getElementById('themeBtn');
        themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    } catch (error) {
        console.error('Error loading theme:', error);
    }
}

// Error handling
function showError(message) {
    // Create a simple toast notification
    const toast = document.createElement('div');
    toast.className = 'error-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: var(--danger-color);
        color: white;
        padding: 12px 20px;
        border-radius: var(--border-radius);
        z-index: 1001;
        font-size: 14px;
        box-shadow: var(--shadow-lg);
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Listen for messages from background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    // Handle any future messages here
    console.log('Received message:', message);
});

function showSuccess(message) {
    const toast = document.createElement('div');
    toast.className = 'success-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: var(--success-color);
        color: white;
        padding: 12px 20px;
        border-radius: var(--border-radius);
        z-index: 1001;
        font-size: 14px;
        box-shadow: var(--shadow-lg);
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

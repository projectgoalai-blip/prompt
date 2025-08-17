// Background service worker for Prompt Maker extension

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        // Initialize default settings
        chrome.storage.local.set({
            dailyUsage: 0,
            theme: 'light',
            lastUsageDate: new Date().toDateString(),
            lastResetCheck: new Date().getTime()
        });
        
        console.log('Prompt Maker extension installed');
    }
});

// Handle messages from content scripts or popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    switch (message.type) {
        case 'GET_USAGE':
            handleGetUsage(sendResponse);
            return true; // Keep message channel open for async response
            
        case 'UPDATE_USAGE':
            handleUpdateUsage(message.data, sendResponse);
            return true;
            
        case 'RESET_DAILY_USAGE':
            handleResetDailyUsage(sendResponse);
            return true;
            
        default:
            console.log('Unknown message type:', message.type);
    }
});

// Handle getting current usage
async function handleGetUsage(sendResponse) {
    try {
        const result = await chrome.storage.local.get(['dailyUsage', 'lastUsageDate']);
        const today = new Date().toDateString();
        
        // Reset usage if it's a new day
        if (result.lastUsageDate !== today) {
            await chrome.storage.local.set({
                dailyUsage: 0,
                lastUsageDate: today
            });
            
            sendResponse({
                success: true,
                data: {
                    dailyUsage: 0
                }
            });
        } else {
            sendResponse({
                success: true,
                data: {
                    dailyUsage: result.dailyUsage || 0
                }
            });
        }
    } catch (error) {
        console.error('Error getting usage:', error);
        sendResponse({ success: false, error: error.message });
    }
}

// Handle updating usage
async function handleUpdateUsage(data, sendResponse) {
    try {
        const today = new Date().toDateString();
        await chrome.storage.local.set({
            dailyUsage: data.dailyUsage,
            lastUsageDate: today
        });
        
        sendResponse({ success: true });
    } catch (error) {
        console.error('Error updating usage:', error);
        sendResponse({ success: false, error: error.message });
    }
}

// Handle resetting daily usage (for midnight reset)
async function handleResetDailyUsage(sendResponse) {
    try {
        const today = new Date().toDateString();
        await chrome.storage.local.set({
            dailyUsage: 0,
            lastUsageDate: today,
            lastResetCheck: new Date().getTime()
        });
        
        sendResponse({ success: true });
    } catch (error) {
        console.error('Error resetting daily usage:', error);
        sendResponse({ success: false, error: error.message });
    }
}

// Set up alarm for daily reset at midnight
chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === 'dailyReset') {
        handleResetDailyUsage(() => {});
        console.log('Daily usage reset completed');
    }
});

// Create alarm for daily reset (runs at midnight)
chrome.runtime.onStartup.addListener(() => {
    createDailyResetAlarm();
});

chrome.runtime.onInstalled.addListener(() => {
    createDailyResetAlarm();
});

function createDailyResetAlarm() {
    // Calculate next midnight
    const now = new Date();
    const nextMidnight = new Date(now);
    nextMidnight.setHours(24, 0, 0, 0);
    
    chrome.alarms.create('dailyReset', {
        when: nextMidnight.getTime(),
        periodInMinutes: 24 * 60 // Repeat every 24 hours
    });
}

# replit.md

## Overview

Prompt Maker is a Chrome browser extension designed to help users transform raw ideas into optimized AI prompts. The extension provides smart templates and style options to enhance user input, making it suitable for various AI platforms like ChatGPT, Claude, Gemini, and MidJourney. Users can input basic ideas and receive professionally formatted, expanded prompts through an intuitive step-by-step interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Browser Extension Framework**: Built using Chrome Extension Manifest V3 with a popup-based interface
- **Multi-step UI**: Progressive form design with step navigation (input → style selection → result)
- **Theming System**: CSS custom properties supporting light/dark themes with consistent design tokens
- **Responsive Design**: Fixed-width popup (400px) optimized for browser extension constraints

### Extension Components
- **Popup Interface**: Main user interaction point with multi-step form workflow
- **Background Service Worker**: Handles extension lifecycle, storage management, and message passing
- **Template Engine**: Smart prompt expansion and style transformation system
- **Usage Tracking**: Daily usage limits with automatic reset functionality

### Data Management
- **Local Storage**: Chrome storage API for user preferences, usage tracking, and pro status
- **Template System**: Predefined templates for different content types (blog, code, email, marketing, analysis, creative, tutorial)
- **Style Templates**: Multiple formatting options (simple, professional, technical, custom)

### Usage Management
- **Freemium Model**: 5 daily prompts for free users with automatic reset at midnight
- **Usage Tracking**: Background worker tracks daily usage and enforces limits
- **Daily Reset**: Automatic usage reset via Chrome alarms API at midnight

### Security Architecture
- **Permissions**: Minimal permissions (storage, activeTab) following principle of least privilege
- **Content Security**: Minimal web-accessible resources with proper configuration
- **Data Privacy**: Local storage only, no external data transmission for core functionality

## External Dependencies

### Browser APIs
- **Chrome Extension APIs**: 
  - chrome.storage.local: User data and preferences storage
  - chrome.runtime: Background script communication and lifecycle management
  - chrome.action: Extension popup and icon management

### Development Dependencies
- **Node.js Package Manager**: npm for dependency management
- **No Build System**: Plain JavaScript/HTML/CSS without bundling requirements

### Asset Dependencies
- **Icons**: Custom icon set (16px, 48px, 128px) for extension branding
- **Fonts**: System fonts (-apple-system, BlinkMacSystemFont, Segoe UI, Roboto)
- **No External CDNs**: Self-contained except for Stripe payment integration
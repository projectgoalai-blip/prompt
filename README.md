# Prompt Maker Chrome Extension

A Chrome extension that transforms raw ideas into optimized AI prompts using smart templates and style options.

## Features

- **Smart Prompt Enhancement**: Transform short ideas into detailed, structured prompts
- **Style Templates**: Choose from Simple, Professional, Technical, or Custom styles
- **Auto-Expansion**: Automatically expands short prompts into comprehensive versions
- **Copy to Clipboard**: One-click copying of enhanced prompts
- **Daily Usage Limits**: 5 free prompts per day with automatic reset at midnight
- **Dark/Light Theme**: Toggle between themes for comfortable use

## How to Install

### For Development/Testing

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the extension folder
5. The Prompt Maker icon should appear in your Chrome toolbar

### For Production Use

The extension will be available on the Chrome Web Store once published.

## How to Use

1. **Click the extension icon** in your Chrome toolbar
2. **Enter your raw idea** in the text box (e.g., "blog about AI")
3. **Choose a style**:
   - 👶 **Simple**: Short, plain language
   - 👔 **Professional**: Polished, business-like
   - 👩‍💻 **Technical**: Structured, detailed
   - ✏️ **Custom**: Your own style description
4. **Click "Make My Prompt"** to generate the enhanced version
5. **Copy the result** and paste it into any AI tool (ChatGPT, Claude, etc.)

## Examples

### Input
```
"blog about AI"
```

### Output (Professional Style)
```
Write a comprehensive blog post about artificial intelligence trends in 2025. Include an engaging introduction, detailed explanations with real-world examples, practical benefits for businesses, and a compelling conclusion. Keep the tone informative yet accessible for general readers.

Additional guidance: Follow business communication best practices. Include relevant industry terminology. Structure content with clear sections. Maintain authoritative and confident tone.
```

## Template Categories

The extension automatically detects and expands prompts in these categories:

- **Blog/Content**: Articles, posts, content creation
- **Code/Programming**: Functions, scripts, applications
- **Email/Communication**: Messages, letters, responses
- **Marketing/Business**: Campaigns, strategies, promotions
- **Analysis/Research**: Studies, investigations, comparisons
- **Creative Writing**: Stories, fiction, narratives
- **Educational/Tutorial**: Guides, how-tos, explanations

## Usage Limits

- **Free**: 5 prompts per day
- **Reset**: Usage resets automatically at midnight
- **Tracking**: Current usage displayed in the extension

## Privacy & Security

- **Local Only**: All data stays on your device
- **No Tracking**: No user data collected or transmitted
- **Minimal Permissions**: Only uses storage and activeTab permissions
- **Open Source**: Code is transparent and auditable

## Technical Details

- **Manifest V3**: Modern Chrome extension standards
- **No External APIs**: Template-based processing, no AI API calls
- **Offline Capable**: Works without internet connection
- **Cross-Platform**: Compatible with all Chromium browsers

## Development

### File Structure
```
prompt-maker/
├── manifest.json          # Extension configuration
├── popup.html            # Main interface
├── popup.css             # Styling
├── popup.js              # Main logic
├── background.js         # Service worker
├── templates.js          # Prompt templates and styles
└── icons/               # Extension icons
```

### Key Technologies
- Chrome Extensions API
- Local Storage API
- Chrome Alarms API (for daily reset)
- Vanilla JavaScript (no frameworks)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test the extension thoroughly
5. Submit a pull request

## Support

If you encounter issues:

1. Check the extension is properly loaded in `chrome://extensions/`
2. Ensure you have available daily usage (check the counter)
3. Try refreshing the extension by clicking the reload button
4. Check browser console for any error messages

## License

This project is open source. See LICENSE file for details.

## Changelog

### Version 1.0.0
- Initial release
- Smart prompt enhancement with 4 style options
- Auto-expansion for short prompts
- Daily usage limits with automatic reset
- Dark/light theme support
- Copy to clipboard functionality
// Template system for prompt enhancement and expansion

// Auto-expansion templates for short prompts
const expansionTemplates = {
    // Blog/Content creation
    blog: {
        keywords: ['blog', 'article', 'post', 'write', 'content'],
        template: (topic) => `Write a comprehensive blog post about ${topic}. Include an engaging introduction, detailed explanations with real-world examples, practical benefits, and a compelling conclusion. Keep the tone informative yet accessible for general readers.`
    },
    
    // Code/Programming
    code: {
        keywords: ['code', 'program', 'function', 'script', 'app', 'website', 'software'],
        template: (topic) => `Create a detailed ${topic} with the following requirements: include proper error handling, add clear comments explaining the logic, follow best practices for code organization, and provide example usage. Make it production-ready and well-documented.`
    },
    
    // Email/Communication
    email: {
        keywords: ['email', 'message', 'letter', 'communication', 'response'],
        template: (topic) => `Compose a professional ${topic} that is clear, concise, and actionable. Include a compelling subject line, proper greeting, well-structured body with specific details, and an appropriate closing. Ensure the tone matches the intended audience and purpose.`
    },
    
    // Marketing/Business
    marketing: {
        keywords: ['marketing', 'campaign', 'strategy', 'business', 'sales', 'promotion'],
        template: (topic) => `Develop a comprehensive ${topic} that includes target audience analysis, key objectives, specific tactics and channels, budget considerations, timeline, and measurable success metrics. Focus on actionable strategies that drive results.`
    },
    
    // Analysis/Research
    analysis: {
        keywords: ['analyze', 'research', 'study', 'examine', 'investigate', 'compare'],
        template: (topic) => `Conduct a thorough ${topic} that includes background context, methodology, key findings with supporting evidence, implications of the results, and actionable recommendations. Present the information in a clear, logical structure.`
    },
    
    // Creative writing
    creative: {
        keywords: ['story', 'creative', 'fiction', 'character', 'plot', 'narrative'],
        template: (topic) => `Create an engaging ${topic} with vivid descriptions, well-developed characters, compelling dialogue, and a clear narrative arc. Include sensory details, emotional depth, and a satisfying resolution that resonates with readers.`
    },
    
    // Educational/Tutorial
    tutorial: {
        keywords: ['tutorial', 'guide', 'how-to', 'explain', 'teach', 'learn'],
        template: (topic) => `Create a comprehensive ${topic} that breaks down complex concepts into easy-to-understand steps. Include prerequisites, detailed explanations, practical examples, common pitfalls to avoid, and additional resources for further learning.`
    }
};

// Style templates for prompt enhancement
const styleTemplates = {
    simple: {
        prefix: "Using simple, clear language that anyone can understand, ",
        suffix: " Avoid jargon and technical terms. Use short sentences and everyday examples.",
        modifiers: [
            "Keep explanations basic and straightforward",
            "Use conversational tone",
            "Include simple analogies when helpful",
            "Break complex ideas into small steps"
        ]
    },
    
    professional: {
        prefix: "In a professional, business-appropriate manner, ",
        suffix: " Use formal language, industry standards, and maintain a polished tone throughout.",
        modifiers: [
            "Follow business communication best practices",
            "Include relevant industry terminology",
            "Structure content with clear sections",
            "Maintain authoritative and confident tone"
        ]
    },
    
    technical: {
        prefix: "With technical precision and detailed specifications, ",
        suffix: " Include specific methodologies, technical details, and implementation considerations.",
        modifiers: [
            "Provide step-by-step technical procedures",
            "Include relevant technical specifications",
            "Reference industry standards and best practices",
            "Add troubleshooting and edge case considerations"
        ]
    }
};

// Main function to expand short prompts
function expandPrompt(prompt) {
    const lowerPrompt = prompt.toLowerCase();
    
    // Find matching template
    for (const [category, template] of Object.entries(expansionTemplates)) {
        if (template.keywords.some(keyword => lowerPrompt.includes(keyword))) {
            return template.template(prompt);
        }
    }
    
    // Default expansion for unmatched prompts
    return `Please provide a detailed and comprehensive response about "${prompt}". Include relevant background information, specific examples, practical applications, and actionable insights. Structure your response clearly and make it informative for the intended audience.`;
}

// Apply style to a prompt
function applyStyleToPrompt(prompt, style, customStyleText = '') {
    if (style === 'custom' && customStyleText) {
        return `${customStyleText}: ${prompt}`;
    }
    
    if (!styleTemplates[style]) {
        return prompt; // Return original if style not found
    }
    
    const template = styleTemplates[style];
    const styledPrompt = template.prefix + prompt + template.suffix;
    
    // Add style-specific modifiers
    const modifiers = template.modifiers.join('. ');
    return `${styledPrompt}\n\nAdditional guidance: ${modifiers}`;
}

// Smart prompt enhancement based on content analysis
function enhancePrompt(prompt, style) {
    let enhanced = prompt;
    
    // Check if prompt needs specific enhancements
    const enhancements = [];
    
    // Add context if missing
    if (!prompt.includes('context') && !prompt.includes('background')) {
        enhancements.push('Provide relevant context and background information');
    }
    
    // Add examples if not specified
    if (!prompt.includes('example') && !prompt.includes('instance')) {
        enhancements.push('Include specific examples to illustrate key points');
    }
    
    // Add structure if prompt is vague
    if (prompt.length < 50) {
        enhancements.push('Structure the response with clear sections and logical flow');
    }
    
    // Add audience consideration
    if (!prompt.includes('audience') && !prompt.includes('reader')) {
        enhancements.push('Consider the target audience and adjust complexity accordingly');
    }
    
    // Apply enhancements
    if (enhancements.length > 0) {
        enhanced += '\n\nPlease also: ' + enhancements.join(', ') + '.';
    }
    
    return enhanced;
}

// Analyze prompt complexity and suggest improvements
function analyzePrompt(prompt) {
    const analysis = {
        length: prompt.length,
        wordCount: prompt.split(' ').length,
        hasContext: prompt.toLowerCase().includes('context') || prompt.toLowerCase().includes('background'),
        hasExamples: prompt.toLowerCase().includes('example') || prompt.toLowerCase().includes('instance'),
        hasStructure: prompt.includes('step') || prompt.includes('section') || prompt.includes('part'),
        complexity: 'low'
    };
    
    // Determine complexity
    if (analysis.wordCount > 50 && analysis.hasContext && analysis.hasExamples) {
        analysis.complexity = 'high';
    } else if (analysis.wordCount > 20) {
        analysis.complexity = 'medium';
    }
    
    return analysis;
}

// Generate suggestions for prompt improvement
function generateSuggestions(prompt) {
    const analysis = analyzePrompt(prompt);
    const suggestions = [];
    
    if (!analysis.hasContext) {
        suggestions.push('Add context or background information');
    }
    
    if (!analysis.hasExamples) {
        suggestions.push('Request specific examples');
    }
    
    if (!analysis.hasStructure && analysis.wordCount > 30) {
        suggestions.push('Ask for structured output (steps, sections, etc.)');
    }
    
    if (analysis.length < 20) {
        suggestions.push('Expand with more specific requirements');
    }
    
    if (analysis.wordCount < 5) {
        suggestions.push('Add more detail about what you want');
    }
    
    return suggestions;
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        expandPrompt,
        applyStyleToPrompt,
        enhancePrompt,
        analyzePrompt,
        generateSuggestions
    };
}

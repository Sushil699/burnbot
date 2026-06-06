// ==========================================
// BurnBot 🔥 - Core Engine
// ==========================================

// --- 1. Templates Database ---
const ROAST_TEMPLATES = {
    general: {
        1: [ // Mild
            "{name} is the type of person who carefully reads the terms & conditions before clicking 'I agree'.",
            "I'd roast {name}, but nature already did a pretty thorough job.",
            "{name} has a face made for radio and a voice made for silent films.",
            "{name} is the human equivalent of a participation trophy."
        ],
        2: [ // Medium
            "If {name} was any more basic, they'd have a pH level of 14.",
            "{name} is like a software update—whenever people see them, they click 'Remind me later'.",
            "I've seen dial-up internet connections with more drive and direction than {name}.",
            "{name}'s life is like a movie, but it's one of those straight-to-DVD bargains that nobody watches."
        ],
        3: [ // Savage
            "If brains were dynamite, {name} wouldn't have enough to blow their nose.",
            "{name}'s family tree must be a cactus, because everyone on it is a total prick.",
            "It's a miracle {name} is still alive, considering they need instructions to breathe. {traits_phrase}",
            "Some people bring joy wherever they go; {name} brings joy whenever they leave."
        ]
    },
    developer: {
        1: [
            "{name} writes code that looks like they rolled their face across the keyboard and hoped for the best.",
            "{name}'s CSS looks like it was written in 1995 and styled by a color-blind toddler.",
            "{name} is the kind of developer who thinks 'Git' is a polite way of saying 'Go away'."
        ],
        2: [
            "{name} is the reason some file names have '_final_final_v2_DONE' at the end. {traits_phrase}",
            "{name} spends 8 hours writing a script to automate a task that takes 10 seconds to do manually.",
            "If {name}'s code was a building, it would be held together by duct tape and high hopes. {traits_phrase}"
        ],
        3: [
            "Even ChatGPT gets depressed when asked to debug {name}'s code.",
            "{name} pushes directly to main because their local tests are too embarrassed to fail. {traits_phrase}",
            "{name}'s keyboard is missing the 'Ctrl', 'C', and 'V' keys from overuse, and yet their codebase still won't compile."
        ]
    },
    gym: {
        1: [
            "{name} spends more time adjusting their outfit in the mirror than actually lifting weights.",
            "{name} thinks taking a pre-workout selfie counts as active recovery.",
            "The only heavy lifting {name} does is carrying the burden of their own ego."
        ],
        2: [
            "{name} has a protein shaker bottle permanently fused to their hand, yet their muscles are still in active hiding.",
            "{name} is the type of person who screams on the leg press with only the starting sled loaded.",
            "The weights {name} lifts are lighter than the excuses they make for skipping leg day. {traits_phrase}"
        ],
        3: [
            "{name} has been working out for three years and still looks like they were built using a pipeline cleaner. {traits_phrase}",
            "If sweat was currency, {name} would be bankrupt, because they only go to the gym to hog the bench and text.",
            "{name}'s biceps are like their social skills—practically non-existent and highly exaggerated."
        ]
    },
    influencer: {
        1: [
            "{name} is the type of person who has 'DM for Collaborations' in their bio with 120 followers.",
            "{name}'s aesthetic is 'trying way too hard to look natural.'",
            "{name} thinks posting a sunset picture with a deep quote is a personality trait."
        ],
        2: [
            "If {name} spent as much time on their life as they do editing their chin in Lightroom, they might actually be successful.",
            "{name} is one follower loss away from a public breakdown on their stories. {traits_phrase}",
            "{name} takes 400 selfies just to post one with the caption 'felt cute, might delete later'—please do."
        ],
        3: [
            "{name} would sell their own grandmother's wedding ring if it got them a sponsored sponsor deal for green tea.",
            "{name}'s entire personality is sponsored by filters and insecurity. {traits_phrase}",
            "The only thing shallower than {name}'s pool of talent is the depth of their actual engagement rate."
        ]
    },
    corporate: {
        1: [
            "{name} is the type of employee who schedules a meeting to discuss the agenda for the next meeting.",
            "{name}'s corporate email signature is longer and has more achievements than their actual resume.",
            "{name} thinks saying 'synergy' and 'circle back' makes them look productive."
        ],
        2: [
            "{name}'s main contribution to the team is forwarding emails with 'Thoughts?' added at the top. {traits_phrase}",
            "If {name} worked as hard as they do trying to look busy, they'd be the CEO by now.",
            "{name} is the kind of coworker who says 'I hope this email finds you well' when they actually hope it ruins your week."
        ],
        3: [
            "{name} has perfected the art of doing absolutely nothing while taking 100% of the credit. {traits_phrase}",
            "{name}'s performance reviews are just a thesaurus of different ways to say 'useless dead weight'.",
            "The only thing 'agile' about {name} is how quickly they run away from accountability."
        ]
    },
    gamer: {
        1: [
            "{name} is the teammate who buys skins instead of learning how to aim.",
            "{name} thinks gaming at 30 FPS is 'cinematic.'",
            "{name}'s gaming chair is worth more than their entire setup and skill combined."
        ],
        2: [
            "{name} blames lag for every single death, even in single-player offline games. {traits_phrase}",
            "If throwing games was an Olympic sport, {name} would be a gold medalist.",
            "The only thing lower than {name}'s gaming KD ratio is their credit score. {traits_phrase}"
        ],
        3: [
            "{name} is the reason discord servers have a 'mute' button and their parents have regrets.",
            "{name} has 5000 hours in-game and still plays like they are using a steering wheel. {traits_phrase}",
            "Calling {name} a 'noob' is an insult to beginners who are actually trying to improve."
        ]
    }
};

// --- 2. State & Constants ---
let burnHistory = [];
let currentSpeech = null;

// DOM Elements
const targetNameInput = document.getElementById('target-name');
const targetTraitsInput = document.getElementById('target-traits');
const heatRange = document.getElementById('heat-range');
const aiToggle = document.getElementById('ai-toggle');
const burnBtn = document.getElementById('burn-btn');
const resultPanel = document.getElementById('result-panel');
const heatBadge = document.getElementById('heat-badge');
const heatBadgeText = document.getElementById('heat-badge-text');
const roastText = document.getElementById('roast-text');
const ttsBtn = document.getElementById('tts-btn');
const copyBtn = document.getElementById('copy-btn');
const shareXBtn = document.getElementById('share-x');
const shareWaBtn = document.getElementById('share-wa');
const historyList = document.getElementById('history-list');
const configBtn = document.getElementById('config-btn');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const geminiKeyInput = document.getElementById('gemini-key');
const saveSettingsBtn = document.getElementById('save-settings-btn');
const toastMsg = document.getElementById('toast-msg');

// --- 3. Background Particles (Embers) ---
function initBackgroundEmbers() {
    const container = document.getElementById('ember-container');
    if (!container) return;
    const emberCount = 20;
    
    for (let i = 0; i < emberCount; i++) {
        const ember = document.createElement('div');
        ember.className = 'ember';
        
        // Randomize placement, timing, and size
        const size = Math.random() * 6 + 2; // 2px to 8px
        const left = Math.random() * 100; // 0% to 100%
        const delay = Math.random() * 8; // 0s to 8s
        const duration = Math.random() * 6 + 5; // 5s to 11s
        
        ember.style.width = `${size}px`;
        ember.style.height = `${size}px`;
        ember.style.left = `${left}%`;
        ember.style.animationDelay = `${delay}s`;
        ember.style.animationDuration = `${duration}s`;
        
        container.appendChild(ember);
    }
}

// --- 4. Web Audio API Sound Synthesizer ---
// Sizzling bacon/fire sound
function playSizzleSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const bufferSize = audioCtx.sampleRate * 0.8;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        
        // Populate buffer with random white noise
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;
        
        // Frequency sweep lowpass filter
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1200, audioCtx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 0.7);
        
        // Fade out gain
        const gainNode = audioCtx.createGain();
        gainNode.gain.setValueAtTime(0.25, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.7);
        
        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        noise.start();
    } catch (e) {
        console.warn("Audio synthesis sizzle block blocked or unsupported", e);
    }
}

// Spark explosion/impact sound
function playImpactSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.4);
        
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
    } catch (e) {
        console.warn("Audio synthesis impact block blocked or unsupported", e);
    }
}

// --- 5. Template Compile Logic ---
function compileTemplateRoast(name, category, heat, traits) {
    const categoryTemplates = ROAST_TEMPLATES[category] || ROAST_TEMPLATES.general;
    const levelTemplates = categoryTemplates[heat] || categoryTemplates[2];
    
    // Select a random template
    const randomIndex = Math.floor(Math.random() * levelTemplates.length);
    let template = levelTemplates[randomIndex];
    
    // Process traits
    let traitsPhrase = "";
    if (traits && traits.trim().length > 0) {
        // Construct natural phrase
        const cleanTraits = traits.trim().toLowerCase();
        traitsPhrase = `especially since you ${cleanTraits}. `;
    }
    
    // Inject parameters
    let roast = template
        .replace(/{name}/g, name)
        .replace(/{traits_phrase}/g, traitsPhrase);
    
    // Capitalize first letter of traits_phrase if it started a sentence (cleaned during template structure)
    roast = roast.replace(/\.\s+especially/g, ". Especially");
    
    return roast;
}

// --- 6. Gemini API Connection ---
async function generateAIRoast(name, category, heatLevel, traits, apiKey) {
    const heatNames = { 1: "Mild Banter (harmless)", 2: "Medium Spice (hot but friendly)", 3: "Savage Burn (absolute destruction)" };
    const prompt = `Write a hilarious, extremely witty, and highly customized roast about a target.
Target Name: ${name}
Category/Context: ${category}
Heat Level (Severity): ${heatNames[heatLevel]}
Specific Habits/Flaws to mock (if any): ${traits || "none provided"}

Guidelines:
- Keep the response short (1 to 3 sentences maximum).
- Be incredibly punchy, creative, and memorable.
- Respond with ONLY the roast text itself. Do not include any introductory remarks, meta comments, warnings, or quotation marks around the whole response.
- Speak directly to them or about them, in a sarcastic tone.`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }]
                }]
            })
        });
        
        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error?.message || "Failed to call Gemini API");
        }
        
        const data = await response.json();
        let resultText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        
        if (!resultText) {
            throw new Error("Empty response from AI core");
        }
        
        // Clean up quotes if AI included them
        resultText = resultText.trim().replace(/^["']|["']$/g, '');
        return resultText;
    } catch (error) {
        console.error("AI Generation Error:", error);
        throw error;
    }
}

// --- 7. Toast Alerts ---
function showToast(message) {
    toastMsg.textContent = message;
    toastMsg.classList.add('show');
    setTimeout(() => {
        toastMsg.classList.remove('show');
    }, 2500);
}

// --- 8. UI Helpers for Heat Customization ---
function updateHeatUI(value) {
    heatBadge.className = 'heat-badge';
    
    if (value == 1) {
        heatBadge.classList.add('mild');
        heatBadgeText.innerText = 'Mild Burn';
        heatBadge.querySelector('span').innerText = '🌶️';
    } else if (value == 2) {
        heatBadge.classList.add('medium');
        heatBadgeText.innerText = 'Medium Burn';
        heatBadge.querySelector('span').innerText = '🔥';
    } else {
        heatBadge.classList.add('savage');
        heatBadgeText.innerText = 'Savage Burn';
        heatBadge.querySelector('span').innerText = '💀';
    }
}

// --- 9. Speech Engine ---
function stopSpeech() {
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
    ttsBtn.classList.remove('speaking');
    currentSpeech = null;
}

function speakRoast(text) {
    if (!window.speechSynthesis) {
        showToast("Speech synthesis not supported in this browser!");
        return;
    }
    
    if (ttsBtn.classList.contains('speaking')) {
        stopSpeech();
        return;
    }
    
    stopSpeech();
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Choose a suitable robotic or custom voice if available
    const voices = window.speechSynthesis.getVoices();
    // Prefer English female or sarcastic sounding standard voices
    const preferredVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Robot') || v.name.includes('Zira')));
    
    if (preferredVoice) {
        utterance.voice = preferredVoice;
    }
    
    // Adjust pitch and rate to make it sound slightly robotic/sarcastic
    utterance.pitch = 0.95; // Slightly lower pitch
    utterance.rate = 1.05; // Slightly faster
    
    utterance.onend = () => {
        ttsBtn.classList.remove('speaking');
        currentSpeech = null;
    };
    
    utterance.onerror = () => {
        ttsBtn.classList.remove('speaking');
        currentSpeech = null;
    };
    
    currentSpeech = utterance;
    ttsBtn.classList.add('speaking');
    window.speechSynthesis.speak(utterance);
}

// --- 10. Main Burn Function ---
async function triggerBurn() {
    const name = targetNameInput.value.trim();
    if (!name) {
        showToast("Please enter a Target Name!");
        targetNameInput.focus();
        return;
    }
    
    const categoryEl = document.querySelector('input[name="category"]:checked');
    const category = categoryEl ? categoryEl.value : 'general';
    const traits = targetTraitsInput.value.trim();
    const heatLevel = parseInt(heatRange.value);
    const useAI = aiToggle.checked;
    
    // Stop any ongoing speech
    stopSpeech();
    
    // Sizzle sound trigger
    playSizzleSound();
    
    // Visual Shake + Flash Animation
    resultPanel.classList.remove('shake-burn', 'flash-burn');
    // Trigger reflow to restart animation
    void resultPanel.offsetWidth;
    resultPanel.classList.add('shake-burn', 'flash-burn');
    
    // Set loading state
    burnBtn.disabled = true;
    const origBtnContent = burnBtn.innerHTML;
    burnBtn.innerHTML = `<span>Forging Burn...</span> <span class="spinner">⏳</span>`;
    
    roastText.innerText = "Igniting coals...";
    roastText.classList.add('roast-placeholder');
    
    let generatedRoast = "";
    
    if (useAI) {
        const apiKey = localStorage.getItem('gemini_api_key');
        if (!apiKey) {
            // Revert loading state and show settings modal
            burnBtn.disabled = false;
            burnBtn.innerHTML = origBtnContent;
            roastText.innerText = "Select a target and hit 'Burn Target' to trigger a meltdown.";
            showToast("Gemini API key is missing! Please configure it in Settings.");
            openSettingsModal();
            return;
        }
        
        try {
            generatedRoast = await generateAIRoast(name, category, heatLevel, traits, apiKey);
        } catch (error) {
            console.warn("AI generation failed, falling back to dynamic templates.", error);
            showToast("AI Core offline. Using local dynamic burner.");
            generatedRoast = compileTemplateRoast(name, category, heatLevel, traits);
        }
    } else {
        // Build template roast
        // Introduce small artificial delay for visual feedback
        await new Promise(resolve => setTimeout(resolve, 600));
        generatedRoast = compileTemplateRoast(name, category, heatLevel, traits);
    }
    
    // Complete generation
    playImpactSound();
    
    // Render text with fade-in
    roastText.classList.remove('roast-placeholder');
    roastText.innerText = generatedRoast;
    
    // Enable Utility buttons
    ttsBtn.disabled = false;
    copyBtn.disabled = false;
    shareXBtn.disabled = false;
    shareWaBtn.disabled = false;
    
    // Reset burn button
    burnBtn.disabled = false;
    burnBtn.innerHTML = origBtnContent;
    
    // Save to history
    saveToHistory({
        id: Date.now(),
        name: name,
        category: category,
        heat: heatLevel,
        roast: generatedRoast,
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
}

// --- 11. History Management ---
function saveToHistory(item) {
    burnHistory.unshift(item);
    if (burnHistory.length > 15) {
        burnHistory.pop(); // Keep log max size 15
    }
    localStorage.setItem('burn_history', JSON.stringify(burnHistory));
    renderHistory();
}

function deleteHistoryItem(id) {
    burnHistory = burnHistory.filter(item => item.id !== id);
    localStorage.setItem('burn_history', JSON.stringify(burnHistory));
    renderHistory();
    showToast("Burn deleted from log.");
}

function loadHistory() {
    const raw = localStorage.getItem('burn_history');
    if (raw) {
        try {
            burnHistory = JSON.parse(raw);
        } catch (e) {
            burnHistory = [];
        }
    }
    renderHistory();
}

function renderHistory() {
    historyList.innerHTML = "";
    
    if (burnHistory.length === 0) {
        historyList.innerHTML = `<div class="history-empty">No target burned yet. Get frying! 🍟</div>`;
        return;
    }
    
    burnHistory.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'history-item';
        
        const heatClasses = { 1: 'mild', 2: 'medium', 3: 'savage' };
        const heatBadges = { 1: 'Mild', 2: 'Medium', 3: 'Savage' };
        
        itemDiv.innerHTML = `
            <span class="history-badge ${heatClasses[item.heat]}">${heatBadges[item.heat]}</span>
            <div class="history-content" title="${item.roast}">
                <strong>${item.name}</strong>: "${item.roast}"
            </div>
            <div class="history-actions">
                <button class="history-action-btn copy" title="Copy Roast">📋</button>
                <button class="history-action-btn speak" title="Speak Roast">🔊</button>
                <button class="history-action-btn delete" title="Delete Burn">❌</button>
            </div>
        `;
        
        // Add events
        itemDiv.querySelector('.copy').addEventListener('click', () => {
            navigator.clipboard.writeText(item.roast);
            showToast("Copied to Clipboard! 📋");
        });
        
        itemDiv.querySelector('.speak').addEventListener('click', () => {
            speakRoast(item.roast);
        });
        
        itemDiv.querySelector('.delete').addEventListener('click', () => {
            deleteHistoryItem(item.id);
        });
        
        historyList.appendChild(itemDiv);
    });
}

// --- 12. Modal & Settings Management ---
function openSettingsModal() {
    const savedKey = localStorage.getItem('gemini_api_key') || "";
    geminiKeyInput.value = savedKey;
    modalOverlay.classList.add('active');
}

function closeSettingsModal() {
    modalOverlay.classList.remove('active');
}

function saveSettings() {
    const key = geminiKeyInput.value.trim();
    if (key) {
        localStorage.setItem('gemini_api_key', key);
        showToast("Gemini key saved successfully! ⚙️");
    } else {
        localStorage.removeItem('gemini_api_key');
        showToast("Gemini key removed.");
    }
    closeSettingsModal();
}

// --- 13. Event Listeners ---
function initEventListeners() {
    // Burn Event
    burnBtn.addEventListener('click', triggerBurn);
    
    // Sliders
    heatRange.addEventListener('input', (e) => {
        updateHeatUI(e.target.value);
    });
    
    // AI Toggle behavior
    aiToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            const apiKey = localStorage.getItem('gemini_api_key');
            if (!apiKey) {
                showToast("Please enter a Gemini API Key to enable AI Fusion!");
                openSettingsModal();
            } else {
                showToast("AI Fusion Core: ENGAGED 🤖🔥");
            }
        } else {
            showToast("Offline local template mode active.");
        }
    });
    
    // Settings Modal
    configBtn.addEventListener('click', openSettingsModal);
    modalClose.addEventListener('click', closeSettingsModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeSettingsModal();
    });
    saveSettingsBtn.addEventListener('click', saveSettings);
    
    // TTS Trigger
    ttsBtn.addEventListener('click', () => {
        speakRoast(roastText.innerText);
    });
    
    // Clipboard Copy
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(roastText.innerText);
        showToast("Copied to Clipboard! 📋");
    });
    
    // Social Sharing
    shareXBtn.addEventListener('click', () => {
        const text = encodeURIComponent(`"${roastText.innerText}" - Generated by BurnBot 🔥`);
        window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
    });
    
    shareWaBtn.addEventListener('click', () => {
        const text = encodeURIComponent(`"${roastText.innerText}" - Generated by BurnBot 🔥`);
        window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
    });
    
    // Handle voicesloaded event to get voices list on Chrome/Firefox
    if (window.speechSynthesis) {
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = () => {
                // Pre-fetch voices
                window.speechSynthesis.getVoices();
            };
        }
    }
}

// --- 14. Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initBackgroundEmbers();
    initEventListeners();
    loadHistory();
    updateHeatUI(2); // Set default medium heat badge
});

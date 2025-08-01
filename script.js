// Global state
let currentApp = null;
let currentPage = 1;
let isLocked = true;
let calcState = {
    display: '0',
    previousValue: null,
    operation: null,
    waitingForOperand: false
};
let phoneNumber = '';
let cameraStream = null;

// Chess game state
let chessBoard = null;
let chessGame = null;
let chessDifficulty = 0; // 0: Easy, 1: Medium, 2: Hard

// App Store Data
const appStoreData = {
    minecraft: {
        title: "Minecraft PE", developer: "Mojang", price: "$6.99", rating: 5, category: "Games", icon: "minecraft_icon.png",
        description: "Explore infinite worlds and build everything from the simplest of homes to the grandest of castles. Play in creative mode with unlimited resources or mine deep into the world in survival mode, crafting weapons and armor to fend off dangerous mobs.",
        screenshots: ["assets/minecraft_screenshot_1.png", "assets/minecraft_screenshot_2.png"]
    },
    angrybirds: {
        title: "Angry Birds", developer: "Rovio Entertainment", price: "$0.99", rating: 5, category: "Games", icon: "angry_birds_icon.png",
        description: "The survival of the Angry Birds is at stake. Dish out revenge on the greedy pigs who stole their eggs. Use the unique powers of each bird to destroy the pigs' defenses. Angry Birds features challenging physics-based gameplay and hours of replay value.",
        screenshots: ["assets/angry_birds_screenshot_1.png", "assets/angry_birds_screenshot_2.png"]
    },
    geometrydash: {
        title: "Geometry Dash", developer: "RobTop Games", price: "$1.99", rating: 4, category: "Games", icon: "geometry_dash_icon.png",
        description: "Jump and fly your way through danger in this rhythm-based action platformer! Prepare for a near impossible challenge in the world of Geometry Dash. Push your skills to the limit as you jump, fly and flip your way through dangerous passages and spiky obstacles.",
        screenshots: ["assets/geometry_dash_screenshot_1.png", "assets/geometry_dash_screenshot_2.png"]
    },
    fruitninja: {
        title: "Fruit Ninja", developer: "Halfbrick Studios", price: "$0.99", rating: 5, category: "Games", icon: "fruit_ninja_icon.png",
        description: "Slice fruit, don't slice bombs – that is all you need to know to get started with the addictive Fruit Ninja action! From there, explore the nuances of Classic, Zen and the fan favorite Arcade mode to expand your skills.",
        screenshots: ["assets/fruit_ninja_screenshot_1.png", "assets/fruit_ninja_screenshot_2.png"]
    },
    instagram: {
        title: "Instagram", developer: "Burbn, Inc.", price: "FREE", rating: 4, category: "Photo & Video", icon: "instagram.png",
        description: "It's a fast, beautiful and fun way to share your photos with friends and family. Snap a picture, choose a filter to transform its look and feel, then post to Instagram. Share to Facebook, Twitter, and Tumblr too!",
        screenshots: ["assets/instagram_screenshot_1.png", "assets/instagram_screenshot_2.png"]
    },
    youtube: {
        title: "YouTube", developer: "Google, Inc.", price: "FREE", rating: 5, category: "Entertainment", icon: "youtube.png",
        description: "Watch the world's videos and keep up with your favorite YouTube channels. Sign in to access your subscriptions, playlists, and more.",
        screenshots: ["assets/youtube_screenshot_1.png", "assets/youtube_screenshot_2.png"]
    },
    calculatorpro: {
        title: "Calculator+", developer: "xNeat.com", price: "$2.99", rating: 4, category: "Utilities", icon: "calculator.png",
        description: "A powerful, easy-to-use calculator that looks and feels just like the real thing. Standard, scientific, and programmer modes, as well as a unit converter, make it the only calculator you'll need.",
        screenshots: ["assets/calculator_screenshot_1.png", "assets/calculator_screenshot_2.png"]
    },
    weatherpro: {
        title: "Weather Pro", developer: "WeatherNerds", price: "$1.99", rating: 5, category: "Weather", icon: "weather.png",
        description: "Get detailed weather forecasts, including temperature, precipitation, wind, and humidity. Track storms with our advanced radar map. The most accurate weather app for your iOS device.",
        screenshots: ["assets/weather_screenshot_1.png", "assets/weather_screenshot_2.png"]
    },
};

// Tooltip for dock labels
let dockTooltip = null;

function showDockLabel(event) {
    const dockApp = event.currentTarget;
    const labelText = dockApp.getAttribute('data-label');
    
    if (dockTooltip) {
        document.body.removeChild(dockTooltip);
    }

    dockTooltip = document.createElement('div');
    dockTooltip.className = 'dock-tooltip';
    dockTooltip.textContent = labelText;
    document.body.appendChild(dockTooltip);

    const dockAppRect = dockApp.getBoundingClientRect();
    const tooltipRect = dockTooltip.getBoundingClientRect();

    dockTooltip.style.left = `${dockAppRect.left + (dockAppRect.width / 2) - (tooltipRect.width / 2)}px`;
    dockTooltip.style.top = `${dockAppRect.top - tooltipRect.height - 5}px`;
}

function hideDockLabel() {
    if (dockTooltip) {
        document.body.removeChild(dockTooltip);
        dockTooltip = null;
    }
}

// Flappy Bird game state
let flappyGame = {
    running: false,
    gameOver: false,
    score: 0,
    bird: { x: 40, y: 120, width: 34, height: 24, velocity: 0, gravity: 0.12, flap: -3.2 },
    pipes: [],
    pipeWidth: 40,
    pipeGap: 85,
    pipeFrequency: 100,
    frameCount: 0,
    birdImage: new Image(),
    animationFrameId: null
};
flappyGame.birdImage.src = 'bird.png';

// Photo viewer functionality
const photoSources = ['bliss.jpg'];
let currentPhotoIndex = 0;
let controlsVisible = true;

// Notes app functionality
let notesData = [
    {
        title: "Welcome to Notes",
        body: "This is your first note. You can edit this text or create new notes by tapping the + button.\n\nNotes automatically saves your changes as you type.",
        date: "Today 12:00 PM"
    },
    {
        title: "Shopping List",
        body: "Milk\nBread\nEggs\nButter\nCoffee beans\nApples\nYogurt",
        date: "Yesterday 3:45 PM"
    },
    {
        title: "Meeting Notes",
        body: "Project deadline moved to next Friday\nUpdate design mockups\nSchedule client review\nPrepare presentation slides",
        date: "Nov 15 9:30 AM"
    }
];

let currentNoteIndex = -1;

// Mail App Data
const mailThreads = {
    siri: {
        subject: "Help",
        from: "Siri <siri@apple.com>",
        to: "Me <faultyarrow@me.com>",
        body: "<p>What can I help you with?</p>"
    },
    appleseed: {
        subject: "Trip next week",
        from: "John Appleseed <j.appleseed@icloud.com>",
        to: "Me <faultyarrow@me.com>",
        body: "<p>Hey, are we still on for the trip next week? Let me know!</p><p>Best,<br>John</p>"
    },
    jobs: {
        subject: "Re: iPhone Project",
        from: "Steve Jobs <s.jobs@apple.com>",
        to: "Me <faultyarrow@me.com>",
        body: `<p>Here's to the crazy ones. The misfits. The rebels. The troublemakers. The round pegs in the square holes.</p>
               <p>The ones who see things differently. They're not fond of rules. And they have no respect for the status quo.</p>
               <p>You can quote them, disagree with them, glorify or vilify them. About the only thing you can't do is ignore them. Because they change things.</p>
               <p>They push the human race forward.</p>
               <p>And while some may see them as the crazy ones, we see genius.</p>`
    }
};

// Messages app functionality
let siriConversationHistory = [];
const threads = {
    siri: {
        name: "Siri",
        messages: [
            { type: 'received', text: "Hello! I'm Siri, your personal assistant. How can I help you today?" },
        ]
    },
    appleseed: {
        name: "John Appleseed",
        messages: [
            { type: 'received', text: "Hey, how's the iOS simulator coming along?" },
            { type: 'sent', text: "Great! Just added the iOS 6 Messages UI" }
        ]
    },
    jobs: {
        name: "Steve Jobs",
        messages: [
            { type: 'received', text: "Make the messages app look insanely great" },
            { type: 'sent', text: "We're making the bubbles perfectly round" }
        ]
    }
};

function openThread(threadId) {
    const thread = threads[threadId];
    if (!thread) return;

    document.querySelector('.messages-list-view').style.display = 'none';
    const threadView = document.querySelector('.message-thread-view');
    threadView.style.display = 'flex';

    document.getElementById('thread-contact-name').textContent = thread.name;
    const messageInput = document.getElementById('message-input-field');
    const sendButton = document.getElementById('message-send-btn');

    if (threadId === 'siri') {
        messageInput.readOnly = false;
        sendButton.disabled = false;
        siriConversationHistory = [];
        thread.messages.forEach(msg => {
            siriConversationHistory.push({
                role: msg.type === 'sent' ? 'user' : 'assistant',
                content: msg.text
            });
        });
    } else {
        messageInput.readOnly = true;
        sendButton.disabled = true;
    }

    const bubblesContainer = document.querySelector('.message-bubbles-container');
    bubblesContainer.innerHTML = '';
    thread.messages.forEach(msg => {
        addMessageBubble(msg.text, msg.type);
    });
    bubblesContainer.scrollTop = bubblesContainer.scrollHeight;
}

function closeThread() {
    document.querySelector('.messages-list-view').style.display = 'block';
    document.querySelector('.message-thread-view').style.display = 'none';
    const messageInput = document.getElementById('message-input-field');
    const sendButton = document.getElementById('message-send-btn');
    messageInput.readOnly = true;
    sendButton.disabled = true;
    messageInput.value = '';
}

function addMessageBubble(text, type, isTyping = false) {
    const bubblesContainer = document.querySelector('.message-bubbles-container');
    const bubble = document.createElement('div');
    bubble.className = `message-bubble ${type}`;
    
    if (isTyping) {
        bubble.classList.add('typing');
        bubble.innerHTML = `<div class="typing-indicator"><span></span><span></span><span></span></div>`;
    } else {
        bubble.textContent = text;
    }

    bubblesContainer.appendChild(bubble);
    bubblesContainer.scrollTop = bubblesContainer.scrollHeight;
    return bubble;
}

async function handleSiriMessage() {
    const messageInput = document.getElementById('message-input-field');
    const sendButton = document.getElementById('message-send-btn');
    const userInput = messageInput.value.trim();

    if (userInput && !sendButton.disabled) {
        // Add user message to UI and history
        addMessageBubble(userInput, 'sent');
        siriConversationHistory.push({ role: 'user', content: userInput });
        messageInput.value = '';
        sendButton.disabled = true;

        // Show typing indicator
        const typingBubble = addMessageBubble('', 'received', true);

        try {
            // Keep only the last 10 messages for context
            const conversation = siriConversationHistory.slice(-10);

            const completion = await websim.chat.completions.create({
                messages: [
                    { role: "system", content: "You are Siri, a friendly and helpful AI assistant in an iOS 6 simulator. Keep your responses concise and helpful, in the style of an early 2010s AI. Don't use emojis." },
                    ...conversation
                ],
            });

            const siriResponse = completion.content;
            
            // Add Siri's response to history
            siriConversationHistory.push({ role: 'assistant', content: siriResponse });

            // Remove typing indicator and add Siri's actual message
            typingBubble.remove();
            addMessageBubble(siriResponse, 'received');

        } catch (error) {
            console.error("Siri AI error:", error);
            typingBubble.remove();
            addMessageBubble("Sorry, I'm having trouble connecting right now.", 'received');
        } finally {
            sendButton.disabled = false;
        }
    }
}

function openMailThread(threadId) {
    const threadData = mailThreads[threadId];
    if (!threadData) return;

    document.getElementById('mail-detail-title').textContent = threadData.subject;
    document.getElementById('mail-detail-subject').textContent = threadData.subject;
    document.getElementById('mail-detail-from').innerHTML = `<b>From:</b> ${threadData.from}`;
    document.getElementById('mail-detail-to').innerHTML = `<b>To:</b> ${threadData.to}`;
    document.getElementById('mail-detail-body').innerHTML = threadData.body;

    document.querySelector('.mail-list-view').style.display = 'none';
    document.querySelector('.mail-detail-view').style.display = 'flex';
}

function closeMailThread() {
    document.querySelector('.mail-list-view').style.display = 'block';
    document.querySelector('.mail-detail-view').style.display = 'none';
}

function openNowPlaying(title, artist, artUrl) {
    document.querySelector('.ipod-main-view').style.display = 'none';
    const nowPlayingView = document.querySelector('.ipod-now-playing-view');
    nowPlayingView.style.display = 'flex';

    if (title && artist && artUrl) {
        document.getElementById('now-playing-title').textContent = title;
        document.getElementById('now-playing-artist').textContent = artist;
        const artElement = document.getElementById('now-playing-art');
        const reflectionElement = document.getElementById('now-playing-art-reflection');
        artElement.style.backgroundImage = `url('${artUrl}')`;
        reflectionElement.style.backgroundImage = `url('${artUrl}')`;
    }
}

function closeNowPlaying() {
    document.querySelector('.ipod-main-view').style.display = 'block';
    document.querySelector('.ipod-now-playing-view').style.display = 'none';
}

// Time display functionality
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
    });
    document.getElementById('statusTime').textContent = timeString;

    if (isLocked) {
        const lockTime = document.getElementById('lockScreenTime');
        const lockDate = document.getElementById('lockScreenDate');
        if (lockTime) {
            lockTime.textContent = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: false });
        }
        if (lockDate) {
            lockDate.textContent = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
        }
    }
}

// Page navigation
function switchPage(pageNumber) {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    const indicators = document.querySelectorAll('.indicator');
    
    if (pageNumber === 1) {
        page1.classList.remove('hidden');
        page2.classList.remove('active');
        currentPage = 1;
    } else if (pageNumber === 2) {
        page1.classList.add('hidden');
        page2.classList.add('active');
        currentPage = 2;
    }
    
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index + 1 === pageNumber);
    });
}

// App management
function openApp(appName) {
    if (isLocked) return;
    const appScreen = document.getElementById(appName + '-screen');
    if (appScreen) {
        currentApp = appName;
        appScreen.classList.add('open');
        
        if (appName === 'phone') {
            switchPhoneView('favorites');
            phoneNumber = '';
            const phoneDisplay = document.getElementById('phoneDisplay');
            if(phoneDisplay) phoneDisplay.textContent = '';
        } else if (appName === 'clock') {
            updateClock();
            setInterval(updateClock, 1000);
        } else if (appName === 'camera') {
            initCamera();
        } else if (appName === 'safari') {
            if (!safariState.iframe) {
                 initSafari();
            }
            loadURL('https://web.archive.org/web/20070629074743/http://www.google.com/');
        } else if (appName === 'appstore') {
            document.querySelector('.appstore-featured').style.display = 'block';
            const detailView = document.querySelector('.appstore-detail-view');
            if (detailView) detailView.style.display = 'none';
            const header = document.querySelector('#appstore-screen .app-header');
            if(header) {
                header.innerHTML = '<span>Featured</span>';
                header.style.justifyContent = 'center';
            }
        } else if (appName === 'flappybird') {
            // Initial state for flappy bird app
            document.getElementById('flappybird-menu').style.display = 'flex';
            document.getElementById('flappybird-game-over').style.display = 'none';
            document.getElementById('flappybird-score').style.display = 'none';
            document.getElementById('flappybird-canvas').style.display = 'none';
            stopFlappyBird();
        } else if (appName === 'chess') {
            if (!chessBoard) {
                initChessGame();
            }
            showChessMenu();
        }
    }
}

function closeApp() {
    if (currentApp) {
        // Stop camera stream if camera app is closing
        if (currentApp === 'camera' && cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
            cameraStream = null;
            document.getElementById('cameraVideo').srcObject = null;
        }
         // Stop flappy bird game if closing
        if (currentApp === 'flappybird') {
            stopFlappyBird();
        }
        if (currentApp === 'safari') {
            resetSafari();
        }
        
        const appScreen = document.getElementById(currentApp + '-screen');
        if (appScreen) {
            appScreen.classList.remove('open');
        }
        currentApp = null;

        // Reset chess header when closing app
        const chessHeader = document.getElementById('chess-header');
        if (chessHeader) {
            chessHeader.innerHTML = '<span>Chess</span>';
        }
    }
}

// Lockscreen Functionality
function lockScreen() {
    if (isLocked) return; // Don't do anything if already locked
    
    isLocked = true;
    const lockScreenEl = document.getElementById('lock-screen');
    lockScreenEl.classList.remove('hidden');
    
    // Hide home screen and dock
    document.querySelector('.screen').classList.add('locked');

    // Reset slider position
    const sliderThumb = document.getElementById('slider-thumb');
    sliderThumb.style.transition = 'none';
    sliderThumb.style.left = '2px';
    setTimeout(() => {
       sliderThumb.style.transition = 'left 0.2s ease-out';
    }, 0);
    
    updateTime(); // Update clock/date on lockscreen
}

function unlockScreen() {
    isLocked = false;
    const lockScreenEl = document.getElementById('lock-screen');
    lockScreenEl.classList.add('hidden');
    
    // Show home screen and dock
    document.querySelector('.screen').classList.remove('locked');
}

// Flappy Bird Game Logic
function startFlappyBird() {
    // Reset game state
    flappyGame.running = true;
    flappyGame.gameOver = false;
    flappyGame.score = 0;
    flappyGame.bird.y = 120;
    flappyGame.bird.velocity = 0;
    flappyGame.pipes = [];
    flappyGame.frameCount = 0;

    // Update UI
    document.getElementById('flappybird-menu').style.display = 'none';
    document.getElementById('flappybird-game-over').style.display = 'none';
    document.getElementById('flappybird-score').style.display = 'block';
    document.getElementById('flappybird-score').textContent = flappyGame.score;
    const canvas = document.getElementById('flappybird-canvas');
    canvas.style.display = 'block';
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    // Start game loop
    if (flappyGame.animationFrameId) {
        cancelAnimationFrame(flappyGame.animationFrameId);
        flappyGame.animationFrameId = null;
    }
    gameLoop();
}

function stopFlappyBird() {
    flappyGame.running = false;
    if (flappyGame.animationFrameId) {
        cancelAnimationFrame(flappyGame.animationFrameId);
        flappyGame.animationFrameId = null;
    }
}

function gameLoop() {
    if (!flappyGame.running) return;

    const canvas = document.getElementById('flappybird-canvas');
    const ctx = canvas.getContext('2d');

    // Update bird
    flappyGame.bird.velocity += flappyGame.bird.gravity;
    flappyGame.bird.y += flappyGame.bird.velocity;
    
    // Check for ground collision
    if (flappyGame.bird.y + flappyGame.bird.height > canvas.height) {
        endGame();
        return;
    }

    // Check for top boundary - prevent from going off-screen
    if (flappyGame.bird.y < 0) {
        endGame();
        return;
    }
    
    // Clear canvas (background is handled by CSS)
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw bird
    ctx.drawImage(flappyGame.birdImage, flappyGame.bird.x, flappyGame.bird.y, flappyGame.bird.width, flappyGame.bird.height);

    // Handle pipes
    flappyGame.frameCount++;
    if (flappyGame.frameCount % flappyGame.pipeFrequency === 0) {
        const pipeY = Math.random() * (canvas.height - flappyGame.pipeGap - 60) + 30; // Min/max pipe height
        flappyGame.pipes.push({
            x: canvas.width,
            y: pipeY,
            scored: false
        });
    }

    flappyGame.pipes.forEach((pipe, index) => {
        pipe.x -= 2; // Move pipe

        const pipeWidth = flappyGame.pipeWidth;
        const pipeLipWidth = pipeWidth + 8;
        const pipeLipHeight = 20;
        const pipeX = pipe.x;
        const pipeLipX = pipeX - (pipeLipWidth - pipeWidth) / 2;

        // Create a gradient for the pipe body
        const gradient = ctx.createLinearGradient(pipeX, 0, pipeX + pipeWidth, 0);
        gradient.addColorStop(0, '#a7e857'); // Lighter green edge
        gradient.addColorStop(0.3, '#73BF2D'); // Main color
        gradient.addColorStop(0.7, '#578A21'); // Shadow
        gradient.addColorStop(1, '#73BF2D');   // Highlight edge

        const lipGradient = ctx.createLinearGradient(pipeLipX, 0, pipeLipX + pipeLipWidth, 0);
        lipGradient.addColorStop(0, '#a7e857');
        lipGradient.addColorStop(0.3, '#73BF2D');
        lipGradient.addColorStop(0.7, '#578A21');
        lipGradient.addColorStop(1, '#73BF2D');
        
        ctx.strokeStyle = '#3C5C15'; // Dark outline for all parts
        ctx.lineWidth = 2;

        // --- Draw top pipe ---
        const topPipeBodyHeight = pipe.y - pipeLipHeight;
        // Top pipe lip
        ctx.fillStyle = lipGradient;
        ctx.fillRect(pipeLipX, topPipeBodyHeight, pipeLipWidth, pipeLipHeight);
        ctx.strokeRect(pipeLipX, topPipeBodyHeight, pipeLipWidth, pipeLipHeight);

        // Top pipe body
        ctx.fillStyle = gradient;
        ctx.fillRect(pipeX, 0, pipeWidth, topPipeBodyHeight);
        ctx.strokeRect(pipeX, 0, pipeWidth, topPipeBodyHeight);

        // --- Draw bottom pipe ---
        const bottomPipeLipY = pipe.y + flappyGame.pipeGap;
        const bottomPipeBodyY = bottomPipeLipY + pipeLipHeight;

        // Bottom pipe lip
        ctx.fillStyle = lipGradient;
        ctx.fillRect(pipeLipX, bottomPipeLipY, pipeLipWidth, pipeLipHeight);
        ctx.strokeRect(pipeLipX, bottomPipeLipY, pipeLipWidth, pipeLipHeight);

        // Bottom pipe body
        ctx.fillStyle = gradient;
        ctx.fillRect(pipeX, bottomPipeBodyY, pipeWidth, canvas.height - bottomPipeBodyY);
        ctx.strokeRect(pipeX, bottomPipeBodyY, pipeWidth, canvas.height - bottomPipeBodyY);

        // Collision detection with more forgiving hitboxes
        const hitboxPadding = 4; // Shrinks bird's hitbox for collision
        const birdHitbox = {
            x: flappyGame.bird.x + hitboxPadding,
            y: flappyGame.bird.y + hitboxPadding,
            width: flappyGame.bird.width - 2 * hitboxPadding,
            height: flappyGame.bird.height - 2 * hitboxPadding
        };

        const pipeHitboxes = {
            top: { x: pipe.x, y: 0, width: flappyGame.pipeWidth, height: pipe.y },
            bottom: { x: pipe.x, y: pipe.y + flappyGame.pipeGap, width: flappyGame.pipeWidth, height: canvas.height - (pipe.y + flappyGame.pipeGap) }
        };

        const collidesWithTop = (
            birdHitbox.x < pipeHitboxes.top.x + pipeHitboxes.top.width &&
            birdHitbox.x + birdHitbox.width > pipeHitboxes.top.x &&
            birdHitbox.y < pipeHitboxes.top.y + pipeHitboxes.top.height &&
            birdHitbox.y + birdHitbox.height > pipeHitboxes.top.y
        );

        const collidesWithBottom = (
            birdHitbox.x < pipeHitboxes.bottom.x + pipeHitboxes.bottom.width &&
            birdHitbox.x + birdHitbox.width > pipeHitboxes.bottom.x &&
            birdHitbox.y < pipeHitboxes.bottom.y + pipeHitboxes.bottom.height &&
            birdHitbox.y + birdHitbox.height > pipeHitboxes.bottom.y
        );

        if (collidesWithTop || collidesWithBottom) {
            endGame();
            return;
        }

        // Score
        if (!pipe.scored && pipe.x + flappyGame.pipeWidth < flappyGame.bird.x) {
            flappyGame.score++;
            document.getElementById('flappybird-score').textContent = flappyGame.score;
            pipe.scored = true;
        }

        // Remove old pipes
        if (pipe.x + flappyGame.pipeWidth < 0) {
            flappyGame.pipes.splice(index, 1);
        }
    });

    flappyGame.animationFrameId = requestAnimationFrame(gameLoop);
}

function birdFlap() {
    if (flappyGame.running && !flappyGame.gameOver) {
        flappyGame.bird.velocity = flappyGame.bird.flap;
    }
}

function endGame() {
    flappyGame.running = false;
    flappyGame.gameOver = true;
    stopFlappyBird();

    document.getElementById('flappybird-game-over').style.display = 'flex';
    document.getElementById('flappybird-final-score').textContent = `Score: ${flappyGame.score}`;
}

// Chess Game Logic
function showChessMenu() {
    document.getElementById('chess-menu').style.display = 'flex';
    document.getElementById('chess-game-view').style.display = 'none';
    const chessHeader = document.getElementById('chess-header');
    chessHeader.innerHTML = '<span>Chess</span>';
}

function initChessGame() {
    chessGame = new Chess();
    const config = {
        draggable: true,
        position: 'start',
        onDragStart: onChessDragStart,
        onDrop: onChessDrop,
        onSnapEnd: onChessSnapEnd,
        pieceTheme: 'https://chessboardjs.com/img/chesspieces/wikipedia/{piece}.png'
    };
    chessBoard = Chessboard('chess-board', config);
    document.getElementById('chess-new-game-btn').addEventListener('click', startNewChessGame);
    
    document.querySelectorAll('.chess-difficulty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            chessDifficulty = parseInt(e.target.dataset.difficulty, 10);
            document.getElementById('chess-menu').style.display = 'none';
            document.getElementById('chess-game-view').style.display = 'flex';
            const chessHeader = document.getElementById('chess-header');
            chessHeader.innerHTML = '<button id="chess-back-btn" class="chess-back-btn">‹ Menu</button>';
            document.getElementById('chess-back-btn').addEventListener('click', showChessMenu);
            startNewChessGame();
        });
    });
    
    updateChessStatus();
}

function startNewChessGame() {
    if (chessGame) chessGame.reset();
    if (chessBoard) chessBoard.start();
    updateChessStatus();
}

function onChessDragStart(source, piece, position, orientation) {
    if (!chessGame || chessGame.game_over()) return false;
    if (chessGame.turn() !== 'w') return false; // Player is white
    if (piece.search(/^b/) !== -1) return false; // Can't move black pieces
}

function onChessDrop(source, target) {
    const move = chessGame.move({
        from: source,
        to: target,
        promotion: 'q' // NOTE: always promote to a queen for simplicity
    });

    if (move === null) return 'snapback';

    updateChessStatus();
    window.setTimeout(makeAIMove, 250);
}

function onChessSnapEnd() {
    if (chessBoard) chessBoard.position(chessGame.fen());
}

function updateChessStatus() {
    if (!chessGame) return;
    let status = '';
    const moveColor = chessGame.turn() === 'w' ? 'White' : 'Black';

    if (chessGame.in_checkmate()) {
        status = `Checkmate! ${moveColor === 'White' ? 'Black' : 'White'} wins.`;
    } else if (chessGame.in_draw()) {
        status = 'Game drawn.';
    } else {
        status = `${moveColor} to move`;
        if (chessGame.in_check()) {
            status += ` (in check)`;
        }
    }
    document.getElementById('chess-status').textContent = status;
}

function makeAIMove() {
    if (!chessGame || chessGame.game_over()) return;
    const possibleMoves = chessGame.moves();
    if (possibleMoves.length === 0) return;

    const randomIndex = Math.floor(Math.random() * possibleMoves.length);
    chessGame.move(possibleMoves[randomIndex]);
    chessBoard.position(chessGame.fen());
    updateChessStatus();
}

// Calculator functionality
function updateCalcDisplay(displayElement) {
    const container = displayElement.parentElement;
    let scale = 1;
    displayElement.style.transform = `scale(1)`;
    if (displayElement.scrollWidth > container.clientWidth) {
        scale = container.clientWidth / displayElement.scrollWidth;
    }
    displayElement.style.transform = `scale(${scale})`;
}

function calcInput(input) {
    const displayElement = document.getElementById('calcDisplay');
    const clearButton = document.getElementById('calcClearBtn');

    if (input === '±') {
        if (calcState.display === '0') return;
        calcState.display = String(parseFloat(calcState.display) * -1);
    } else if (input === '%') {
        if (calcState.display === '0') return;
        calcState.display = String(parseFloat(calcState.display) / 100);
    } else if (['+', '-', '×', '÷'].includes(input)) {
        if (calcState.waitingForOperand && calcState.operation) {
            calcState.operation = input;
            return;
        }
        
        if (calcState.previousValue !== null) {
            calculate();
        }

        calcState.previousValue = parseFloat(calcState.display);
        calcState.waitingForOperand = true;
        calcState.operation = input;
        return;
    } else if (input === '.') {
        if (calcState.waitingForOperand) {
            calcState.display = '0.';
            calcState.waitingForOperand = false;
        } else if (!calcState.display.includes('.')) {
            calcState.display += '.';
        }
    } else { // Is a number
        if (calcState.waitingForOperand) {
            calcState.display = input;
            calcState.waitingForOperand = false;
        } else {
            if (calcState.display.replace(/[-.]/g, '').length >= 9) return;
            calcState.display = calcState.display === '0' ? input : calcState.display + input;
        }
    }

    if (clearButton) {
        if (calcState.display !== '0' && !calcState.waitingForOperand) {
            clearButton.textContent = 'C';
        } else {
            clearButton.textContent = 'AC';
        }
    }
    
    displayElement.textContent = calcState.display;
    updateCalcDisplay(displayElement);
}

function clearCalc() {
    const clearButton = document.getElementById('calcClearBtn');
    const displayElement = document.getElementById('calcDisplay');

    if (clearButton.textContent === 'C') {
        calcState.display = '0';
        clearButton.textContent = 'AC';
    } else { // AC
        calcState.display = '0';
        calcState.previousValue = null;
        calcState.operation = null;
        calcState.waitingForOperand = false;
    }
    
    displayElement.textContent = '0';
    updateCalcDisplay(displayElement);
}

function calculate() {
    if (calcState.previousValue === null || calcState.operation === null) {
        return;
    }
    
    const inputValue = parseFloat(calcState.display);
    const currentValue = calcState.previousValue;
    let result = 0;
    
    switch (calcState.operation) {
        case '+':
            result = currentValue + inputValue;
            break;
        case '-':
            result = currentValue - inputValue;
            break;
        case '×':
            result = currentValue * inputValue;
            break;
        case '÷':
            result = inputValue !== 0 ? currentValue / inputValue : 0;
            break;
    }
    
    let resultString = String(result);
    if (resultString.length > 10) {
        resultString = result.toExponential(5);
    }

    calcState.display = resultString;
    calcState.previousValue = result; // Allow for continuous calculation
    calcState.operation = null;
    calcState.waitingForOperand = true;
    
    const displayElement = document.getElementById('calcDisplay');
    displayElement.textContent = calcState.display;
    updateCalcDisplay(displayElement);
}

// Phone functionality
function switchPhoneView(viewName) {
    const headerTitle = document.getElementById('phoneHeaderTitle');
    const addButton = document.getElementById('phoneAddButton');

    // Hide all views
    document.querySelectorAll('#phone-screen .phone-view').forEach(view => {
        view.classList.remove('active');
    });

    // Deactivate all tabs
    document.querySelectorAll('#phone-screen .phone-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Activate the selected view and tab
    const activeView = document.getElementById(`phone-view-${viewName}`);
    const activeTab = document.querySelector(`.phone-tab[data-view="${viewName}"]`);
    if (activeView) activeView.classList.add('active');
    if (activeTab) activeTab.classList.add('active');

    // Update header
    if (headerTitle) {
        switch (viewName) {
            case 'favorites':
                headerTitle.textContent = 'Favorites';
                if (addButton) addButton.style.display = 'block';
                break;
            case 'recents':
                headerTitle.textContent = 'All Recents';
                if (addButton) addButton.style.display = 'none';
                break;
            case 'contacts':
                headerTitle.textContent = 'Contacts';
                if (addButton) addButton.style.display = 'block';
                break;
            case 'keypad':
                headerTitle.textContent = 'Keypad';
                if (addButton) addButton.style.display = 'none';
                break;
            case 'voicemail':
                headerTitle.textContent = 'Voicemail';
                if (addButton) addButton.style.display = 'none';
                break;
        }
    }
}

function phoneInput(input) {
    if (phoneNumber.length < 15) {
        phoneNumber += input;
        document.getElementById('phoneDisplay').textContent = phoneNumber;
    }
}

function makeCall() {
    if (phoneNumber) {
        // Flash effect for call button
        const callButton = document.querySelector('.call-button');
        callButton.style.background = 'linear-gradient(180deg, #2DBE4F 0%, #4CD964 100%)';
        setTimeout(() => {
            callButton.style.background = 'linear-gradient(180deg, #4CD964 0%, #2DBE4F 100%)';
        }, 100);
        
        // Could add call simulation here
        console.log('Calling:', phoneNumber);
    }
}

// Clock functionality
function updateClock() {
    const now = new Date();
    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    
    const hourAngle = (hours * 30) + (minutes * 0.5);
    const minuteAngle = minutes * 6;
    
    const hourHand = document.getElementById('hourHand');
    const minuteHand = document.getElementById('minuteHand');
    
    if (hourHand && minuteHand) {
        hourHand.style.transform = `rotate(${hourAngle}deg)`;
        minuteHand.style.transform = `rotate(${minuteAngle}deg)`;
    }
}

// Camera functionality
async function initCamera() {
    try {
        const video = document.getElementById('cameraVideo');
        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
        }
        cameraStream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'environment' },
            audio: false 
        });
        video.srcObject = cameraStream;
        updateCameraRollPreview();
    } catch (error) {
        console.error('Error accessing camera:', error);
        // Show error message in camera view
        const viewfinder = document.querySelector('.camera-viewfinder');
        viewfinder.innerHTML = '<div style="color: white; text-align: center; padding: 20px; font-size: 12px;">Camera access denied or not available</div>';
    }
}

function takePhoto() {
    if (!cameraStream) return;

    const video = document.getElementById('cameraVideo');
    const canvas = document.getElementById('photoCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Flash effect
    const flashOverlay = document.getElementById('camera-flash-overlay');
    flashOverlay.style.transition = 'none';
    flashOverlay.style.opacity = '1';
    setTimeout(() => {
        flashOverlay.style.transition = 'opacity 0.5s ease-out';
        flashOverlay.style.opacity = '0';
    }, 50);

    const photoDataUrl = canvas.toDataURL('image/jpeg');
    
    // Add photo to photos app
    photoSources.push(photoDataUrl);
    updatePhotosGrid();
    updateCameraRollPreview();
}

function updateCameraRollPreview() {
    const previewImg = document.getElementById('cameraRollPreview');
    if (previewImg && photoSources.length > 0) {
        previewImg.src = photoSources[photoSources.length - 1];
    }
}

// Photo viewer functionality
function updatePhotosGrid() {
    const grid = document.querySelector('.photos-grid');
    if (!grid) return;
    grid.innerHTML = '';
    photoSources.forEach((src, index) => {
        const thumb = document.createElement('div');
        thumb.className = 'photo-thumbnail';
        thumb.onclick = () => openPhotoViewer(index);
        const img = document.createElement('img');
        img.src = src;
        img.alt = `Photo ${index + 1}`;
        thumb.appendChild(img);
        grid.appendChild(thumb);
    });
}

function openPhotoViewer(photoIndex) {
    currentPhotoIndex = photoIndex;
    const viewer = document.getElementById('photoViewer');
    const currentPhoto = document.getElementById('currentPhoto');
    
    currentPhoto.src = photoSources[photoIndex];
    viewer.classList.add('active');
    updateFilmstripIndicators();
    
    // Add elastic bounce effect
    const photoDisplay = document.querySelector('.photo-display');
    photoDisplay.style.transform = 'scale(0.9)';
    setTimeout(() => {
        photoDisplay.style.transform = 'scale(1)';
        photoDisplay.style.transition = 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    }, 50);
}

function closePhotoViewer() {
    const viewer = document.getElementById('photoViewer');
    const photoDisplay = document.querySelector('.photo-display');
    
    // Elastic bounce out effect
    photoDisplay.style.transform = 'scale(0.9)';
    photoDisplay.style.transition = 'transform 0.2s ease';
    
    setTimeout(() => {
        viewer.classList.remove('active');
        photoDisplay.style.transform = 'scale(1)';
        photoDisplay.style.transition = '';
        controlsVisible = true;
        showPhotoControls();
    }, 200);
}

function showPhoto(photoIndex) {
    if (photoIndex >= 0 && photoIndex < photoSources.length) {
        currentPhotoIndex = photoIndex;
        const currentPhoto = document.getElementById('currentPhoto');
        currentPhoto.src = photoSources[photoIndex];
        updateFilmstripIndicators();
        
        // Add selection glow effect
        const photoDisplay = document.querySelector('.photo-display');
        photoDisplay.style.boxShadow = 'inset 0 0 0 3px #4E9EF1';
        setTimeout(() => {
            photoDisplay.style.boxShadow = '';
        }, 200);
    }
}

function updateFilmstripIndicators() {
    const dots = document.querySelectorAll('.filmstrip-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentPhotoIndex);
    });
}

function togglePhotoControls() {
    controlsVisible = !controlsVisible;
    const controls = document.querySelectorAll('.photo-controls');
    
    controls.forEach(control => {
        if (controlsVisible) {
            control.classList.remove('hidden');
        } else {
            control.classList.add('hidden');
        }
    });
}

function showPhotoControls() {
    const controls = document.querySelectorAll('.photo-controls');
    controls.forEach(control => {
        control.classList.remove('hidden');
    });
}

function createNewNote() {
    currentNoteIndex = -1;
    document.getElementById('noteTitleInput').value = '';
    document.getElementById('noteBodyInput').value = '';
    document.getElementById('noteEditor').classList.add('active');
}

function openNote(noteIndex) {
    currentNoteIndex = noteIndex;
    const note = notesData[noteIndex];
    document.getElementById('noteTitleInput').value = note.title;
    document.getElementById('noteBodyInput').value = note.body;
    document.getElementById('noteEditor').classList.add('active');
}

function closeNoteEditor() {
    document.getElementById('noteEditor').classList.remove('active');
}

function saveNote() {
    const title = document.getElementById('noteTitleInput').value || 'Untitled';
    const body = document.getElementById('noteBodyInput').value;
    const date = new Date().toLocaleString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
    });
    
    if (currentNoteIndex === -1) {
        // New note
        notesData.unshift({
            title: title,
            body: body,
            date: date
        });
    } else {
        // Update existing note
        notesData[currentNoteIndex] = {
            title: title,
            body: body,
            date: date
        };
    }
    
    updateNotesList();
    closeNoteEditor();
}

function updateNotesList() {
    const notesList = document.getElementById('notesList');
    notesList.innerHTML = '';
    
    notesData.forEach((note, index) => {
        const noteItem = document.createElement('div');
        noteItem.className = 'note-item';
        noteItem.onclick = () => openNote(index);
        
        const preview = note.body.length > 50 ? 
            note.body.substring(0, 50) + '...' : 
            note.body;
        
        noteItem.innerHTML = `
            <div class="note-title">${note.title}</div>
            <div class="note-preview">${preview}</div>
            <div class="note-date">${note.date}</div>
        `;
        
        notesList.appendChild(noteItem);
    });
}

function formatText(format) {
    const textarea = document.getElementById('noteBodyInput');
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);
    
    let formattedText = selectedText;
    
    switch(format) {
        case 'bold':
            formattedText = `**${selectedText}**`;
            break;
        case 'italic':
            formattedText = `*${selectedText}*`;
            break;
        case 'bullet':
            formattedText = `• ${selectedText}`;
            break;
    }
    
    textarea.value = textarea.value.substring(0, start) + formattedText + textarea.value.substring(end);
    textarea.focus();
    textarea.setSelectionRange(start + formattedText.length, start + formattedText.length);
}

// Settings functionality
function toggleSetting(settingName) {
    const toggle = document.getElementById(settingName + '-toggle');
    if (toggle) {
        toggle.classList.toggle('active');
    }
}

// Safari Functionality
let safariState = {
    iframe: null,
    backBtn: null,
    forwardBtn: null,
    reloadBtn: null,
    stopBtn: null,
    urlInput: null,
    startPage: null,
    history: [],
    currentIndex: -1,
    isLoading: false
};

function initSafari() {
    safariState.iframe = document.getElementById('safari-iframe');
    safariState.backBtn = document.getElementById('safari-back-btn');
    safariState.forwardBtn = document.getElementById('safari-forward-btn');
    safariState.reloadBtn = document.getElementById('safari-reload-btn');
    safariState.stopBtn = document.getElementById('safari-stop-btn');
    safariState.urlInput = document.getElementById('safari-url-input');
    safariState.startPage = document.getElementById('safari-startpage');
    const searchInput = document.getElementById('safari-search-input');
    const searchBtn = document.getElementById('safari-search-btn');

    safariState.urlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            loadURL(safariState.urlInput.value);
            safariState.urlInput.blur();
        }
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            loadURL(searchInput.value);
            searchInput.blur();
        }
    });

    searchBtn.addEventListener('click', () => {
        loadURL(searchInput.value);
    });
    
    safariState.backBtn.addEventListener('click', goBack);
    safariState.forwardBtn.addEventListener('click', goForward);
    safariState.reloadBtn.addEventListener('click', reloadPage);
    safariState.stopBtn.addEventListener('click', stopLoading);
    
    safariState.iframe.addEventListener('load', () => {
        safariState.isLoading = false;
        updateSafariControls();
    });
}

function resetSafari() {
    if (!safariState.iframe) return;
    safariState.iframe.src = 'about:blank';
    safariState.iframe.style.display = 'none';
    safariState.startPage.style.display = 'block';
    safariState.history = [];
    safariState.currentIndex = -1;
    safariState.urlInput.value = '';
    updateSafariControls();
}

function loadURL(query) {
    if (!query) return;
    let url;
    const isUrl = query.includes('.') && !query.includes(' ');
    
    if (isUrl) {
        url = query.startsWith('http') ? query : `https://${query}`;
    } else {
        url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    }

    safariState.isLoading = true;
    safariState.iframe.style.display = 'block';
    safariState.startPage.style.display = 'none';
    safariState.iframe.src = url;
    
    if (safariState.currentIndex < safariState.history.length - 1) {
        safariState.history = safariState.history.slice(0, safariState.currentIndex + 1);
    }
    safariState.history.push(url);
    safariState.currentIndex++;
    
    updateSafariControls();
}

function goBack() {
    if (safariState.currentIndex > 0) {
        safariState.currentIndex--;
        safariState.isLoading = true;
        safariState.iframe.src = safariState.history[safariState.currentIndex];
        updateSafariControls();
    }
}

function goForward() {
    if (safariState.currentIndex < safariState.history.length - 1) {
        safariState.currentIndex++;
        safariState.isLoading = true;
        safariState.iframe.src = safariState.history[safariState.currentIndex];
        updateSafariControls();
    }
}

function reloadPage() {
    if (!safariState.isLoading && safariState.iframe.style.display !== 'none') {
        safariState.iframe.src = safariState.iframe.src;
        safariState.isLoading = true;
        updateSafariControls();
    }
}

function stopLoading() {
    // Using about:blank is a simple way to stop loading.
    safariState.iframe.setAttribute('src', 'about:blank');
    safariState.isLoading = false;
    updateSafariControls();
}

function updateSafariControls() {
    if (!safariState.iframe) return;

    if (safariState.currentIndex >= 0 && safariState.history[safariState.currentIndex]) {
        safariState.urlInput.value = safariState.history[safariState.currentIndex];
    } else {
        safariState.urlInput.value = '';
    }

    safariState.backBtn.disabled = safariState.currentIndex <= 0;
    safariState.forwardBtn.disabled = safariState.currentIndex >= safariState.history.length - 1;
    
    if (safariState.isLoading) {
        safariState.reloadBtn.style.display = 'none';
        safariState.stopBtn.style.display = 'flex';
    } else {
        safariState.reloadBtn.style.display = 'flex';
        safariState.stopBtn.style.display = 'none';
    }
    
    if (safariState.startPage.style.display !== 'none') {
        safariState.reloadBtn.style.display = 'none';
        safariState.stopBtn.style.display = 'none';
    }
}

// Initialize everything when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    // Start time updates
    setInterval(updateTime, 1000);
    updateTime();

    // Initial lock state setup
    if (isLocked) {
        document.querySelector('.screen').classList.add('locked');
    }
    
    // Set up app icon click handlers
    document.querySelectorAll('.app-icon[data-app]').forEach(icon => {
        icon.addEventListener('click', function() {
            const appName = this.getAttribute('data-app');
            openApp(appName);
        });
    });

    // Set up dock app hover handlers for tooltips
    document.querySelectorAll('.dock-app').forEach(dockApp => {
        dockApp.addEventListener('mouseenter', showDockLabel);
        dockApp.addEventListener('mouseleave', hideDockLabel);
    });
    
    // Set up phone tab handlers
    document.querySelectorAll('#phone-screen .phone-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const viewName = this.getAttribute('data-view');
            switchPhoneView(viewName);
        });
    });

    // Setup Stocks App interactivity
    document.querySelectorAll('.stock-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('.stock-item.active').forEach(active => active.classList.remove('active'));
            this.classList.add('active');
            
            const symbol = this.dataset.symbol;
            const company = this.dataset.company;
            document.getElementById('stock-company-label').textContent = `${company} (${symbol})`;
        });
    });

    document.querySelectorAll('.stocks-segmented-control .segment').forEach(segment => {
        segment.addEventListener('click', function() {
            document.querySelectorAll('.stocks-segmented-control .segment.active').forEach(active => active.classList.remove('active'));
            this.classList.add('active');
            document.getElementById('chart-time-label').textContent = this.dataset.period.toUpperCase();
        });
    });

    // Set up Flappy Bird controls
    document.getElementById('flappybird-play-btn').addEventListener('click', startFlappyBird);
    document.getElementById('flappybird-restart-btn').addEventListener('click', startFlappyBird);
    document.getElementById('flappybird-screen').addEventListener('click', birdFlap);

    // Set up page indicator click handlers
    document.querySelectorAll('.indicator').forEach(indicator => {
        indicator.addEventListener('click', function() {
            const pageNumber = parseInt(this.getAttribute('data-page'));
            switchPage(pageNumber);
        });
    });
    
    // Set up unlock slider
    const sliderThumb = document.getElementById('slider-thumb');
    const unlockSlider = document.getElementById('unlock-slider');
    let sliding = false;
    let startX = 0;
    let initialLeft = 0;

    const startSlide = (e) => {
        if (isLocked) {
            sliding = true;
            startX = (e.touches ? e.touches[0].clientX : e.clientX);
            initialLeft = sliderThumb.offsetLeft;
            sliderThumb.style.transition = 'none';
        }
    };
    
    const moveSlide = (e) => {
        if (sliding) {
            const currentX = (e.touches ? e.touches[0].clientX : e.clientX);
            const diffX = currentX - startX;
            let newLeft = Math.min(unlockSlider.offsetWidth - sliderThumb.offsetWidth - 2, Math.max(2, initialLeft + diffX));
            sliderThumb.style.left = `${newLeft}px`;
        }
    };

    const endSlide = (e) => {
        if (sliding) {
            sliding = false;
            sliderThumb.style.transition = 'left 0.2s ease-out';
            const unlockThreshold = unlockSlider.offsetWidth * 0.7;

            if (sliderThumb.offsetLeft > unlockThreshold) {
                sliderThumb.style.left = `${unlockSlider.offsetWidth - sliderThumb.offsetWidth - 2}px`;
                unlockScreen();
            } else {
                sliderThumb.style.left = '2px';
            }
        }
    };

    sliderThumb.addEventListener('mousedown', startSlide);
    document.addEventListener('mousemove', moveSlide);
    document.addEventListener('mouseup', endSlide);

    sliderThumb.addEventListener('touchstart', startSlide, { passive: true });
    document.addEventListener('touchmove', moveSlide, { passive: true });
    document.addEventListener('touchend', endSlide);

    // Setup App Store
    document.querySelectorAll('.app-card').forEach(card => {
        card.addEventListener('click', function() {
            const appId = this.dataset.appId;
            openAppDetailPage(appId);
        });
    });

    // Setup message sending
    const sendButton = document.getElementById('message-send-btn');
    const messageInput = document.getElementById('message-input-field');
    sendButton.addEventListener('click', handleSiriMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !sendButton.disabled) {
            handleSiriMessage();
        }
    });

    messageInput.addEventListener('input', () => {
        if (currentApp === 'messages') {
            const threadContactName = document.getElementById('thread-contact-name').textContent;
            if (threadContactName === 'Siri') {
                sendButton.disabled = messageInput.value.trim() === '';
            }
        }
    });
    
    // Set up swipe navigation
    let startSwipeX = 0;
    let currentSwipeX = 0;
    let isSwipping = false;
    
    const homeScreen = document.querySelector('.home-screen');
    
    // Touch events for mobile
    homeScreen.addEventListener('touchstart', function(e) {
        if (isLocked) return;
        startSwipeX = e.touches[0].clientX;
        isSwipping = true;
    });
    
    homeScreen.addEventListener('touchmove', function(e) {
        if (!isSwipping) return;
        currentSwipeX = e.touches[0].clientX;
        e.preventDefault();
    });
    
    homeScreen.addEventListener('touchend', function() {
        if (!isSwipping) return;
        
        const diffX = startSwipeX - currentSwipeX;
        
        if (Math.abs(diffX) > 50) {
            if (diffX > 0 && currentPage === 1) {
                switchPage(2);
            } else if (diffX < 0 && currentPage === 2) {
                switchPage(1);
            }
        }
        
        isSwipping = false;
    });
    
    // Mouse events for desktop
    homeScreen.addEventListener('mousedown', function(e) {
        if (isLocked) return;
        startSwipeX = e.clientX;
        isSwipping = true;
        e.preventDefault();
    });
    
    document.addEventListener('mousemove', function(e) {
        if (!isSwipping && !sliding) return; // Prevent interference with slider
        if (isSwipping) {
             currentSwipeX = e.clientX;
             e.preventDefault();
        }
    });
    
    document.addEventListener('mouseup', function(e) {
        if (!isSwipping) return;
        
        const diffX = startSwipeX - currentSwipeX;
        
        if (Math.abs(diffX) > 50) {
            if (diffX > 0 && currentPage === 1) {
                switchPage(2);
            } else if (diffX < 0 && currentPage === 2) {
                switchPage(1);
            }
        }
        
        isSwipping = false;
    });
});

function openAppDetailPage(appId) {
    const appData = appStoreData[appId];
    if (!appData) return;

    // Populate detail view
    document.getElementById('app-detail-icon').src = appData.icon;
    document.getElementById('app-detail-title').textContent = appData.title;
    document.getElementById('app-detail-developer').textContent = appData.developer;
    document.getElementById('app-detail-category').textContent = appData.category;
    document.getElementById('app-detail-description').textContent = appData.description;
    
    const priceTag = document.getElementById('app-detail-price');
    priceTag.textContent = appData.price;
    priceTag.className = 'price-tag ' + (appData.price === "FREE" ? 'free' : 'paid');

    const screenshotsContainer = document.getElementById('app-detail-screenshots');
    screenshotsContainer.innerHTML = '';
    appData.screenshots.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        screenshotsContainer.appendChild(img);
    });

    // Update header
    const header = document.querySelector('#appstore-screen .app-header');
    header.innerHTML = `<button class="appstore-back-btn">‹ Featured</button>`;
    header.style.justifyContent = 'flex-start';
    header.querySelector('.appstore-back-btn').addEventListener('click', closeAppDetailPage);

    // Switch views
    document.querySelector('.appstore-featured').style.display = 'none';
    document.querySelector('.appstore-detail-view').style.display = 'block';
    document.querySelector('.appstore-tab-bar').style.display = 'none';
}

function closeAppDetailPage() {
    // Switch views
    document.querySelector('.appstore-featured').style.display = 'block';
    document.querySelector('.appstore-detail-view').style.display = 'none';
    document.querySelector('.appstore-tab-bar').style.display = 'flex';

    // Restore header
    const header = document.querySelector('#appstore-screen .app-header');
    header.innerHTML = '<span>Featured</span>';
    header.style.justifyContent = 'center';
}
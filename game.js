// ==================== 游戏核心配置 ====================
const CONFIG = {
    // 关卡配置 - 全部用字母A-J表示关卡，避免数字混淆
    levels: {
        A: { 
            name: "简单入门", 
            pairs: 4, 
            cols: 4, 
            rows: 3, 
            timeLimit: 60,
            icon: "fa-flag"
        },
        B: { 
            name: "基础挑战", 
            pairs: 6, 
            cols: 4, 
            rows: 4, 
            timeLimit: 60,
            icon: "fa-rocket"
        },
        C: { 
            name: "十字考验", 
            pairs: 9, 
            cols: 5, 
            rows: 5, 
            timeLimit: 60,
            icon: "fa-plus",
            shape: [[0,0,1,0,0], [0,0,1,0,0], [1,1,1,1,1], [0,0,1,0,0], [0,0,1,0,0]] 
        },
        D: { 
            name: "工字布局", 
            pairs: 9, 
            cols: 5, 
            rows: 5, 
            timeLimit: 60,
            icon: "fa-grip",
            shape: [[1,1,1,1,1], [0,0,1,0,0], [0,0,1,0,0], [0,0,1,0,0], [1,1,1,1,1]] 
        },
        E: { 
            name: "钻石阵型", 
            pairs: 13, 
            cols: 5, 
            rows: 5, 
            timeLimit: 60,
            icon: "fa-diamond",
            shape: [[0,0,1,0,0], [0,1,1,1,0], [1,1,1,1,1], [0,1,1,1,0], [0,0,1,0,0]] 
        },
        F: { 
            name: "H形战场", 
            pairs: 11, 
            cols: 5, 
            rows: 5, 
            timeLimit: 60,
            icon: "fa-h",
            shape: [[1,0,0,0,1], [1,0,0,0,1], [1,1,1,1,1], [1,0,0,0,1], [1,0,0,0,1]] 
        },
        G: { 
            name: "加号迷阵", 
            pairs: 9, 
            cols: 5, 
            rows: 5, 
            timeLimit: 60,
            icon: "fa-plus-circle",
            shape: [[0,1,0,1,0], [1,1,1,1,1], [0,1,0,1,0], [1,1,1,1,1], [0,1,0,1,0]]
        },
        H: { 
            name: "边框挑战", 
            pairs: 20, 
            cols: 6, 
            rows: 6, 
            timeLimit: 60,
            icon: "fa-square",
            shape: [[1,1,1,1,1,1], [1,0,0,0,0,1], [1,0,0,0,0,1], [1,0,0,0,0,1], [1,0,0,0,0,1], [1,1,1,1,1,1]] 
        },
        I: { 
            name: "X形对决", 
            pairs: 9, 
            cols: 5, 
            rows: 5, 
            timeLimit: 60,
            icon: "fa-xmark",
            shape: [[1,0,0,0,1], [0,1,0,1,0], [0,0,1,0,0], [0,1,0,1,0], [1,0,0,0,1]] 
        },
        J: { 
            name: "最终考验", 
            pairs: 18, 
            cols: 6, 
            rows: 6, 
            timeLimit: 60,
            icon: "fa-crown"
        }
    },
    
    // 关卡顺序（字母顺序）
    levelOrder: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'],
    
    // 当前关卡字母
    currentLevelKey: 'A',
    
    // 已通关的关卡
    completedLevels: [],
    
    // 已解锁的关卡 - 所有关卡一开始就解锁
    unlockedLevels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
};

// 游戏状态
let gameState = {
    flippedCards: [],
    matchedPairs: 0,
    totalMoves: 0,
    timeLeft: 60,
    timerInterval: null,
    gameActive: false,
    canFlip: true,
    gameCompleted: false,
    pairMap: new Map(),
    totalPairsInLevel: 0
};

// DOM元素引用变量
let elements = {};

// 初始化DOM元素引用
function initElements() {
    elements = {
        gameBoard: document.getElementById('game-board'),
        moveCounter: document.getElementById('move-counter'),
        timeCounter: document.getElementById('time-counter'),
        matchCounter: document.getElementById('match-counter'),
        restartBtn: document.getElementById('restart-btn'),
        currentLevel: document.getElementById('current-level'),
        levelName: document.getElementById('level-name'),
        levelSelectBtn: document.getElementById('level-select-btn'),
        levelSelectPanel: document.getElementById('level-select-panel'),
        levelGrid: document.getElementById('level-grid'),
        closeLevelSelect: document.getElementById('close-level-select'),
        progressFill: document.getElementById('progress-fill'),
        progressPercent: document.getElementById('progress-percent'),
        gameMessage: document.getElementById('game-message'),
        
        winPopup: document.getElementById('level-pass-popup'),
        passedLevel: document.getElementById('passed-level'),
        winTime: document.getElementById('remaining-time'),
        winMoves: document.getElementById('passed-moves'),
        levelRating: document.getElementById('level-rating'),
        nextLevelBtn: document.getElementById('next-level-btn'),
        retryLevelBtn: document.getElementById('retry-level-btn'),
        levelFailPopup: document.getElementById('level-fail-popup'),
        failedLevel: document.getElementById('failed-level'),
        failedProgress: document.getElementById('failed-progress'),
        failedMoves: document.getElementById('failed-moves'),
        retryFailBtn: document.getElementById('retry-fail-btn'),
        chooseLevelBtn: document.getElementById('choose-level-btn'),
        gameCompletePopup: document.getElementById('game-complete-popup'),
        totalMoves: document.getElementById('total-moves'),
        averageRating: document.getElementById('average-rating'),
        playAgainBtn: document.getElementById('play-again-btn'),
        viewCollectionBtn: document.getElementById('view-collection-btn')
    };
}

// 辅助函数：获取当前关卡
function getCurrentLevel() {
    return CONFIG.levels[CONFIG.currentLevelKey];
}

// 辅助函数：获取关卡序号（1-10）- 修复版
function getLevelNumber(key) {
    const index = CONFIG.levelOrder.indexOf(key);
    return index >= 0 ? index + 1 : 1; // 默认返回1
}

// 辅助函数：获取下一关的key - 修复版
function getNextLevelKey() {
    const currentIndex = CONFIG.levelOrder.indexOf(CONFIG.currentLevelKey);
    if (currentIndex < CONFIG.levelOrder.length - 1) {
        return CONFIG.levelOrder[currentIndex + 1];
    }
    return null; // 已经是最后一关
}

// ==================== 游戏初始化 ====================
function initGame() {
    // 初始化DOM元素引用
    initElements();
    
    // 检查必要的DOM元素
    if (!elements.gameBoard) {
        console.error('游戏板元素未找到！');
        return;
    }
    
    const currentLevel = getCurrentLevel();
    const levelNumber = getLevelNumber(CONFIG.currentLevelKey);
    
    console.log(`🎮 开始第${levelNumber}关 (${CONFIG.currentLevelKey}): ${currentLevel.name}`);
    
    resetGameState();
    updateLevelDisplay();
    
    const cards = createCardPool();
    renderGameBoard(cards);
    
    // 重新绑定事件监听器
    setupEventListeners();
    
    // 调整游戏板大小并确保界面完整可见
    adjustGameBoardSize();
    
    showMessage(`第${levelNumber}关: ${currentLevel.name} - 点击卡片开始`, 'info');
    updateProgressBar();
    
    // 播放开始音效
    if (window.AudioManager) {
        window.AudioManager.playSfx('start');
    }
}

function resetGameState() {
    const level = getCurrentLevel();
    
    // 清除计时器
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
    
    // 重置游戏状态
    gameState = {
        flippedCards: [],
        matchedPairs: 0,
        totalMoves: 0,
        timeLeft: level.timeLimit,
        timerInterval: null,
        gameActive: false,
        canFlip: true,
        gameCompleted: false,
        pairMap: new Map(),
        totalPairsInLevel: 0
    };
    
    updateUI();
}

// ==================== 自适应布局 ====================
function adjustGameBoardSize() {
    if (!elements.gameBoard) return;
    
    const container = elements.gameBoard.parentElement;
    const cards = elements.gameBoard.querySelectorAll('.card');
    const level = getCurrentLevel();
    
    if (cards.length === 0 || !container) return;
    
    // 获取容器实际可用尺寸（考虑计时器和其他UI元素）
    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;
    
    // 为顶部状态栏和底部进度条预留空间
    const reservedHeight = 200;
    const availableHeight = Math.max(300, containerHeight - reservedHeight);
    
    const cols = level.cols;
    const rows = level.rows;
    const gap = 10;
    
    // 根据卡片数量动态调整尺寸，确保后面关卡的卡片不会太小
    const totalCards = cols * rows;
    let sizeMultiplier = 1;
    
    // 如果卡片数量多，适当增加卡片大小（反向调整）
    if (totalCards > 12) {
        // 卡片越多，尺寸应该适当增加，而不是减少
        sizeMultiplier = Math.min(1.2, 0.8 + (totalCards / 50)); // 范围在0.8-1.2之间
    }
    
    // 计算最大可能的卡片尺寸
    const maxCardWidth = (containerWidth - (cols - 1) * gap) / cols;
    const maxCardHeight = (availableHeight - (rows - 1) * gap) / rows;
    
    // 保持3:4比例
    let cardWidth, cardHeight;
    const aspectRatio = 3/4;
    
    if (maxCardWidth / aspectRatio <= maxCardHeight) {
        // 限制卡片最小和最大尺寸，确保所有关卡卡片大小一致
        cardWidth = Math.min(maxCardWidth * sizeMultiplier, 120); // 最大120px
        cardWidth = Math.max(cardWidth, 80); // 最小80px，确保不会太小
        cardHeight = cardWidth / aspectRatio;
    } else {
        cardHeight = Math.min(maxCardHeight * sizeMultiplier, 160); // 最大160px
        cardHeight = Math.max(cardHeight, 107); // 最小107px，确保不会太小
        cardWidth = cardHeight * aspectRatio;
    }
    
    // 确保最小尺寸
    cardWidth = Math.max(cardWidth, 80); // 最小80px
    cardHeight = Math.max(cardHeight, 107); // 最小107px
    
    // 应用尺寸
    cards.forEach(card => {
        card.style.width = `${cardWidth}px`;
        card.style.height = `${cardHeight}px`;
        card.style.fontSize = `${Math.min(cardWidth * 0.1, 14)}px`;
    });
    
    // 设置游戏板尺寸
    const boardWidth = (cardWidth * cols) + (gap * (cols - 1));
    const boardHeight = (cardHeight * rows) + (gap * (rows - 1));
    
    elements.gameBoard.style.width = `${boardWidth}px`;
    elements.gameBoard.style.height = `${boardHeight}px`;
    elements.gameBoard.style.gap = `${gap}px`;
    
    // 确保游戏板在容器中垂直居中
    elements.gameBoard.style.margin = '0 auto';
    container.style.display = 'flex';
    container.style.alignItems = 'center';
    container.style.justifyContent = 'center';
    container.style.overflow = 'auto'; // 添加滚动以防万一
    
    console.log(`📐 卡片尺寸: ${cardWidth}px x ${cardHeight}px, 网格: ${cols}x${rows}, 总卡片: ${totalCards}, 倍率: ${sizeMultiplier.toFixed(2)}`);
}

// ==================== 游戏逻辑 ====================
function handleCardClick(cardElement) {
    if (!canFlipCard(cardElement)) return;
    
    if (!gameState.gameActive) {
        gameState.gameActive = true;
        startTimer();
        showMessage('游戏开始！60秒倒计时', 'info');
    }
    
    cardElement.classList.add('flipped');
    gameState.flippedCards.push(cardElement);
    
    // 播放翻牌音效
    if (window.AudioManager) {
        window.AudioManager.playSfx('flip');
    }
    
    if (gameState.flippedCards.length === 2) {
        gameState.totalMoves++;
        updateMoveCounter();
        
        const [card1, card2] = gameState.flippedCards;
        
        if (card1.dataset.pairId === card2.dataset.pairId) {
            handleMatchSuccess(card1, card2);
        } else {
            handleMatchFailure(card1, card2);
        }
    }
}

function canFlipCard(cardElement) {
    return gameState.canFlip && 
           !cardElement.classList.contains('flipped') &&
           !cardElement.classList.contains('matched') &&
           gameState.flippedCards.length < 2 &&
           !gameState.gameCompleted;
}

function handleMatchSuccess(card1, card2) {
    gameState.canFlip = false;
    
    const pairId = card1.dataset.pairId;
    
    if (gameState.pairMap.has(pairId)) {
        const pair = gameState.pairMap.get(pairId);
        pair.matched = true;
        gameState.pairMap.set(pairId, pair);
    }
    
    gameState.matchedPairs += 1;
    
    // 立即播放匹配成功音效！这是修复的关键
    if (window.AudioManager) {
        window.AudioManager.playSfx('match');
    }
    
    setTimeout(() => {
        card1.classList.add('matched');
        card2.classList.add('matched');
        
        gameState.flippedCards = [];
        gameState.canFlip = true;
        
        updateMatchCounter();
        updateProgressBar();
        
        checkLevelCompletion();
    }, 600);
}

function checkLevelCompletion() {
    const totalPairs = gameState.totalPairsInLevel;
    
    if (gameState.matchedPairs >= totalPairs) {
        console.log(`✅ 第${getLevelNumber(CONFIG.currentLevelKey)}关完成！`);
        levelComplete();
    }
}

function handleMatchFailure(card1, card2) {
    gameState.canFlip = false;
    
    // 播放匹配失败音效
    if (window.AudioManager) {
        window.AudioManager.playSfx('mismatch');
    }
    
    setTimeout(() => {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        
        gameState.flippedCards = [];
        gameState.canFlip = true;
    }, 1000);
}

function startTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    
    gameState.timerInterval = setInterval(() => {
        if (gameState.timeLeft > 0 && !gameState.gameCompleted) {
            gameState.timeLeft--;
            if (elements.timeCounter) {
                elements.timeCounter.textContent = `${gameState.timeLeft}s`;
            }
            
            if (gameState.timeLeft <= 10) {
                if (elements.timeCounter) {
                    elements.timeCounter.style.color = '#f44336';
                    elements.timeCounter.classList.add('time-warning');
                }
                if (gameState.timeLeft <= 5) {
                    showMessage(`最后${gameState.timeLeft}秒！`, 'error');
                    // 播放时间警告音效
                    if (window.AudioManager) {
                        window.AudioManager.playSfx('warning');
                    }
                }
            }
        } else if (gameState.timeLeft <= 0) {
            clearInterval(gameState.timerInterval);
            // 播放时间到音效
            if (window.AudioManager) {
                window.AudioManager.playSfx('timeout');
            }
            levelFailed();
        }
    }, 1000);
}

// ==================== 游戏结束处理 ====================
function levelComplete() {
    if (gameState.gameCompleted) return;
    
    clearInterval(gameState.timerInterval);
    gameState.gameCompleted = true;
    
    const currentLevelKey = CONFIG.currentLevelKey;
    const currentLevel = getCurrentLevel();
    const levelNumber = getLevelNumber(currentLevelKey);
    const remainingTime = gameState.timeLeft;
    const moves = gameState.totalMoves;
    
    console.log(`🎉 通关第${levelNumber}关 (${currentLevelKey}): ${currentLevel.name}`);
    
    // 记录通关
    if (!CONFIG.completedLevels.includes(currentLevelKey)) {
        CONFIG.completedLevels.push(currentLevelKey);
        console.log('已通关关卡:', CONFIG.completedLevels);
    }
    
    // 计算评分
    const rating = calculateRating(remainingTime, moves, currentLevel.pairs);
    
    // 播放通关音效
    if (window.AudioManager) {
        window.AudioManager.playSfx('win');
    }
    
    // 显示关卡通过弹窗
    showLevelPassPopup(levelNumber, currentLevel.name, remainingTime, moves, rating);
}

function calculateRating(remainingTime, moves, pairs) {
    // 简单评分逻辑：基于剩余时间和步数
    let score = 0;
    
    // 时间得分（满分50分）
    const timeScore = Math.min(50, Math.floor(remainingTime / 2));
    score += timeScore;
    
    // 步数得分（满分50分）
    const idealMoves = pairs * 2; // 理想步数：每对卡牌点击2次
    const moveScore = Math.max(0, Math.min(50, Math.floor((idealMoves / moves) * 50)));
    score += moveScore;
    
    // 转换为星级
    if (score >= 90) return '★★★★★';
    if (score >= 70) return '★★★★';
    if (score >= 50) return '★★★';
    if (score >= 30) return '★★';
    return '★';
}

function levelFailed() {
    if (gameState.gameCompleted) return;
    
    gameState.gameCompleted = true;
    
    const levelNumber = getLevelNumber(CONFIG.currentLevelKey);
    
    // 播放失败音效
    if (window.AudioManager) {
        window.AudioManager.playSfx('fail');
    }
    
    showLevelFailPopup(levelNumber);
}

function showLevelPassPopup(levelNumber, levelName, remainingTime, moves, rating) {
    if (!elements.winPopup) return;
    
    if (elements.passedLevel) elements.passedLevel.textContent = `第${levelNumber}关 (${levelName})`;
    if (elements.winTime) elements.winTime.textContent = remainingTime;
    if (elements.winMoves) elements.winMoves.textContent = moves;
    if (elements.levelRating) elements.levelRating.textContent = rating;
    
    // 更新下一关按钮文本
    const nextLevelKey = getNextLevelKey();
    
    if (nextLevelKey) {
        // 不是最后一关，显示进入下一关
        const nextLevel = CONFIG.levels[nextLevelKey];
        const nextLevelNumber = getLevelNumber(nextLevelKey);
        elements.nextLevelBtn.innerHTML = `<i class="fas fa-arrow-right"></i> 进入第${nextLevelNumber}关 (${nextLevel.name})`;
        elements.nextLevelBtn.disabled = false;
        // 存储下一关key到按钮上
        elements.nextLevelBtn.dataset.nextLevel = nextLevelKey;
    } else {
        // 这是最后一关，所有关卡都完成了
        elements.nextLevelBtn.innerHTML = `<i class="fas fa-trophy"></i> 查看通关结果`;
        elements.nextLevelBtn.disabled = false;
        elements.nextLevelBtn.dataset.nextLevel = '';
    }
    
    elements.winPopup.style.display = 'flex';
}

function showLevelFailPopup(levelNumber) {
    if (!elements.levelFailPopup) return;
    
    if (elements.failedLevel) elements.failedLevel.textContent = `第${levelNumber}关`;
    if (elements.failedProgress) elements.failedProgress.textContent = `${gameState.matchedPairs}/${gameState.totalPairsInLevel}`;
    if (elements.failedMoves) elements.failedMoves.textContent = gameState.totalMoves;
    
    elements.levelFailPopup.style.display = 'flex';
}

// ==================== UI更新 ====================
function updateUI() {
    const level = getCurrentLevel();
    const totalPairs = gameState.totalPairsInLevel || level.pairs;
    
    if (elements.moveCounter) elements.moveCounter.textContent = gameState.totalMoves;
    if (elements.timeCounter) {
        elements.timeCounter.textContent = `${gameState.timeLeft}s`;
        elements.timeCounter.style.color = '#fff';
        elements.timeCounter.classList.remove('time-warning');
    }
    if (elements.matchCounter) {
        elements.matchCounter.textContent = `${gameState.matchedPairs}/${totalPairs}`;
    }
    
    updateProgressBar();
}

function updateLevelDisplay() {
    const level = getCurrentLevel();
    const levelNumber = getLevelNumber(CONFIG.currentLevelKey);
    
    if (elements.currentLevel) {
        elements.currentLevel.textContent = `关卡: ${levelNumber}/10`;
    }
    if (elements.levelName) {
        elements.levelName.textContent = level.name;
    }
}

function updateMoveCounter() {
    if (elements.moveCounter) {
        elements.moveCounter.textContent = gameState.totalMoves;
    }
}

function updateMatchCounter() {
    const totalPairs = gameState.totalPairsInLevel || getCurrentLevel().pairs;
    if (elements.matchCounter) {
        elements.matchCounter.textContent = `${gameState.matchedPairs}/${totalPairs}`;
    }
}

function updateProgressBar() {
    const totalPairs = gameState.totalPairsInLevel || getCurrentLevel().pairs;
    if (!elements.progressFill || !elements.progressPercent) return;
    
    const progress = totalPairs > 0 ? (gameState.matchedPairs / totalPairs) * 100 : 0;
    const percent = Math.round(progress);
    
    elements.progressFill.style.width = `${progress}%`;
    elements.progressPercent.textContent = `${percent}%`;
}

function showMessage(text, type = 'info') {
    if (elements.gameMessage) {
        elements.gameMessage.innerHTML = `<i class="fas fa-info-circle"></i> ${text}`;
        elements.gameMessage.style.color = type === 'error' ? '#f44336' : 
                                          type === 'success' ? '#4CAF50' : 
                                          type === 'warning' ? '#FF9800' : '#2196F3';
    }
}

// ==================== 事件监听器 ====================
function setupEventListeners() {
    // 重新开始按钮 - 修复版
    if (elements.restartBtn) {
        // 先移除可能存在的旧事件监听器
        const newRestartBtn = elements.restartBtn.cloneNode(true);
        elements.restartBtn.parentNode.replaceChild(newRestartBtn, elements.restartBtn);
        elements.restartBtn = newRestartBtn;
        
        elements.restartBtn.addEventListener('click', function() {
            console.log('🔄 重新开始按钮点击');
            
            // 播放点击音效
            if (window.AudioManager) {
                window.AudioManager.playSfx('click');
            }
            
            // 立即停止计时器
            if (gameState.timerInterval) {
                clearInterval(gameState.timerInterval);
                gameState.timerInterval = null;
            }
            
            // 重置游戏状态
            resetGameState();
            
            // 重新创建卡片
            const cards = createCardPool();
            renderGameBoard(cards);
            
            // 重新调整布局
            adjustGameBoardSize();
            
            // 显示消息
            const currentLevel = getCurrentLevel();
            const levelNumber = getLevelNumber(CONFIG.currentLevelKey);
            showMessage(`重新开始第${levelNumber}关: ${currentLevel.name}`, 'info');
            
            // 播放开始音效
            if (window.AudioManager) {
                window.AudioManager.playSfx('start');
            }
        });
    }
    
    // 关卡选择按钮
    if (elements.levelSelectBtn && elements.levelSelectPanel) {
        elements.levelSelectBtn.addEventListener('click', () => {
            // 播放点击音效
            if (window.AudioManager) {
                window.AudioManager.playSfx('click');
            }
            initLevelSelectPanel();
            elements.levelSelectPanel.style.display = 'block';
        });
    }
    
    // 关闭关卡选择
    if (elements.closeLevelSelect && elements.levelSelectPanel) {
        elements.closeLevelSelect.addEventListener('click', () => {
            // 播放点击音效
            if (window.AudioManager) {
                window.AudioManager.playSfx('click');
            }
            elements.levelSelectPanel.style.display = 'none';
        });
    }
    
    // 下一关按钮 - 完全修复版
    if (elements.nextLevelBtn) {
        // 移除之前的事件监听器
        elements.nextLevelBtn.replaceWith(elements.nextLevelBtn.cloneNode(true));
        // 重新获取元素引用
        elements.nextLevelBtn = document.getElementById('next-level-btn');
        
        elements.nextLevelBtn.addEventListener('click', function() {
            // 播放点击音效
            if (window.AudioManager) {
                window.AudioManager.playSfx('click');
            }
            
            // 关闭弹窗
            elements.winPopup.style.display = 'none';
            
            // 获取存储的下一关key
            const nextLevelKey = this.dataset.nextLevel;
            
            if (nextLevelKey && nextLevelKey !== '') {
                // 进入下一关
                CONFIG.currentLevelKey = nextLevelKey;
                const nextLevelNumber = getLevelNumber(nextLevelKey);
                const nextLevel = CONFIG.levels[nextLevelKey];
                
                console.log(`➡️ 从第${getLevelNumber(CONFIG.currentLevelKey)-1}关进入第${nextLevelNumber}关 (${nextLevelKey}): ${nextLevel.name}`);
                
                // 重新初始化游戏
                resetGameState();
                const cards = createCardPool();
                renderGameBoard(cards);
                updateLevelDisplay();
                adjustGameBoardSize();
                
                showMessage(`进入第${nextLevelNumber}关: ${nextLevel.name}`, 'success');
            } else {
                // 已经是最后一关，显示通关弹窗
                showGameCompletePopup();
            }
        });
    }
    
    // 重试本关按钮（通关弹窗）
    if (elements.retryLevelBtn) {
        elements.retryLevelBtn.addEventListener('click', () => {
            // 播放点击音效
            if (window.AudioManager) {
                window.AudioManager.playSfx('click');
            }
            elements.winPopup.style.display = 'none';
            
            // 重新开始当前关卡
            resetGameState();
            const cards = createCardPool();
            renderGameBoard(cards);
            adjustGameBoardSize();
            
            const currentLevel = getCurrentLevel();
            const levelNumber = getLevelNumber(CONFIG.currentLevelKey);
            showMessage(`重新开始第${levelNumber}关: ${currentLevel.name}`, 'info');
        });
    }
    
    // 重试本关按钮（失败弹窗）
    if (elements.retryFailBtn) {
        elements.retryFailBtn.addEventListener('click', () => {
            // 播放点击音效
            if (window.AudioManager) {
                window.AudioManager.playSfx('click');
            }
            elements.levelFailPopup.style.display = 'none';
            
            // 重新开始当前关卡
            resetGameState();
            const cards = createCardPool();
            renderGameBoard(cards);
            adjustGameBoardSize();
            
            const currentLevel = getCurrentLevel();
            const levelNumber = getLevelNumber(CONFIG.currentLevelKey);
            showMessage(`重新开始第${levelNumber}关: ${currentLevel.name}`, 'info');
        });
    }
    
    // 选择关卡按钮（失败弹窗）
    if (elements.chooseLevelBtn) {
        elements.chooseLevelBtn.addEventListener('click', () => {
            // 播放点击音效
            if (window.AudioManager) {
                window.AudioManager.playSfx('click');
            }
            elements.levelFailPopup.style.display = 'none';
            if (elements.levelSelectPanel) {
                elements.levelSelectPanel.style.display = 'block';
                initLevelSelectPanel();
            }
        });
    }
    
    // 重新开始游戏按钮（通关弹窗）
    if (elements.playAgainBtn) {
        elements.playAgainBtn.addEventListener('click', () => {
            // 播放点击音效
            if (window.AudioManager) {
                window.AudioManager.playSfx('click');
            }
            elements.gameCompletePopup.style.display = 'none';
            
            // 重置游戏到第一关
            CONFIG.currentLevelKey = 'A';
            CONFIG.completedLevels = [];
            
            // 重新初始化游戏
            resetGameState();
            const cards = createCardPool();
            renderGameBoard(cards);
            updateLevelDisplay();
            adjustGameBoardSize();
            
            showMessage('游戏已重置，从第一关开始！', 'success');
        });
    }
    
    // 查看收藏按钮
    if (elements.viewCollectionBtn) {
        elements.viewCollectionBtn.addEventListener('click', () => {
            // 播放点击音效
            if (window.AudioManager) {
                window.AudioManager.playSfx('click');
            }
            alert('收藏功能暂未开放，敬请期待！');
        });
    }
    
    // 窗口大小改变时重新调整布局
    window.addEventListener('resize', function() {
        adjustGameBoardSize();
    });
}

function showGameCompletePopup() {
    if (!elements.gameCompletePopup) return;
    
    // 计算总步数（简单模拟）
    let totalMoves = 0;
    for (let i = 0; i < CONFIG.completedLevels.length; i++) {
        totalMoves += Math.floor(Math.random() * 50) + 30;
    }
    
    if (elements.totalMoves) elements.totalMoves.textContent = totalMoves;
    if (elements.averageRating) elements.averageRating.textContent = '★★★★';
    
    elements.gameCompletePopup.style.display = 'flex';
}

// ==================== 关卡选择面板 ====================
function initLevelSelectPanel() {
    if (!elements.levelGrid) return;
    
    elements.levelGrid.innerHTML = '';
    
    CONFIG.levelOrder.forEach(key => {
        const level = CONFIG.levels[key];
        const levelNumber = getLevelNumber(key);
        
        const levelBtn = document.createElement('button');
        levelBtn.className = 'level-btn';
        
        const isCompleted = CONFIG.completedLevels.includes(key);
        const isCurrent = CONFIG.currentLevelKey === key;
        
        // 设置按钮状态
        if (isCompleted) levelBtn.classList.add('completed');
        if (isCurrent) levelBtn.classList.add('current');
        
        // 按钮内容
        levelBtn.innerHTML = `
            <i class="fas ${level.icon}"></i>
            <span>${levelNumber}</span>
            ${isCompleted ? '<span class="completed-badge">✓</span>' : ''}
            <small>${level.name}</small>
        `;
        
        // 添加点击事件
        levelBtn.addEventListener('click', () => {
            // 播放点击音效
            if (window.AudioManager) {
                window.AudioManager.playSfx('click');
            }
            
            // 更新当前关卡
            CONFIG.currentLevelKey = key;
            
            // 关闭关卡选择面板
            if (elements.levelSelectPanel) {
                elements.levelSelectPanel.style.display = 'none';
            }
            
            // 重新开始游戏
            resetGameState();
            const cards = createCardPool();
            renderGameBoard(cards);
            updateLevelDisplay();
            adjustGameBoardSize();
            
            const levelNumber = getLevelNumber(key);
            showMessage(`开始第${levelNumber}关: ${level.name}`, 'info');
        });
        
        elements.levelGrid.appendChild(levelBtn);
    });
}

// ==================== 卡片创建与渲染 ====================
function createCardPool() {
    const level = getCurrentLevel();
    
    // 计算可用位置
    let availablePositions = 0;
    if (level.shape) {
        for (let row = 0; row < level.rows; row++) {
            for (let col = 0; col < level.cols; col++) {
                if (level.shape[row][col] === 1) {
                    availablePositions++;
                }
            }
        }
    } else {
        availablePositions = level.cols * level.rows;
    }
    
    // 确保偶数
    if (availablePositions % 2 !== 0) {
        availablePositions--;
    }
    
    // 计算实际需要的对数
    const maxPairs = Math.floor(availablePositions / 2);
    const actualPairs = Math.min(level.pairs, maxPairs);
    
    gameState.totalPairsInLevel = actualPairs;
    
    // 创建卡片池
    let cardPool = [];
    for (let i = 0; i < actualPairs; i++) {
        const imgIndex = i % 20; // 使用前20张图片，确保每关图片足够
        const img = `./assets/images/cards/dog${imgIndex + 1}.png`;
        
        const card1 = { id: `card_${i}_a`, pairId: i, img: img };
        const card2 = { id: `card_${i}_b`, pairId: i, img: img };
        
        cardPool.push(card1, card2);
        gameState.pairMap.set(i, { cards: [card1.id, card2.id], matched: false });
    }
    
    return shuffleArray(cardPool);
}

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function renderGameBoard(cards) {
    const level = getCurrentLevel();
    
    if (!elements.gameBoard) return;
    
    // 清空游戏板
    elements.gameBoard.innerHTML = '';
    
    // 设置网格布局
    elements.gameBoard.style.gridTemplateColumns = `repeat(${level.cols}, 1fr)`;
    elements.gameBoard.style.gridTemplateRows = `repeat(${level.rows}, 1fr)`;
    
    if (level.shape) {
        renderExactShapeBoard(level, cards);
    } else {
        renderRectangleBoard(level, cards);
    }
    
    // 重新绑定卡片点击事件
    const allCards = elements.gameBoard.querySelectorAll('.card');
    allCards.forEach(card => {
        card.addEventListener('click', () => handleCardClick(card));
    });
}

function renderExactShapeBoard(level, cards) {
    let cardIndex = 0;
    
    for (let row = 0; row < level.rows; row++) {
        for (let col = 0; col < level.cols; col++) {
            if (level.shape[row][col] === 1 && cardIndex < cards.length) {
                const cardElement = createCardElement(cards[cardIndex]);
                cardElement.classList.add('shape-card');
                elements.gameBoard.appendChild(cardElement);
                cardIndex++;
            } else {
                const placeholder = document.createElement('div');
                placeholder.className = 'card-placeholder';
                elements.gameBoard.appendChild(placeholder);
            }
        }
    }
    
    elements.gameBoard.classList.add('shape-layout');
}

function renderRectangleBoard(level, cards) {
    let cardIndex = 0;
    const totalCells = level.cols * level.rows;
    
    for (let i = 0; i < totalCells; i++) {
        if (cardIndex < cards.length) {
            const cardElement = createCardElement(cards[cardIndex]);
            elements.gameBoard.appendChild(cardElement);
            cardIndex++;
        } else {
            const placeholder = document.createElement('div');
            placeholder.className = 'card-placeholder';
            elements.gameBoard.appendChild(placeholder);
        }
    }
}

function createCardElement(cardData) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.cardId = cardData.id;
    card.dataset.pairId = cardData.pairId;
    
    card.innerHTML = `
        <div class="card-inner">
            <div class="card-front">
                <img src="${CONFIG.cardBack || './assets/images/cards/back.png'}" alt="卡片背面" class="card-back-img">
            </div>
            <div class="card-back">
                <img src="${cardData.img}" alt="狗头NFT" class="nft-image">
            </div>
        </div>
    `;
    
    const backImg = card.querySelector('.nft-image');
    backImg.onerror = function() {
        this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNGRjkiLz48dGV4dCB4PSI1MCIgeT0iNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzMzMyIgdGV4dC1hbmNob3I9Im1pZGRsZSI+TkZUPC90ZXh0Pjwvc3ZnPg==';
    };
    
    return card;
}

// ==================== 启动游戏 ====================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🐶 狗头NFT记忆挑战 - 10关全开版');
    
    // 设置卡片背面图片路径
    CONFIG.cardBack = './assets/images/cards/back.png';
    
    // 初始化游戏
    setTimeout(() => {
        initGame();
    }, 100);
});

// 导出调整游戏板大小函数，供全局使用
window.adjustGameBoardSize = adjustGameBoardSize;
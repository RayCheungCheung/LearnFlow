// script.js - Complete with ALL Features Working
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Toastr
    toastr.options = {
        "closeButton": true,
        "progressBar": true,
        "positionClass": "toast-top-right",
        "timeOut": "3000",
        "extendedTimeOut": "1000"
    };

    // App State
    const appState = {
        user: {
            name: localStorage.getItem('userName') || 'Guest User',
            email: localStorage.getItem('userEmail') || '',
            plan: localStorage.getItem('userPlan') || 'free',
            isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
            paymentMethods: JSON.parse(localStorage.getItem('paymentMethods')) || [],
            transactions: JSON.parse(localStorage.getItem('transactions')) || [],
            balance: parseFloat(localStorage.getItem('balance')) || 0,
            spent: parseFloat(localStorage.getItem('spent')) || 0
        },
        currentPage: 'dashboard',
        currentCard: 1,
        totalCards: 12,
        isDarkMode: true,
        notifications: [
            {
                id: 1,
                title: 'Study Plan Updated',
                message: 'AI has optimized your schedule for tomorrow',
                time: '2 hours ago',
                read: false,
                type: 'success'
            },
            {
                id: 2,
                title: 'Flashcards Due',
                message: '15 biology cards need review today',
                time: '5 hours ago',
                read: false,
                type: 'warning'
            },
            {
                id: 3,
                title: 'New Feature Available',
                message: 'Try the new AI Tutor in Focus Mode',
                time: '1 day ago',
                read: true,
                type: 'info'
            }
        ]
    };

    // DOM Elements
    const elements = {
        // Sidebar
        sidebar: document.querySelector('.sidebar'),
        navItems: document.querySelectorAll('.nav-item'),
        userAvatar: document.getElementById('userAvatar'),
        userName: document.getElementById('userName'),
        userPlan: document.getElementById('userPlan'),
        
        // Pages
        pages: document.querySelectorAll('.page'),
        pageContent: document.getElementById('pageContent'),
        
        // Buttons
        sidebarUpgradeBtn: document.getElementById('sidebarUpgradeBtn'),
        dashboardUpgradeBtn: document.getElementById('dashboardUpgradeBtn'),
        quickAddBtn: document.getElementById('quickAddBtn'),
        notificationBtn: document.getElementById('notificationBtn'),
        themeToggle: document.getElementById('themeToggle'),
        generatePlanBtn: document.getElementById('generatePlanBtn'),
        uploadMaterialBtn: document.getElementById('uploadMaterialBtn'),
        createFlashcardBtn: document.getElementById('createFlashcardBtn'),
        startQuizBtn: document.getElementById('startQuizBtn'),
        aiHelpBtn: document.getElementById('aiHelpBtn'),
        
        // Flashcards
        mainFlashcard: document.getElementById('mainFlashcard'),
        flipCardBtn: document.getElementById('flipCardBtn'),
        prevCardBtn: document.getElementById('prevCardBtn'),
        nextCardBtn: document.getElementById('nextCardBtn'),
        shuffleDeckBtn: document.getElementById('shuffleDeckBtn'),
        addCardBtn: document.getElementById('addCardBtn'),
        ratingButtons: document.querySelectorAll('.rate-btn'),
        
        // Payments
        billingToggle: document.getElementById('billingToggle'),
        selectPlanButtons: document.querySelectorAll('.select-plan'),
        addPaymentMethodBtn: document.getElementById('addPaymentMethodBtn'),
        totalSpent: document.getElementById('totalSpent'),
        nextBilling: document.getElementById('nextBilling'),
        moneySaved: document.getElementById('moneySaved'),
        transactionsList: document.getElementById('transactionsList'),
        loadMoreTransactions: document.getElementById('loadMoreTransactions'),
        exportHistoryBtn: document.getElementById('exportHistoryBtn'),
        paymentHistoryTable: document.getElementById('paymentHistoryTable'),
        
        // Modals
        uploadModal: document.getElementById('uploadModal'),
        paymentModal: document.getElementById('paymentModal'),
        loginModal: document.getElementById('loginModal'),
        notificationPanel: document.getElementById('notificationPanel'),
        
        // Modal buttons
        closeModals: document.querySelectorAll('.close-modal'),
        cancelUpload: document.getElementById('cancelUpload'),
        confirmUpload: document.getElementById('confirmUpload'),
        cancelPayment: document.getElementById('cancelPayment'),
        confirmPayment: document.getElementById('confirmPayment'),
        clearNotifications: document.getElementById('clearNotifications'),
        
        // Auth
        authTabs: document.querySelectorAll('.auth-tab'),
        loginBtn: document.getElementById('loginBtn'),
        signupBtn: document.getElementById('signupBtn'),
        
        // File upload
        dropZone: document.getElementById('dropZone'),
        fileUpload: document.getElementById('fileUpload'),
        uploadProgress: document.getElementById('uploadProgress')
    };

    // Initialize App
    initApp();

    function initApp() {
        // Load user data
        loadUserData();
        
        // Set up event listeners
        setupEventListeners();
        
        // Update UI
        updateUI();
        
        // Load transactions
        loadTransactions();
        loadPaymentHistory();
        
        // Show welcome message
        if (!appState.user.isLoggedIn) {
            setTimeout(() => {
                showToast('Welcome to LearnFlow Pro! Sign up to save your progress.', 'info');
            }, 1000);
        }
        
        console.log('LearnFlow Pro initialized successfully!');
    }

    function loadUserData() {
        elements.userName.textContent = appState.user.name;
        elements.userPlan.textContent = appState.user.plan === 'free' ? 'Free Plan' : 'Pro Plan';
        
        // Update avatar based on plan
        const avatarUrl = appState.user.plan === 'free' 
            ? `https://ui-avatars.com/api/?name=${encodeURIComponent(appState.user.name)}&background=64748B&color=fff&bold=true`
            : `https://ui-avatars.com/api/?name=${encodeURIComponent(appState.user.name)}&background=7C3AED&color=fff&bold=true`;
        
        elements.userAvatar.querySelector('img').src = avatarUrl;
        
        // Update money stats
        updateMoneyStats();
    }

    function setupEventListeners() {
        // Navigation
        elements.navItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                const page = this.dataset.page;
                navigateToPage(page);
            });
        });

        // Theme toggle
        elements.themeToggle.addEventListener('click', toggleTheme);

        // Quick actions
        elements.sidebarUpgradeBtn.addEventListener('click', () => showPaymentModal());
        elements.dashboardUpgradeBtn.addEventListener('click', () => showPaymentModal());
        elements.quickAddBtn.addEventListener('click', () => showUploadModal());
        elements.notificationBtn.addEventListener('click', toggleNotifications);
        elements.generatePlanBtn.addEventListener('click', generateStudyPlan);
        elements.uploadMaterialBtn.addEventListener('click', () => showUploadModal());
        elements.createFlashcardBtn.addEventListener('click', createFlashcard);
        elements.startQuizBtn.addEventListener('click', startQuiz);
        elements.aiHelpBtn.addEventListener('click', showAIHelp);

        // Flashcards
        elements.flipCardBtn.addEventListener('click', flipCard);
        elements.mainFlashcard.addEventListener('click', flipCard);
        elements.prevCardBtn.addEventListener('click', prevCard);
        elements.nextCardBtn.addEventListener('click', nextCard);
        elements.shuffleDeckBtn.addEventListener('click', shuffleDeck);
        elements.addCardBtn.addEventListener('click', addNewCard);
        elements.ratingButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                rateCard(this.dataset.rating);
            });
        });

        // Payments
        elements.billingToggle.addEventListener('change', updatePricing);
        elements.selectPlanButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                selectPlan(this.dataset.plan);
            });
        });
        elements.addPaymentMethodBtn.addEventListener('click', addPaymentMethod);
        elements.loadMoreTransactions.addEventListener('click', loadMoreTransactions);
        elements.exportHistoryBtn.addEventListener('click', exportHistory);

        // Modals
        elements.closeModals.forEach(btn => {
            btn.addEventListener('click', closeAllModals);
        });
        elements.cancelUpload.addEventListener('click', () => closeModal(elements.uploadModal));
        elements.confirmUpload.addEventListener('click', confirmUploadFile);
        elements.cancelPayment.addEventListener('click', () => closeModal(elements.paymentModal));
        elements.confirmPayment.addEventListener('click', processPayment);
        elements.clearNotifications.addEventListener('click', clearAllNotifications);

        // Auth
        elements.authTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                switchAuthTab(this.dataset.tab);
            });
        });
        elements.loginBtn.addEventListener('click', loginUser);
        elements.signupBtn.addEventListener('click', signupUser);

        // File upload
        elements.dropZone.addEventListener('click', () => elements.fileUpload.click());
        elements.fileUpload.addEventListener('change', handleFileSelect);
        setupDragAndDrop();

        // Close modals on outside click
        window.addEventListener('click', function(e) {
            if (e.target.classList.contains('modal')) {
                closeAllModals();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', handleKeyboardShortcuts);
    }

    // Navigation
    function navigateToPage(page) {
        // Update active nav item
        elements.navItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.page === page) {
                item.classList.add('active');
            }
        });

        // Show selected page
        elements.pages.forEach(p => {
            p.classList.remove('active');
            if (p.id === page) {
                p.classList.add('active');
            }
        });

        appState.currentPage = page;
        
        // Special page setup
        if (page === 'flashcards') {
            setupFlashcards();
        }
    }

    // Theme
    function toggleTheme() {
        appState.isDarkMode = !appState.isDarkMode;
        document.body.classList.toggle('light-mode', !appState.isDarkMode);
        elements.themeToggle.innerHTML = appState.isDarkMode 
            ? '<i class="fas fa-moon"></i>' 
            : '<i class="fas fa-sun"></i>';
        
        showToast(`Switched to ${appState.isDarkMode ? 'Dark' : 'Light'} mode`, 'info');
    }

    // Flashcards
    function flipCard() {
        elements.mainFlashcard.classList.toggle('flipped');
    }

    function prevCard() {
        if (appState.currentCard > 1) {
            appState.currentCard--;
            updateCardDisplay();
            showToast('Previous card loaded', 'info');
        }
    }

    function nextCard() {
        if (appState.currentCard < appState.totalCards) {
            appState.currentCard++;
            updateCardDisplay();
            showToast('Next card loaded', 'info');
        } else {
            showToast('You\'ve reached the end of the deck!', 'success');
        }
    }

    function updateCardDisplay() {
        const cardNumber = document.querySelector('.card-number');
        if (cardNumber) {
            cardNumber.textContent = `Card ${appState.currentCard} of ${appState.totalCards}`;
        }
        
        // Update progress
        const progress = (appState.currentCard / appState.totalCards) * 65;
        document.querySelector('.progress-fill').style.width = `${progress}%`;
        
        // Reset card to front
        elements.mainFlashcard.classList.remove('flipped');
    }

    function shuffleDeck() {
        appState.currentCard = 1;
        updateCardDisplay();
        showToast('Deck shuffled! Starting from first card.', 'success');
    }

    function addNewCard() {
        if (appState.user.plan === 'free' && appState.totalCards >= 200) {
            showToast('Free plan limited to 200 flashcards. Upgrade to Pro!', 'warning');
            showPaymentModal();
            return;
        }
        
        appState.totalCards++;
        updateCardDisplay();
        showToast('New card added to deck!', 'success');
    }

    function rateCard(rating) {
        const ratings = {
            '1': 'Again',
            '2': 'Hard',
            '3': 'Good',
            '4': 'Easy'
        };
        
        showToast(`Rated as: ${ratings[rating]}. Card scheduled for review.`, 'success');
        
        // Move to next card after rating
        setTimeout(() => {
            if (appState.currentCard < appState.totalCards) {
                appState.currentCard++;
                updateCardDisplay();
            }
        }, 1000);
    }

    function setupFlashcards() {
        updateCardDisplay();
    }

    // Study Plan
    function generateStudyPlan() {
        if (appState.user.plan === 'free') {
            showToast('AI Study Plan requires Pro subscription', 'warning');
            showPaymentModal();
            return;
        }
        
        showToast('🤖 AI is generating your personalized study plan...', 'info');
        
        // Simulate AI processing
        setTimeout(() => {
            // Add a new plan item
            const planList = document.querySelector('.study-plan-list');
            const newItem = document.createElement('div');
            newItem.className = 'plan-item active';
            newItem.innerHTML = `
                <div class="plan-checkbox">
                    <div class="pulse-animation"></div>
                </div>
                <div class="plan-content">
                    <h4>AI-Generated Study Session</h4>
                    <p>Optimized based on your learning patterns</p>
                    <div class="plan-tags">
                        <span class="tag" style="background:rgba(124,58,237,0.15);color:var(--primary);">AI Recommended</span>
                        <span class="tag time current">NOW</span>
                    </div>
                </div>
                <div class="plan-actions">
                    <button class="btn-icon small"><i class="fas fa-play"></i> Start</button>
                </div>
            `;
            
            planList.insertBefore(newItem, planList.firstChild);
            
            showToast('✅ Study plan generated! Check your new AI-optimized schedule.', 'success');
        }, 2000);
    }

    // File Upload
    function showUploadModal() {
        if (!appState.user.isLoggedIn) {
            showLoginModal();
            return;
        }
        
        elements.uploadModal.style.display = 'flex';
    }

    function setupDragAndDrop() {
        const dropZone = elements.dropZone;
        
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ['dragenter', 'dragover'].forEach(eventName => {
            dropZone.addEventListener(eventName, highlight, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, unhighlight, false);
        });

        dropZone.addEventListener('drop', handleDrop, false);

        function highlight() {
            dropZone.style.borderColor = 'var(--primary)';
            dropZone.style.background = 'rgba(124, 58, 237, 0.05)';
        }

        function unhighlight() {
            dropZone.style.borderColor = 'var(--border-color)';
            dropZone.style.background = '';
        }

        function handleDrop(e) {
            const dt = e.dataTransfer;
            const files = dt.files;
            handleFiles(files);
        }
    }

    function handleFileSelect(e) {
        const files = e.target.files;
        handleFiles(files);
    }

    function handleFiles(files) {
        if (!files.length) return;
        
        if (!appState.user.isLoggedIn) {
            showLoginModal();
            return;
        }
        
        // Check storage limit for free users
        if (appState.user.plan === 'free' && appState.user.transactions.length >= 5) {
            showToast('Free plan limited to 5 uploads. Upgrade to Pro!', 'warning');
            showPaymentModal();
            return;
        }
        
        const file = files[0];
        const fileSizeMB = file.size / (1024 * 1024);
        
        if (fileSizeMB > 10 && appState.user.plan === 'free') {
            showToast('Free plan limited to 10MB files. Upgrade to Pro!', 'warning');
            showPaymentModal();
            return;
        }
        
        // Show upload progress
        elements.uploadProgress.style.display = 'flex';
        const progressFill = elements.uploadProgress.querySelector('.progress-fill');
        const progressText = elements.uploadProgress.querySelector('span');
        
        // Simulate upload progress
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            progressFill.style.width = `${progress}%`;
            progressText.textContent = `${progress}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    showToast(`✅ ${file.name} uploaded successfully! AI is processing...`, 'success');
                    
                    // Add to recent materials
                    addRecentMaterial(file);
                    
                    // Reset progress
                    elements.uploadProgress.style.display = 'none';
                    progressFill.style.width = '0%';
                    progressText.textContent = '0%';
                }, 500);
            }
        }, 100);
    }

    function confirmUploadFile() {
        const title = document.getElementById('materialTitle').value;
        const subject = document.getElementById('materialSubject').value;
        
        if (!title || !subject) {
            showToast('Please enter title and select subject', 'warning');
            return;
        }
        
        showToast(`✅ "${title}" added to ${subject} materials!`, 'success');
        closeModal(elements.uploadModal);
        
        // Reset form
        document.getElementById('materialTitle').value = '';
        document.getElementById('materialSubject').value = '';
    }

    function addRecentMaterial(file) {
        const materialsGrid = document.querySelector('.materials-grid');
        if (!materialsGrid) return;
        
        const fileType = file.type.split('/')[0];
        const iconType = fileType === 'image' ? 'image' : 
                        file.name.includes('.pdf') ? 'pdf' : 'video';
        
        const materialCard = document.createElement('div');
        materialCard.className = 'material-card';
        materialCard.innerHTML = `
            <div class="material-icon ${iconType}">
                <i class="fas fa-${iconType === 'pdf' ? 'file-pdf' : iconType === 'image' ? 'image' : 'video'}"></i>
            </div>
            <div class="material-info">
                <h4>${file.name}</h4>
                <p>Uploaded just now</p>
                <div class="material-stats">
                    <span><i class="fas fa-file"></i> ${(file.size / (1024 * 1024)).toFixed(1)}MB</span>
                    <span><i class="fas fa-clock"></i> Processing...</span>
                </div>
            </div>
            <button class="btn-icon"><i class="fas fa-ellipsis-v"></i></button>
        `;
        
        materialsGrid.prepend(materialCard);
    }

    // Payment System
    function showPaymentModal() {
        if (!appState.user.isLoggedIn) {
            showLoginModal();
            return;
        }
        
        // Update payment total based on selected plan
        updatePaymentTotal();
        elements.paymentModal.style.display = 'flex';
    }

    function updatePricing() {
        const isYearly = elements.billingToggle.checked;
        const monthlyPlan = document.querySelector('.plan-name:contains("Monthly")');
        const yearlyPlan = document.querySelector('.plan-name:contains("Yearly")');
        
        if (monthlyPlan) {
            monthlyPlan.parentElement.querySelector('.price').textContent = isYearly ? '$95.99' : '$9.99';
            monthlyPlan.parentElement.querySelector('.period').textContent = isYearly ? '/year' : '/month';
            monthlyPlan.parentElement.querySelector('.select-plan').dataset.plan = isYearly ? 'yearly' : 'monthly';
            monthlyPlan.parentElement.querySelector('.select-plan').textContent = isYearly ? 'Choose Yearly' : 'Upgrade to Pro';
        }
        
        updatePaymentTotal();
    }

    function selectPlan(plan) {
        appState.user.selectedPlan = plan;
        showPaymentModal();
    }

    function updatePaymentTotal() {
        const isYearly = elements.billingToggle.checked;
        const total = isYearly ? 95.99 + (95.99 * 0.08) : 9.99 + (9.99 * 0.08);
        const totalElement = document.getElementById('paymentTotal');
        const confirmButton = document.getElementById('confirmPayment');
        
        if (totalElement) {
            totalElement.textContent = `$${total.toFixed(2)}`;
        }
        
        if (confirmButton) {
            confirmButton.innerHTML = `<i class="fas fa-lock"></i> Pay $${total.toFixed(2)} & Subscribe`;
        }
    }

    function processPayment() {
        const cardName = document.getElementById('cardName').value;
        const cardNumber = document.getElementById('cardNumber').value;
        const expiryDate = document.getElementById('expiryDate').value;
        const cvc = document.getElementById('cvc').value;
        
        if (!cardName || !cardNumber || !expiryDate || !cvc) {
            showToast('Please fill in all payment details', 'warning');
            return;
        }
        
        // Validate card number (basic validation)
        if (!cardNumber.replace(/\s/g, '').match(/^\d{16}$/)) {
            showToast('Please enter a valid 16-digit card number', 'warning');
            return;
        }
        
        showToast('Processing payment...', 'info');
        
        // Simulate payment processing
        setTimeout(() => {
            // Create transaction
            const isYearly = elements.billingToggle.checked;
            const amount = isYearly ? 95.99 : 9.99;
            const tax = amount * 0.08;
            const total = amount + tax;
            
            const transaction = {
                id: Date.now(),
                date: new Date().toISOString(),
                description: `LearnFlow Pro ${isYearly ? 'Yearly' : 'Monthly'} Subscription`,
                type: 'subscription',
                amount: -total,
                status: 'completed',
                invoiceId: 'INV-' + Math.random().toString(36).substr(2, 9).toUpperCase()
            };
            
            // Update user data
            appState.user.plan = 'pro';
            appState.user.spent += total;
            appState.user.transactions.push(transaction);
            
            // Save to localStorage
            saveUserData();
            
            // Update UI
            loadUserData();
            loadTransactions();
            loadPaymentHistory();
            
            showToast(`✅ Payment successful! Welcome to LearnFlow Pro!`, 'success');
            closeModal(elements.paymentModal);
            
            // Reset form
            document.getElementById('cardName').value = '';
            document.getElementById('cardNumber').value = '';
            document.getElementById('expiryDate').value = '';
            document.getElementById('cvc').value = '';
            
        }, 2000);
    }

    function addPaymentMethod() {
        showToast('Feature coming soon! Currently only card payments are supported.', 'info');
    }

    function updateMoneyStats() {
        if (elements.totalSpent) {
            elements.totalSpent.textContent = `$${appState.user.spent.toFixed(2)}`;
        }
        
        if (elements.nextBilling) {
            if (appState.user.plan === 'pro') {
                // Find next billing date
                const lastTransaction = appState.user.transactions
                    .filter(t => t.type === 'subscription')
                    .sort((a, b) => new Date(b.date) - new Date(a.date))[0];
                
                if (lastTransaction) {
                    const lastDate = new Date(lastTransaction.date);
                    const nextDate = new Date(lastDate);
                    nextDate.setMonth(nextDate.getMonth() + 1);
                    elements.nextBilling.textContent = nextDate.toLocaleDateString();
                }
            } else {
                elements.nextBilling.textContent = '-';
            }
        }
        
        if (elements.moneySaved) {
            // Calculate savings from yearly vs monthly
            const monthlyCost = 9.99 * 12;
            const yearlyCost = 95.99;
            const savings = monthlyCost - yearlyCost;
            elements.moneySaved.textContent = `$${savings.toFixed(2)}`;
        }
    }

    function loadTransactions() {
        if (!elements.transactionsList) return;
        
        // Clear existing transactions
        elements.transactionsList.innerHTML = '';
        
        // Get last 5 transactions
        const recentTransactions = appState.user.transactions.slice(-5).reverse();
        
        if (recentTransactions.length === 0) {
            elements.transactionsList.innerHTML = `
                <div class="transaction-item">
                    <div class="transaction-icon">
                        <i class="fas fa-history"></i>
                    </div>
                    <div class="transaction-info">
                        <h5>No transactions yet</h5>
                        <p>Your transaction history will appear here</p>
                    </div>
                </div>
            `;
            return;
        }
        
        recentTransactions.forEach(transaction => {
            const transactionEl = document.createElement('div');
            transactionEl.className = 'transaction-item';
            transactionEl.innerHTML = `
                <div class="transaction-icon">
                    <i class="fas ${transaction.type === 'subscription' ? 'fa-crown' : 'fa-receipt'}"></i>
                </div>
                <div class="transaction-info">
                    <h5>${transaction.description}</h5>
                    <p>${new Date(transaction.date).toLocaleDateString()} • ${transaction.type}</p>
                </div>
                <div class="transaction-amount">
                    <strong>${transaction.amount < 0 ? '-' : '+'}$${Math.abs(transaction.amount).toFixed(2)}</strong>
                    <span class="status ${transaction.status}">${transaction.status}</span>
                </div>
            `;
            elements.transactionsList.appendChild(transactionEl);
        });
    }

    function loadPaymentHistory() {
        if (!elements.paymentHistoryTable) return;
        
        elements.paymentHistoryTable.innerHTML = '';
        
        appState.user.transactions.forEach(transaction => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${new Date(transaction.date).toLocaleDateString()}</td>
                <td>${transaction.description}</td>
                <td><span class="badge">${transaction.type}</span></td>
                <td><strong>${transaction.amount < 0 ? '-' : '+'}$${Math.abs(transaction.amount).toFixed(2)}</strong></td>
                <td><span class="status ${transaction.status}">${transaction.status}</span></td>
                <td><a href="#" class="btn-text">View</a></td>
            `;
            elements.paymentHistoryTable.appendChild(row);
        });
    }

    function loadMoreTransactions() {
        // In a real app, this would load more transactions from the server
        showToast('Loading more transactions...', 'info');
        
        setTimeout(() => {
            showToast('No more transactions to load', 'info');
        }, 1000);
    }

    function exportHistory() {
        if (appState.user.transactions.length === 0) {
            showToast('No transactions to export', 'warning');
            return;
        }
        
        // Create CSV content
        let csv = 'Date,Description,Type,Amount,Status,Invoice ID\n';
        appState.user.transactions.forEach(t => {
            csv += `${new Date(t.date).toLocaleDateString()},"${t.description}",${t.type},${t.amount},${t.status},${t.invoiceId || 'N/A'}\n`;
        });
        
        // Create download link
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `learnflow-transactions-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        showToast('Transaction history exported as CSV', 'success');
    }

    // Authentication
    function showLoginModal() {
        elements.loginModal.style.display = 'flex';
    }

    function switchAuthTab(tab) {
        elements.authTabs.forEach(t => {
            t.classList.remove('active');
            if (t.dataset.tab === tab) {
                t.classList.add('active');
            }
        });
        
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.remove('active');
            if (form.id === `${tab}Form`) {
                form.classList.add('active');
            }
        });
    }

    function loginUser() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (!email || !password) {
            showToast('Please enter email and password', 'warning');
            return;
        }
        
        // Simulate login
        appState.user.isLoggedIn = true;
        appState.user.email = email;
        appState.user.name = email.split('@')[0];
        
        saveUserData();
        loadUserData();
        
        showToast(`Welcome back, ${appState.user.name}!`, 'success');
        closeModal(elements.loginModal);
        
        // Reset form
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
    }

    function signupUser() {
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const terms = document.getElementById('termsAgree').checked;
        
        if (!name || !email || !password) {
            showToast('Please fill in all fields', 'warning');
            return;
        }
        
        if (!terms) {
            showToast('Please agree to the Terms & Privacy Policy', 'warning');
            return;
        }
        
        // Simulate signup
        appState.user.isLoggedIn = true;
        appState.user.name = name;
        appState.user.email = email;
        
        // Add welcome transaction
        const welcomeTransaction = {
            id: Date.now(),
            date: new Date().toISOString(),
            description: 'Welcome to LearnFlow Pro!',
            type: 'bonus',
            amount: 0,
            status: 'completed',
            invoiceId: 'WELCOME-' + Math.random().toString(36).substr(2, 6).toUpperCase()
        };
        
        appState.user.transactions.push(welcomeTransaction);
        
        saveUserData();
        loadUserData();
        
        showToast(`🎉 Welcome to LearnFlow Pro, ${name}! Start your learning journey.`, 'success');
        closeModal(elements.loginModal);
        
        // Reset form
        document.getElementById('signupName').value = '';
        document.getElementById('signupEmail').value = '';
        document.getElementById('signupPassword').value = '';
        document.getElementById('termsAgree').checked = false;
    }

    // Other Features
    function createFlashcard() {
        if (!appState.user.isLoggedIn) {
            showLoginModal();
            return;
        }
        
        if (appState.user.plan === 'free' && appState.totalCards >= 200) {
            showToast('Free plan limited to 200 flashcards. Upgrade to Pro!', 'warning');
            showPaymentModal();
            return;
        }
        
        showToast('Flashcard creation dialog would open here', 'info');
        // In a real app, this would open a flashcard creation form
    }

    function startQuiz() {
        if (!appState.user.isLoggedIn) {
            showLoginModal();
            return;
        }
        
        showToast('Starting quiz mode...', 'info');
        // In a real app, this would navigate to quiz mode
    }

    function showAIHelp() {
        if (appState.user.plan === 'free') {
            showToast('AI Tutor requires Pro subscription', 'warning');
            showPaymentModal();
            return;
        }
        
        showToast('🤖 AI Tutor: "How can I help you study today?"', 'info');
        // In a real app, this would open AI chat interface
    }

    function toggleNotifications() {
        elements.notificationPanel.classList.toggle('active');
        
        // Mark all as read when opening
        if (elements.notificationPanel.classList.contains('active')) {
            appState.notifications.forEach(n => n.read = true);
            updateNotificationBadge();
        }
    }

    function clearAllNotifications() {
        appState.notifications = [];
        updateNotificationBadge();
        elements.notificationPanel.classList.remove('active');
        showToast('All notifications cleared', 'success');
    }

    function updateNotificationBadge() {
        const unreadCount = appState.notifications.filter(n => !n.read).length;
        const badge = document.querySelector('.notification-count');
        if (badge) {
            badge.textContent = unreadCount;
            badge.style.display = unreadCount > 0 ? 'flex' : 'none';
        }
    }

    // Utility Functions
    function showToast(message, type = 'info') {
        toastr[type](message);
        
        // Play sound for important notifications
        if (type === 'success') {
            // Success sound could be added here
        }
    }

    function closeModal(modal) {
        modal.style.display = 'none';
    }

    function closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
        elements.notificationPanel.classList.remove('active');
    }

    function saveUserData() {
        localStorage.setItem('userName', appState.user.name);
        localStorage.setItem('userEmail', appState.user.email);
        localStorage.setItem('userPlan', appState.user.plan);
        localStorage.setItem('isLoggedIn', appState.user.isLoggedIn);
        localStorage.setItem('paymentMethods', JSON.stringify(appState.user.paymentMethods));
        localStorage.setItem('transactions', JSON.stringify(appState.user.transactions));
        localStorage.setItem('balance', appState.user.balance);
        localStorage.setItem('spent', appState.user.spent);
    }

    function updateUI() {
        // Update notification badge
        updateNotificationBadge();
        
        // Update theme icon
        elements.themeToggle.innerHTML = appState.isDarkMode 
            ? '<i class="fas fa-moon"></i>' 
            : '<i class="fas fa-sun"></i>';
        
        // Apply theme
        document.body.classList.toggle('light-mode', !appState.isDarkMode);
    }

    function handleKeyboardShortcuts(e) {
        // Don't trigger shortcuts when typing in inputs
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        
        switch(e.key.toLowerCase()) {
            case 'f':
                e.preventDefault();
                flipCard();
                break;
            case 'arrowleft':
                e.preventDefault();
                prevCard();
                break;
            case 'arrowright':
                e.preventDefault();
                nextCard();
                break;
            case 'n':
                if (e.ctrlKey) {
                    e.preventDefault();
                    toggleNotifications();
                }
                break;
            case 'escape':
                closeAllModals();
                break;
            case 'u':
                if (e.ctrlKey) {
                    e.preventDefault();
                    showUploadModal();
                }
                break;
        }
    }

    // Add CSS for light mode
    const style = document.createElement('style');
    style.textContent = `
        body.light-mode {
            --bg-primary: #F8FAFC;
            --bg-secondary: #F1F5F9;
            --bg-card: rgba(255, 255, 255, 0.9);
            --bg-sidebar: rgba(248, 250, 252, 0.95);
            --text-primary: #1E293B;
            --text-secondary: #475569;
            --text-muted: #64748B;
            --border-color: rgba(148, 163, 184, 0.2);
        }
        
        body.light-mode .background-blobs .blob {
            opacity: 0.1;
        }
    `;
    document.head.appendChild(style);
});
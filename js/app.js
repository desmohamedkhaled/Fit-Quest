// Main App JavaScript
class FitQuestApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupTheme();
        this.loadUserData();
    }

    setupNavigation() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            // Close menu when clicking on a link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }
    }

    setupTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        // Update theme toggle if it exists
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.checked = savedTheme === 'dark';
        }
    }

    loadUserData() {
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        
        // Set default values
        const defaultData = {
            username: 'Fitness Warrior',
            xp: 0,
            level: 'Bronze',
            streak: 0,
            totalWorkouts: 0,
            exercisesCompleted: 0,
            caloriesBurned: 0,
            minutesActive: 0,
            achievements: [],
            recentActivities: []
        };

        const data = { ...defaultData, ...userData };
        
        // Update UI elements
        this.updateUserStats(data);
        this.updateProgress(data);
        
        return data;
    }

    updateUserStats(data) {
        const usernameEl = document.getElementById('username');
        const xpEl = document.getElementById('userXP');
        const levelEl = document.getElementById('userLevel');
        const streakEl = document.getElementById('userStreak');

        if (usernameEl) usernameEl.textContent = data.username;
        if (xpEl) xpEl.textContent = data.xp;
        if (levelEl) levelEl.textContent = data.level;
        if (streakEl) streakEl.textContent = data.streak;
    }

    updateProgress(data) {
        const progressFill = document.getElementById('dailyProgress');
        const progressText = document.getElementById('progressText');
        const exercisesEl = document.getElementById('exercisesCompleted');
        const caloriesEl = document.getElementById('caloriesBurned');
        const minutesEl = document.getElementById('minutesActive');

        // Calculate daily progress (example: 5 exercises = 100%)
        const dailyGoal = 5;
        const progress = Math.min((data.exercisesCompleted / dailyGoal) * 100, 100);

        if (progressFill) {
            progressFill.style.width = `${progress}%`;
        }
        if (progressText) {
            progressText.textContent = `${Math.round(progress)}% Complete`;
        }
        if (exercisesEl) exercisesEl.textContent = data.exercisesCompleted;
        if (caloriesEl) caloriesEl.textContent = data.caloriesBurned;
        if (minutesEl) minutesEl.textContent = data.minutesActive;
    }

    addXP(amount) {
        const userData = this.loadUserData();
        userData.xp += amount;
        
        // Update level based on XP
        if (userData.xp >= 151) {
            userData.level = 'Gold';
        } else if (userData.xp >= 51) {
            userData.level = 'Silver';
        } else {
            userData.level = 'Bronze';
        }

        this.saveUserData(userData);
        this.updateUserStats(userData);
        
        // Show XP animation
        this.showXPAnimation(amount);
    }

    showXPAnimation(amount) {
        const xpElement = document.getElementById('userXP');
        if (xpElement) {
            xpElement.style.transform = 'scale(1.2)';
            xpElement.style.color = '#10b981';
            
            setTimeout(() => {
                xpElement.style.transform = 'scale(1)';
                xpElement.style.color = '';
            }, 500);
        }
    }

    completeExercise(exerciseName) {
        const userData = this.loadUserData();
        
        // Add XP
        this.addXP(10);
        
        // Update stats
        userData.exercisesCompleted += 1;
        userData.caloriesBurned += Math.floor(Math.random() * 50) + 20;
        userData.minutesActive += Math.floor(Math.random() * 10) + 5;
        userData.totalWorkouts += 1;
        
        // Add to recent activities
        const activity = {
            icon: 'fas fa-dumbbell',
            text: `Completed ${exerciseName}! +10 XP`,
            time: 'Just now'
        };
        
        userData.recentActivities.unshift(activity);
        if (userData.recentActivities.length > 10) {
            userData.recentActivities = userData.recentActivities.slice(0, 10);
        }
        
        this.saveUserData(userData);
        this.updateProgress(userData);
        
        // Show success animation
        this.showSuccessAnimation();
    }

    showSuccessAnimation() {
        // Create success notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.75rem;
            box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
            z-index: 1000;
            animation: slideInRight 0.5s ease-out;
        `;
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas fa-check-circle"></i>
                <span>Exercise completed! +10 XP</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease-in';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
    }

    saveUserData(data) {
        localStorage.setItem('userData', JSON.stringify(data));
    }

    resetData() {
        if (confirm('Are you sure you want to reset all data? This action cannot be undone.')) {
            localStorage.removeItem('userData');
            localStorage.removeItem('recentActivities');
            location.reload();
        }
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.checked = newTheme === 'dark';
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.fitQuest = new FitQuestApp();
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

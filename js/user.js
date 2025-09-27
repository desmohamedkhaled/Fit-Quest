// User Management JavaScript
class UserManager {
    constructor() {
        this.defaultUser = {
            username: 'Fitness Warrior',
            xp: 0,
            level: 'Bronze',
            streak: 0,
            totalWorkouts: 0,
            exercisesCompleted: 0,
            caloriesBurned: 0,
            minutesActive: 0,
            achievements: [],
            recentActivities: [],
            settings: {
                theme: 'light',
                notifications: true,
                sound: true
            }
        };
    }

    getUserData() {
        const stored = localStorage.getItem('userData');
        return stored ? JSON.parse(stored) : { ...this.defaultUser };
    }

    saveUserData(data) {
        localStorage.setItem('userData', JSON.stringify(data));
    }

    updateUsername(newUsername) {
        const userData = this.getUserData();
        userData.username = newUsername;
        this.saveUserData(userData);
        return userData;
    }

    addXP(amount) {
        const userData = this.getUserData();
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
        return userData;
    }

    completeExercise(exerciseName, calories = 25, minutes = 5) {
        const userData = this.getUserData();
        
        // Add XP
        userData.xp += 10;
        
        // Update stats
        userData.exercisesCompleted += 1;
        userData.caloriesBurned += calories;
        userData.minutesActive += minutes;
        userData.totalWorkouts += 1;
        
        // Update level
        if (userData.xp >= 151) {
            userData.level = 'Gold';
        } else if (userData.xp >= 51) {
            userData.level = 'Silver';
        } else {
            userData.level = 'Bronze';
        }
        
        // Add to recent activities
        const activity = {
            icon: 'fas fa-dumbbell',
            text: `Completed ${exerciseName}! +10 XP`,
            time: this.getCurrentTime()
        };
        
        userData.recentActivities.unshift(activity);
        if (userData.recentActivities.length > 10) {
            userData.recentActivities = userData.recentActivities.slice(0, 10);
        }
        
        this.saveUserData(userData);
        return userData;
    }

    completeChallenge(challengeName, bonusXP = 25) {
        const userData = this.getUserData();
        
        // Add bonus XP
        userData.xp += bonusXP;
        
        // Update level
        if (userData.xp >= 151) {
            userData.level = 'Gold';
        } else if (userData.xp >= 51) {
            userData.level = 'Silver';
        } else {
            userData.level = 'Bronze';
        }
        
        // Add to recent activities
        const activity = {
            icon: 'fas fa-fire',
            text: `Completed daily challenge: ${challengeName}! +${bonusXP} XP`,
            time: this.getCurrentTime()
        };
        
        userData.recentActivities.unshift(activity);
        if (userData.recentActivities.length > 10) {
            userData.recentActivities = userData.recentActivities.slice(0, 10);
        }
        
        this.saveUserData(userData);
        return userData;
    }

    updateStreak() {
        const userData = this.getUserData();
        const today = new Date().toDateString();
        const lastWorkout = localStorage.getItem('lastWorkoutDate');
        
        if (lastWorkout !== today) {
            if (lastWorkout && new Date(lastWorkout).toDateString() === new Date(Date.now() - 86400000).toDateString()) {
                // Consecutive day
                userData.streak += 1;
            } else if (!lastWorkout || new Date(lastWorkout).toDateString() !== today) {
                // First workout or new day
                userData.streak = 1;
            }
            
            localStorage.setItem('lastWorkoutDate', today);
            this.saveUserData(userData);
        }
        
        return userData;
    }

    getCurrentTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        });
        return timeString;
    }

    resetAllData() {
        localStorage.removeItem('userData');
        localStorage.removeItem('recentActivities');
        localStorage.removeItem('lastWorkoutDate');
        localStorage.removeItem('dailyChallenge');
        localStorage.removeItem('challengeCompleted');
        return { ...this.defaultUser };
    }

    getLevelInfo(xp) {
        if (xp >= 151) {
            return { level: 'Gold', color: '#f59e0b', nextLevel: null };
        } else if (xp >= 51) {
            return { level: 'Silver', color: '#6b7280', nextLevel: 151 };
        } else {
            return { level: 'Bronze', color: '#cd7f32', nextLevel: 51 };
        }
    }

    getProgressToNextLevel(xp) {
        const levelInfo = this.getLevelInfo(xp);
        if (!levelInfo.nextLevel) return 100;
        
        const currentLevelXP = levelInfo.level === 'Bronze' ? 0 : 51;
        const progress = ((xp - currentLevelXP) / (levelInfo.nextLevel - currentLevelXP)) * 100;
        return Math.min(Math.max(progress, 0), 100);
    }
}

// Initialize user manager
window.userManager = new UserManager();

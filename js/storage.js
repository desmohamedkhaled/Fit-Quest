// Local Storage Management
class StorageManager {
    constructor() {
        this.keys = {
            userData: 'userData',
            recentActivities: 'recentActivities',
            lastWorkoutDate: 'lastWorkoutDate',
            dailyChallenge: 'dailyChallenge',
            challengeCompleted: 'challengeCompleted',
            theme: 'theme',
            settings: 'settings'
        };
    }

    // Generic storage methods
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            return false;
        }
    }

    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return defaultValue;
        }
    }

    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from localStorage:', error);
            return false;
        }
    }

    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing localStorage:', error);
            return false;
        }
    }

    // Specific methods for app data
    saveUserData(userData) {
        return this.set(this.keys.userData, userData);
    }

    getUserData() {
        return this.get(this.keys.userData, {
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
        });
    }

    saveRecentActivity(activity) {
        const activities = this.getRecentActivities();
        activities.unshift(activity);
        
        // Keep only last 10 activities
        if (activities.length > 10) {
            activities.splice(10);
        }
        
        return this.set(this.keys.recentActivities, activities);
    }

    getRecentActivities() {
        return this.get(this.keys.recentActivities, []);
    }

    saveDailyChallenge(challenge) {
        return this.set(this.keys.dailyChallenge, challenge);
    }

    getDailyChallenge() {
        return this.get(this.keys.dailyChallenge, null);
    }

    markChallengeCompleted() {
        return this.set(this.keys.challengeCompleted, new Date().toDateString());
    }

    isChallengeCompleted() {
        const completed = this.get(this.keys.challengeCompleted);
        return completed === new Date().toDateString();
    }

    saveTheme(theme) {
        return this.set(this.keys.theme, theme);
    }

    getTheme() {
        return this.get(this.keys.theme, 'light');
    }

    saveSettings(settings) {
        return this.set(this.keys.settings, settings);
    }

    getSettings() {
        return this.get(this.keys.settings, {
            theme: 'light',
            notifications: true,
            sound: true,
            username: 'Fitness Warrior'
        });
    }

    // Utility methods
    isStorageAvailable() {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            return false;
        }
    }

    getStorageSize() {
        let total = 0;
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                total += localStorage[key].length + key.length;
            }
        }
        return total;
    }

    exportData() {
        const data = {
            userData: this.getUserData(),
            recentActivities: this.getRecentActivities(),
            settings: this.getSettings(),
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `fitquest-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    importData(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    
                    if (data.userData) this.saveUserData(data.userData);
                    if (data.recentActivities) this.set(this.keys.recentActivities, data.recentActivities);
                    if (data.settings) this.saveSettings(data.settings);
                    
                    resolve(true);
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = () => reject(new Error('Failed to read file'));
            reader.readAsText(file);
        });
    }
}

// Initialize storage manager
window.storageManager = new StorageManager();

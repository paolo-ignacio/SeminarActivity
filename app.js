class GuestbookApp {
    constructor() {
        this.storage = new GuestbookStorage();
        this.ui = new GuestbookUI('guest-list');
        this.init();
    }

    init() {
        const entries = this.storage.load();
        this.ui.renderEntries(entries);
    }

    validate(name, learn) {
        if (!name.trim() || !learn.trim()) {
            alert("Please fill in both fields!");
            return false;
        }
        return true;
    }

    addEntry() {
        const name = document.getElementById('nameInput').value;
        const learn = document.getElementById('learnInput').value;

        if (!this.validate(name, learn)) return;

        this.ui.renderEntry(name, learn);
        this.storage.addEntry(name, learn);
        this.ui.clearInputs();
    }
}

// Initialize app when DOM is ready
const app = new GuestbookApp();
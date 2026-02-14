class GuestbookStorage {
    constructor(key = 'guestbook_entries') {
        this.key = key;
    }

    load() {
        const savedData = localStorage.getItem(this.key);
        return savedData ? JSON.parse(savedData) : [];
    }

    save(entries) {
        localStorage.setItem(this.key, JSON.stringify(entries));
    }

    addEntry(name, learn) {
        const entries = this.load();
        entries.push({ name, learn });
        this.save(entries);
    }
}
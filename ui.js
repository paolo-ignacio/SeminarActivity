class GuestbookUI {
    constructor(listElementId) {
        this.list = document.getElementById(listElementId);
    }

    renderEntry(name, learn) {
        const li = document.createElement('li');
        li.className = 'guest-entry';
        li.innerHTML = `<div class="guest-info"><strong>${name}</strong><span>Learned: ${learn}</span></div>`;
        this.list.appendChild(li);
    }

    clearInputs() {
        document.getElementById('nameInput').value = '';
        document.getElementById('learnInput').value = '';
    }

    renderEntries(entries) {
        entries.forEach(entry => this.renderEntry(entry.name, entry.learn));
    }
}
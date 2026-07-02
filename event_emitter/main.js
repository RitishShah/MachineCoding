class EventEmitter {
    constructor() {
        this.events = {};
    }

    on(event, listener) {
        if(!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(listener);
    }

    emit(event, arg) {
        if(!this.events[event]) return;

        this.events[event].forEach(listener => listener(arg));
    }

    off(event, listener) {
        if(!this.events[event]) return;

        this.events[event] = this.events[event].filter( fn => fn !== listener);
    }
}

const emitter = new EventEmitter();
const output = document.getElementById("output");

function showMessage(name) {
    output.innerHTML += `<p>Hello, ${name}!</p>`;
}

document.getElementById("subscribe").addEventListener("click", () => {
    emitter.on("greet", showMessage);
    output.innerHTML += "<p>Subscribed to 'greet'</p>"
});

document.getElementById("emit").addEventListener("click", () => {
    emitter.emit("greet", "Jack");
})

document.getElementById("unsubscribe").addEventListener("click", () => {
    emitter.off("greet", showMessage);
    output.innerHTML += "<p>Unsubscribed from 'greet'.</p>";
})
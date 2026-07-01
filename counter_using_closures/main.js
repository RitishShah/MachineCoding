const counterFn = () => {
    let count = 0;
    return {
        increment() {
            count++;
            return count;
        },
        decrement() {
            count--;
            return count;
        }
    }
};

const counter = counterFn();

const counterValue = document.getElementById("counter");
const incrementButton = document.getElementById("add");
const decrementButton = document.getElementById("negate");

incrementButton.addEventListener("click", () => {
    counterValue.innerText = counter.increment();
});

decrementButton.addEventListener("click", () => {
    counterValue.innerText = counter.decrement();
});
//your JS code here. If required.
const text = document.getElementById("text");
const delay = document.getElementById("delay");
const btn = document.getElementById("btn");
const output = document.getElementById("output");

function wait(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

btn.addEventListener("click", async function () {
    const message = text.value;
    const delayTime = Number(delay.value);

    await wait(delayTime);

    output.textContent = message;
});
var color = "";
const buttons = document.querySelectorAll('button');

buttons.forEach((button) => {
    button.addEventListener('click', async (event) => {
        chooseColor(button.id);
    });
});

async function chooseColor(color) {
    await browser.storage.local.set({
        borderColor: color
    });
    console.log(color);
}
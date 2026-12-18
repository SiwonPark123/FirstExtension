const buttons = document.querySelectorAll('button');

buttons.forEach((button) => {
    button.addEventListener('click', async () => {
        await browser.storage.local.set({
            borderColor: button.id
        });
        console.log(button.id);
    });
});
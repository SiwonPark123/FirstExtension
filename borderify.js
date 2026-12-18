var chosenColor;

getColorStorage();

browser.storage.onChanged.addListener((changes) => {
    console.log("changed");
    if (changes.borderColor != undefined) {
        console.log(changes.borderColor.newValue);
        document.body.style.border = "5px solid " + changes.borderColor.newValue;
    }
});

async function getColorStorage() {
    chosenColor = await browser.storage.local.get(["borderColor"]);
}
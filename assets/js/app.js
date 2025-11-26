const dialog = document.querySelector("dialog");
const showDialog = document.querySelector("dialog + button");
const closeDialog = document.querySelector("dialog button");
function showModal() {
    dialog === null || dialog === void 0 ? void 0 : dialog.showModal();
}
function closeModal() {
    dialog === null || dialog === void 0 ? void 0 : dialog.close();
}
showDialog === null || showDialog === void 0 ? void 0 : showDialog.addEventListener("click", () => {
    console.log("Have You Clicked Me 🤔?");
    showModal();
});
closeDialog === null || closeDialog === void 0 ? void 0 : closeDialog.addEventListener("click", () => {
    console.log("Pls Don't close me!!!😫");
    closeModal();
});
export {};
//# sourceMappingURL=app.js.map
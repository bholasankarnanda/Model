const dialog = document.querySelector("dialog") as HTMLDialogElement | null;
const showDialog = document.querySelector(
  "dialog + button"
) as HTMLButtonElement | null;
const closeDialog = document.querySelector(
  "dialog button"
) as HTMLButtonElement | null;

function showModal(): void {
  dialog?.showModal();
}

function closeModal(): void {
  dialog?.close();
}

showDialog?.addEventListener("click", () => {
  console.log("Have You Clicked Me 🤔?");
  showModal();
});

closeDialog?.addEventListener("click", () => {
  console.log("Pls Don't close me!!!😫");
  closeModal();
});

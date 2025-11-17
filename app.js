"use strict";

const dialog = document.querySelector("dialog");
const showDialog = document.querySelector("dialog + button");
const closeDialog = document.querySelector("dialog  button");

function showModal() {
  dialog.showModal();
}

function closeModel() {
  dialog.close();
}

showDialog.addEventListener("click", () => {
  console.log("Have You Clicked Me 🤔?");
  showModal();
});

closeDialog.addEventListener("click", () => {
  console.log("Pls Don't close me!!!😫");
  closeModel();
});

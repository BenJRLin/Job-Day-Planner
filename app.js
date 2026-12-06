const Dialog = document.getElementById("entry-dialog")
const form = document.getElementById('entry-form');

//create an array to store the user input form the form
const jobEntries = [];

document.getElementById("add-btn").addEventListener("click", () => {
  form.reset();
  Dialog.showModal();
});

document.getElementById("cancel-btn").addEventListener("click", () => {
  Dialog.close();
});

form.addEventListener("submit", () => {
  const formData = Object.fromEntries(new FormData(form));

  //Transfer user input into jobEntries array
  jobEntries.push({
    title: formData.title,
    date: formData.date,
    time: formData.time,
    type: formData.type,
    notes: formData.notes
  });
  console.log(jobEntries);
});






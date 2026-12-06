const dialog = document.getElementById("entry-dialog")
const form = document.getElementById('entry-form');

//create an array to store the user input form the form
const jobEntries = [];

document.getElementById("add-btn").addEventListener("click", () => {
  form.reset();
  dialog.showModal();
});

document.getElementById("cancel-btn").addEventListener("click", () => {
  dialog.close();
});

  //Transfer user input into jobEntries array on submit. Then save in Local Storage.
form.addEventListener("submit", () => {
  const formData = Object.fromEntries(new FormData(form));

  jobEntries.push({
    id: crypto.randomUUID(),
    title: formData.title,
    date: formData.date,
    time: formData.time,
    type: formData.type,
    notes: formData.notes
  });

  localStorage.setItem('jobEntries', JSON.stringify(jobEntries));
});



//Generates the week label starting from Monday to Sunday. Updated week-label html element 
function generateWeekLabel(){
  const today = new Date();
  const diffToMon = (today.getDay() + 6 )% 7;

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - diffToMon);

  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);

  const weekLabel = new Intl.DateTimeFormat('en-NZ', {
    day: 'numeric',
    month: 'short'
  }).formatRange(startDate, endDate);

  document.getElementById("week-range").textContent = weekLabel;

};

//Generates the week label
generateWeekLabel();

//Generates the year label and updates html element
function generateYearLabel() {
  const today = new Date();
  const yearLabel = today.getFullYear();
  document.getElementById("week-year").textContent = yearLabel;
};

//Generates the year label
generateYearLabel();
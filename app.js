const dialog = document.getElementById("entry-dialog")
const form = document.getElementById('entry-form');

//Loads jobEntries from Local Storage into the jobEntries variable.
const jobEntries = JSON.parse(localStorage.getItem('jobEntries'));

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
function generateWeekAndYearLabel(){

  const startDate = new Date();
  const diffToMon = (startDate.getDay() + 6 )% 7;
  startDate.setDate(startDate.getDate() - diffToMon);

  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);

  const weekLabel = new Intl.DateTimeFormat('en-NZ', {
    day: 'numeric',
    month: 'short'
  }).formatRange(startDate, endDate);

  document.getElementById("week-range").textContent = weekLabel;

  const yearLabel = startDate.getFullYear();
  document.getElementById("week-year").textContent = yearLabel;

};

//Generates the week and yearlabel
generateWeekAndYearLabel();




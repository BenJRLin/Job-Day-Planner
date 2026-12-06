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

//Generates the week label starting from Monday to Sunday. Updated week-label html element 
function generateWeekLabel(){
  const today = new Date();
  const diffToMon = (today.getDay() + 6 )% 7;

  const startDate = new Date(today);
  startDate.setDate(today.getDate() - diffToMon);

  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);

  const weekLabel = new Intl.DateTimeFormat('en-NZ', {
    day: 'numeric',
    month: 'short'
  }).formatRange(startDate, endDate);

  document.getElementById("week-range").innerHTML = weekLabel;

};

//Generates the week label
generateWeekLabel();
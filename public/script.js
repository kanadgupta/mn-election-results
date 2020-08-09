// client-side js, loaded by index.html
// run by the browser each time the page is loaded

// define variables that reference elements on our page
const dreamsList = document.getElementById("dreams");
const dreamsForm = document.querySelector("form");


// listen for the form to be submitted and add a new dream when it is
dreamsForm.addEventListener("submit", event => {
  // stop our form submission from refreshing the page
  event.preventDefault();

  let newDream = dreamsForm.elements.dream.value;

  fetch(`/csv?url=${newDream}`)
    .then(response => response.json()) // parse the JSON from the server
    .then(response => console.log(response));

  // reset form
  dreamsForm.reset();
  dreamsForm.elements.dream.focus();
});

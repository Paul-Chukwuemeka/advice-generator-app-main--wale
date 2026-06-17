const adviceEl = document.querySelector(".advice");
const idEl = document.querySelector(".id");
const button = document.querySelector("button");

button.addEventListener("click", async () => {
  try {
      button.disabled = true
    button.innerHTML = "<img src='./Rolling.svg'/>";
    const res = await fetch("https://api.adviceslip.com/advice");
    const { slip } = await res.json();
    adviceEl.textContent = slip.advice;
    idEl.textContent = slip.id;
  } catch (error) {
    console.log(error);
  }
  finally{
      button.disabled = false
    button.innerHTML = "<img src='./images/icon-dice.svg'/>";
  }
});

// api - application programming interface
// it allows programs to communicate with one another

// types of request we can make

// get - get data from the api
//post - send data to the api
//put - replace
// patch - update
//delete - delete

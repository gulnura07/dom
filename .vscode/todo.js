let inputName = document.querySelector(".main1");
let btn = document.querySelector(".add");
let list = document.querySelector(".list");

let task = [];

function addTodo() {
  if (inputName.value.trim() === "") {
    alert(404);
  } else {
    let newTodo = {
      id: 1,
      name: inputName.value,
    };
    task.push(newTodo);
  }
  getTodo();
}

btn.addEventListener("click", () => {
  addTodo();
});

function getTodo(){
    list.innerHTML = "";
    task.forEach((el) => {
        list.innerHTML += `
    <div class="block">
        <div>
             <h2>${el.id}</h2>
        </div>

        <div>
             <h2>${el.name}</h2>
        </div>
    </div>
       
        `;

    })
}

let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click", function () {

    if (inp.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    let item = document.createElement("li");
    item.innerText = inp.value;

    let delbtn = document.createElement("button");
    delbtn.innerText = "delete";
    delbtn.classList.add("delete");

    item.appendChild(delbtn);
    ul.appendChild(item);

    
    item.addEventListener("click", function (e) {
        if (e.target.tagName !== "BUTTON") {
            item.classList.toggle("completed");
        }
    });

    inp.value = "";
});


ul.addEventListener("click", function (event) {
    if (event.target.nodeName === "BUTTON") {
        event.target.parentElement.remove();
        console.log("Deleted");
    }
});

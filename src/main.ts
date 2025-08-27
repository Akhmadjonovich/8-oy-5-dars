import './style.css'


import { getData } from './request'
import { updateUI } from './updateUI'

let input = document.getElementById("input") as HTMLInputElement
let schBtn = document.getElementById("schBtn") as HTMLButtonElement


function searchUser(event : Event) {
    event.preventDefault()

    let inputName = input.value.trim()

    if (inputName !== "") {
        getData("https://api.github.com/users/" + inputName)
        .then((data) => {
            updateUI(data)
        })
        .catch((error) => {
            console.log(error);
            
        })
    }
}

schBtn.addEventListener("click", searchUser)


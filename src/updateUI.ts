import type { User } from "./interfaces";

let name = document.getElementById("name")!
let userName = document.getElementById("userName")!
let joinedAt = document.getElementById("joinedAt")!
let repos = document.getElementById("repos") as HTMLParagraphElement
let location = document.getElementById("location")!
let followers = document.getElementById("followers") as HTMLParagraphElement
let bio = document.getElementById("bio")!
let company = document.getElementById("company")!
let blog = document.getElementById("blog")!

export let updateUI = (user: User) => {
    name.textContent = user.name
    userName.textContent = user.login
    joinedAt.textContent = user.created_at
    repos.textContent = String(user.public_repos)
    location.textContent = user.location
    followers.textContent = String(user.followers)
    bio.textContent = user.bio
    company.textContent = user.company
    blog.textContent = user.blog
   
}
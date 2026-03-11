
let tasks=[]
let goals=[]
let completed=0


function showPage(page){

document.querySelectorAll(".page").forEach(p=>{
p.classList.remove("active")
})

document.getElementById(page).classList.add("active")

updateDashboard()

}



function addTask(){

let input=document.getElementById("taskInput")
let task=input.value

if(task==="") return

tasks.push(task)

let li=document.createElement("li")

li.innerHTML=`
${task}
<button onclick="completeTask(this)">✔</button>
`

document.getElementById("taskList").appendChild(li)

input.value=""

updateDashboard()

}



function completeTask(btn){

btn.parentElement.remove()
completed++

updateDashboard()

}



function addGoal(){

let input=document.getElementById("goalInput")

let goal=input.value

if(goal==="") return

goals.push(goal)

let li=document.createElement("li")
li.textContent=goal

document.getElementById("goalList").appendChild(li)

input.value=""

updateDashboard()

}



function addSchedule(){

let input=document.getElementById("scheduleInput")

let text=input.value

if(text==="") return

let li=document.createElement("li")
li.textContent=text

document.getElementById("scheduleList").appendChild(li)

input.value=""

}



function updateDashboard(){

document.getElementById("totalTasks").innerText=tasks.length
document.getElementById("completedTasks").innerText=completed
document.getElementById("totalGoals").innerText=goals.length

}



function aiSuggestion(){

let suggestions=[
"Start your day with the hardest task.",
"Take a 5 minute break every hour.",
"Write tomorrow's goals tonight.",
"Focus on one task at a time.",
"Drink water and stay hydrated."
]

let random=suggestions[Math.floor(Math.random()*suggestions.length)]

document.getElementById("aiText").innerText=random

}
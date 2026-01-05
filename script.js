const Name="AI"

let role="Student"
let count=0
let userName=""

console.log(Name)
console.log(role)
console.log(count)

document.addEventListener("DOMContentLoaded", () => {
  const container=document.querySelector(".container")

  const card=document.createElement("section")
  card.className="card"

  const roleText=document.createElement("p")
  const countText=document.createElement("p")
  const nameText=document.createElement("p")

  const btn1=document.createElement("button")
  const btn2=document.createElement("button")

  btn1.innerText="Increase Count"
  btn2.innerText="Enter Name"

  alert("Welcome to "+Name)

  function increase() {
    const c=confirm("Do you want to increase count?")
    if (c) {
      count=count + 1
      role="Learner"
    }
    display()
  }

  function askName() {
    userName=prompt("Enter your name")
    if (userName==null||userName=="") {
      userName="Guest"
    }
    display()
  }

  const display = () => {
    roleText.innerText = "Role: "+role
    countText.innerText = "Count: "+count
    nameText.innerText = "Name: "+userName
  }

  function getValue(value) {
    return value
  }

  btn1.onclick = () => {
    increase()
    console.log(getValue(count))
  }

  btn2.onclick = () => {
    askName()
    console.log(getValue(userName))
  }

  card.appendChild(roleText)
  card.appendChild(countText)
  card.appendChild(nameText)
  card.appendChild(btn1)
  card.appendChild(btn2)

  container.appendChild(card)

  display()
})
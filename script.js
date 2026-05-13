const orderBtn = document.getElementById('orderBtn')
const statusList = document.getElementById('statusList')

orderBtn.addEventListener('click', () => {
    statusList.innerHTML += `
    <li>"🚀 Order Placed (Call Stack)"</li>
    `
 const newPromise =  new Promise ((resolve, reject) => {
    resolve()
 })
 .then(newPromise => {
    statusList.innerHTML += `
    <li>"💳 Payment Verified (Microtask Queue)"</li>
    `
  setTimeout ( () => {
       statusList.innerHTML += `
       <li>"👨‍🍳 Food is Ready (Callback Queue)"</li>
       `
  },3000)
 })
 
})
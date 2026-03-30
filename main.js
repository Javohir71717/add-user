let inp = document.getElementById('inp')
let btn = document.getElementById('btn')
let ul = document.getElementById('ul')
let err = document.getElementById('err')
let inp2 = document.getElementById('inp2')
let editForm = document.getElementById('editForm')
let inpEdit = document.getElementById('inpEdit')

let editId

let data = JSON.parse(localStorage.getItem('list')) ? JSON.parse(localStorage.getItem('list')) : []

showUser()



btn.addEventListener('click', ()=>{
    let val = inp.value.trim()
    let val2 = inp2.value.trim()

if(val.length == 0){
    err.textContent = 'Error...'
    setTimeout(()=>{
    err.textContent = ' '
},2500)

}else{
    data.push({ism: val, age: val2})


   localStorage.setItem('list', JSON.stringify(data))

   showUser()
  
}

})



function editItem(i){
    editForm.classList.remove('hidden')

    editId = i
}

editForm.addEventListener('submit',(e)=>{
        e.preventDefault()

    let valEdit = inpEdit.value.trim()
    data.splice(editId, 1, {ism: valEdit, age:20})
    localStorage.setItem('list', JSON.stringify(data))
    showUser()
})






function deletItem(i){
    let filterItem = data.filter((item, index)=>{
        return i  !== index
    })
    data = filterItem
    localStorage.setItem('list',JSON.stringify(data))
    showUser()
}



function  showUser(){

    ul.innerHTML = ''

  data.forEach((item, index)=>{

       ul.innerHTML += `<li>
       <span>${item.ism}</span>
       <span>${item.age}</span>
       <div>
       <span>15:25:23</span>
       <span><i class="fa-solid fa-pen" onclick = (editItem(${index}))></i></span>
       <span><i class="fa-solid fa-trash" onclick=(deletItem(${index}))></i></span>   
       </div>  
       </li>`
      
   })   
}


// let users = ['abror','Diana','Surayyo']

// users.splice(1, 2, 'Burxon')

// console.log(users);


// let users = [15, 30, 40, 50, 60]


// let user1 = users.filter((i)=>{
//    return i < 40
   
// })

// console.log(user1);



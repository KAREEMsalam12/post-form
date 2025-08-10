const form =document.getElementById("form-post") ;
const title =document.getElementById("title-in") ;
const about =document.getElementById("body-in") ;
const postArea =document.getElementById("posts-box") ;

let editMode = false;
let editPostElement = null;

form.addEventListener("submit" , function(event){

    event.preventDefault() ;

    const titleValue = title.value.trim() ;
    const aboutValue = about.value.trim() ;

    if(!titleValue || !aboutValue){
        alert("please fill all inputs") ;
        return ;
    }

     if (editMode && editPostElement) {
        editPostElement.querySelector("h3").textContent = titleValue;
        editPostElement.querySelector("p").textContent = aboutValue;

        editMode = false;
        editPostElement = null;
        title.value = "";
        about.value = "";
        return;
    }

    fetch("https://jsonplaceholder.typicode.com/posts" ,{
        method:'POST' ,
        headers:{"content-Type" : "application/json"} ,
        body:JSON.stringify({
            title:titleValue,
            body:aboutValue ,
            userId:1
        })
    })
    .then(response => response.json())
    .then(data => {
        const postDiv =document.createElement("div") ;
        postDiv.className ="style-post" ;
        postDiv.innerHTML =`
        <div class="style-content">
        <h3>${data.title}</h3>
        <p>${data.body}<p>
        </div>
        <div class ="style-new">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
        </div>
        ` ;

        postDiv.querySelector(".edit-btn").addEventListener("click" ,() =>{
            title.value =data.title ;
            about.value =data.body ;
            editMode = true ; 
            editPostElement = postDiv ;
        }) ;

        postDiv.querySelector(".delete-btn").addEventListener("click" ,() =>{
            postDiv.remove() ;
        }) ;

        postArea.appendChild(postDiv) ;

        
    })
    


});








    


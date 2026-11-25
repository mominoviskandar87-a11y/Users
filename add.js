import {users} from "../data.js";

const usersWrapperEl=document.querySelector(".users-container");
const modalEl=document.querySelector(`.modal-overlay`)
const btnEl=document.querySelector(`.add-user`)
const closeBtnEl=document.querySelector(`.modal__close`)
// const modallEl=document.querySelector(`.modal-section`)
const formEl=document.querySelector(`#addUserForm`)



btnEl.addEventListener(`click`,()=>{

  modalEl.classList.remove(`hidden`)
});

closeBtnEl.addEventListener(`click`, ()=>{
  modalEl.classList.add(`hidden`)
});

// modallEl.addEventListener(`click`, ()=>{
//    modalEl.classList.remove(`hidden`)
// })

formEl.addEventListener(`submit`, (e)=>{
  e.preventDefault();
  let formData=new FormData(e.target);

  let userData={
    name: formData.get("name"),
    email: formData.get(`email`),
    role:formData.get(`role`),
    isActive:formData.get(`isActive`)? true: false

  }

  console.log(userData);
  
})

document.addEventListener(`keydown`, (e)=>{
  if(e.key===`Escape`){
    modalEl.classList.add(`hidden`)
  }
})
function updateUi(arr){
    arr.forEach((item)=> {
        let {id, name, email, role, isActive}=item;
        usersWrapperEl.innerHTML += `
        <div class="user-card">
            <div class="user-card__header">
              <div class="user-card__avatar">AV</div>
              <div class="user-card__info">
                <h3 class="user-card__name">${name}</h3>
                <p class="user-card__email">${email}</p>
              </div>
            </div>

            <div class="user-card__footer">
              <span class="user-card__role">${role}</span>
              <span class="user-card__status user-card__status--active"
                >${isActive?"faol" : "no falol"}</span
              >
            </div>
          </div>`
    });
}

updateUi(users);
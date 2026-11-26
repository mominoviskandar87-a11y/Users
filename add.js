import {users} from "./data.js";


const usersWrapperEl=document.querySelector(".users-container");
const modalEl=document.querySelector(`.modal-overlay`)
const btnEl=document.querySelector(`.add-user`)
const closeBtnEl=document.querySelector(`.modal__close`)
const formEl=document.querySelector(`#addUserForm`)





// btnEl.addEventListener(`click`,()=>{
//   modalEl.classList.remove(`hidden`)
// });

// closeBtnEl.addEventListener(`click`,()=>{
//   modalEl.classList.add(`hidden`)
// })

function closeModal() {
  modalEl.classList.remove("is-open");
  modalEl.setAttribute("aria-hidden", "true");
}

btnEl.addEventListener("click", () => {
  modalEl.classList.add("is-open");
  modalEl.setAttribute("aria-hidden", "false");
});

closeBtnEl.addEventListener("click", closeModal);

modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});


formEl.addEventListener(`submit`, (e)=>{
  e.preventDefault();
  let formData=new FormData(e.target);
  let userData={
    id: users.length==0? 1: users.at(-1).id+1,
    name: formData.get("name"),
    email: formData.get(`email`),
    role:formData.get(`role`),
    isActive:formData.get(`isActive`)? true: false
  }
  users.push(userData);
  console.log(users);
  updateUi(users)
  e.target.reset();
  closeModal();
  // console.log(userData);  
})


function updateUi(arr){
  usersWrapperEl.innerHTML="";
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





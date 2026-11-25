import {users} from "./data.js";
// import { students} from "./data.js";
// console.log();


const usersWrapperEl=document.querySelector(".users-container");
const modalEl=document.querySelector(`.modal-overlay`)
const btnEl=document.querySelector(`.add-user`)
const closeBtnEl=document.querySelector(`.modal__close`)
// const modallEl=document.querySelector(`.modal-section`)
const formEl=document.querySelector(`#addUserForm`)


// const studentsWrapperEl=document.querySelector(`.students-wrapper`)
// console.log(studentsWrapperEl);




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




// function updateUi(arr){
//   // studentsWrapperEl

//   arr.forEach(item=>{
//     studentsWrapperEl.innerHTML+= `
//     <div class="student-card">
//   <div class="student-card__header">
//     <div class="student-card__avatar">NA</div>
//     <div>
//       <h3 class="student-card__name">Nilufar Azimova</h3>
//       <span class="student-card__id">ID: 102</span>
//     </div>
//   </div>

//   <ul class="student-card__info">
//     <li><span>Yosh</span><strong>19</strong></li>
//     <li><span>Kurs</span><strong>UI/UX Design</strong></li>
//     <li><span>Baho</span><strong>88</strong></li>
//   </ul>

//   <div class="student-card__progress">
//     <div class="student-card__progress-bar" style="width: 88%"></div>
//   </div>

//   <span class="student-card__status student-card__status--no">
//     O'qishni tugatmagan
//   </span>
// </div>
    
//     `
//   })
// }

// updateUi(students)
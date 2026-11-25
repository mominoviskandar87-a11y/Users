import { students} from "./data.js";



const studentsWrapperEl=document.querySelector(`.students-container`)



function updateUi(arr){
  // studentsWrapperEl

  arr.forEach(item=>{
    let {id, fullName, age, course, grade, isGraduated}=item;
    studentsWrapperEl.innerHTML+= `
    <div class="student-card">
           <div class="student-card__header">
                <div class="student-card__avatar">NA</div>
                 <div>
                    <h3 class="student-card__name">${fullName}</h3>
                    <span class="student-card__id">${id}</span>
                </div>
            </div>

               <ul class="student-card__info">
          <li><span>Yosh</span><strong>${age}</strong></li>
         <li><span>Kurs</span><strong>${course}</strong></li>
           <li><span>Baho</span><strong>${grade}</strong></li>
         </ul>

        <div class="student-card__progress">
        <div class="student-card__progress-bar" style="width: 88%"></div>
  </div>

  <span class="student-card__status student-card__status--no">${isGraduated? `Tugatgan`: `Tugatmagan`}</span>
    </div>    
    `
  })
}

updateUi(students)
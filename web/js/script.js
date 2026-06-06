let currentUser =

    localStorage.getItem(
        "focusflowUser"
    ) || "guest";
let isBreak = false;

let timerStarted = false;

let completedSessions = 0;

let studyHours = 0;

let timerInterval;
let isMuted =

    localStorage.getItem(
        "focusflowMute"
    ) === "true";

function getKey(key){

    return currentUser + "_" + key;
}
let focusMinutes =

    parseInt(
        localStorage.getItem(
            getKey("focus_minutes")
        )
    ) || 25;

let breakMinutes =

    parseInt(
        localStorage.getItem(
            getKey("break_minutes")
        )
    ) || 5;

let time = focusMinutes * 60;

function startTimer(){

if(!timerStarted){

    focusMinutes =

        parseInt(
            document.getElementById(
                "focusTime"
            ).value
        ) || 25;

    breakMinutes =

        parseInt(
            document.getElementById(
                "breakTime"
            ).value
        ) || 5;

    localStorage.setItem(
        getKey("focus_minutes"),
        focusMinutes
    );

    localStorage.setItem(
        getKey("break_minutes"),
        breakMinutes
    );

    time = focusMinutes * 60;
}

    if(timerStarted){

        return;
    }

    timerStarted = true;

    const timer =
        document.getElementById("timer");
timer.classList.add(
    "focus-active"
);

    timerInterval = setInterval(() => {

        let minutes =
            Math.floor(time / 60);

        let seconds =
            time % 60;

        seconds =
            seconds < 10
            ? "0" + seconds
            : seconds;

        timer.innerHTML =
            `${minutes}:${seconds}`;

        if(time > 0){

            time--;

        }else{
            document.getElementById(
            "alarmSound"
            ).play();

            completedSessions++;
            savePomodoroSession(
"Focus",
focusMinutes
);

            addStudyHistory();

            studyHours++;

            document.getElementById(
                "sessionCount"
            ).innerHTML =

            "Completed Sessions: "
            + completedSessions;

            document.getElementById(
                "studyHours"
            ).innerHTML =

            studyHours + " Hours";

            clearInterval(timerInterval);

            timerStarted = false;

            if(!isBreak){

                isBreak = true;

                time = breakMinutes * 60;
                document.getElementById(
    "sessionStatus"
).innerHTML =

    "🔵 Break Time";

                alert("Break Time Started!");
                savePomodoroSession(
"Break",
breakMinutes
);

                startTimer();

            }else{

                isBreak = false;

                time = focusMinutes * 60;
                document.getElementById(
    "sessionStatus"
).innerHTML =

    "🟢 Focus Time";

                alert(
                    "Focus Session Started Again!"
                );
            }
        }

    },1000);
}



function startFocusMode(){

    document.getElementById(
        "focusMessage"
    ).innerHTML =

    "Focus Mode Activated 🎧";
}



function increaseScore(){

    document.getElementById(
        "scoreValue"
    ).innerHTML = "90%";
}



function saveNotes(){

    let notes =
        document.getElementById(
            "notesBox"
        ).value;

localStorage.setItem(
    getKey("notes"),
    notes
);

    document.getElementById(
        "saveMessage"
    ).innerHTML =

    "Notes Saved Successfully";
}



function toggleTheme(){

    document.body.classList
        .toggle("light-mode");

    let enabled =

        document.body.classList
        .contains("light-mode");

    localStorage.setItem(

        "darkMode",

        enabled
    );
}



function addSubject(){

    let input =
        document.getElementById(
            "subjectInput"
        );

    let subject =
        input.value.trim();

    if(subject === ""){

        return;
    }

    let subjects =
        JSON.parse(
            localStorage.getItem(
            currentUser + "_subjects",
            )
        ) || [];

    subjects.push(subject);

    localStorage.setItem(

    currentUser + "_subjects",

        JSON.stringify(subjects)
    );

    renderSubjects();
    renderSubjectProgress();

    input.value = "";
}



function renderSubjects(){

    fetch("subject")

    .then(r=>r.text())

    .then(data=>{

        let subjects =

        data.split("\n")
            .filter(x=>x.trim());

        let list =

        document.getElementById(
            "subjectList"
        );

        if(!list){

            return;
        }

        list.innerHTML = "";

        subjects.forEach(function(subject){

let card = document.createElement("div");

card.className = "subject-card";

card.innerHTML = subject;

card.onclick = function(){

    openSubjectNotes(subject);

};

list.appendChild(card);
        });

    })

    .catch(
        e=>console.log(e)
    );
}



function searchSubject(){

    let input =
        document.getElementById(
            "searchInput"
        ).value.toLowerCase();

    let items =
        document.querySelectorAll(
            "#subjectList li"
        );

    items.forEach(function(item){

        let text =
            item.textContent.toLowerCase();

        if(text.includes(input)){

            item.style.display =
                "block";

        }else{

            item.style.display =
                "none";
        }
    });

    let progressItems =
        document.querySelectorAll(
            "#subjectProgressList .subject-box"
        );

    progressItems.forEach(function(item){

        let text =
            item.textContent.toLowerCase();

        if(text.includes(input)){

            item.style.display =
                "block";

        }else{

            item.style.display =
                "none";
        }
    });
}




renderSubjects();
renderSubjectProgress();

let savedNotes =

    localStorage.getItem(
        getKey("notes")
    );

if(savedNotes){

    document.getElementById(
        "notesBox"
    ).value = savedNotes;
}

function updateClock(){

    let liveClock =

        document.getElementById(
            "liveClock"
        );

    if(!liveClock){

        return;
    }

    let now =
        new Date();

    let time =
        now.toLocaleTimeString();

    let date =
        now.toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );

    let day =

        now.toLocaleDateString(
            "en-IN",
            {
                weekday: "long"
            }
        );

    document.getElementById(
        "liveClock"
    ).innerHTML = time;

    document.getElementById(
        "liveDate"
    ).innerHTML = date;

    document.getElementById(
        "liveDay"
    ).innerHTML = day;

    document.getElementById(
        "indiaTime"
    ).innerHTML =

        new Date().toLocaleTimeString(
            "en-IN",
            {
                timeZone:
                "Asia/Kolkata",

                hour: "2-digit",

                minute: "2-digit"
            }
        );

    document.getElementById(
        "newyorkTime"
    ).innerHTML =

        new Date().toLocaleTimeString(
            "en-US",
            {
                timeZone:
                "America/New_York",

                hour: "2-digit",

                minute: "2-digit"
            }
        );

    document.getElementById(
        "londonTime"
    ).innerHTML =

        new Date().toLocaleTimeString(
            "en-GB",
            {
                timeZone:
                "Europe/London",

                hour: "2-digit",

                minute: "2-digit"
            }
        );

    document.getElementById(
        "tokyoTime"
    ).innerHTML =

        new Date().toLocaleTimeString(
            "en-JP",
            {
                timeZone:
                "Asia/Tokyo",

                hour: "2-digit",

                minute: "2-digit"
            }
        );

    document.getElementById(
        "sydneyTime"
    ).innerHTML =

        new Date().toLocaleTimeString(
            "en-AU",
            {
                timeZone:
                "Australia/Sydney",

                hour: "2-digit",

                minute: "2-digit"
            }
        );
}


setInterval(updateClock, 1000);

updateClock();
let quotes = [

    "Stay consistent and trust the process.",

    "Success comes from daily discipline.",

    "Small progress is still progress.",

    "Focus on goals, not distractions.",

    "Push yourself every single day.",

    "Dream big and work hard."
];

function changeQuote(){

    let quoteElement =

        document.getElementById(
            "quoteText"
        );

    if(!quoteElement){

        return;
    }

    let random =
        Math.floor(
            Math.random() * quotes.length
        );

    quoteElement.innerHTML =

        quotes[random];
}

changeQuote();

function updateGreeting(){

    let hour =
        new Date().getHours();

    let greeting = "";

    if(hour < 12){

        greeting =
            "🌅 Good Morning";

    }else if(hour < 18){

        greeting =
            "🌤 Good Afternoon";

    }else{

        greeting =
            "🌙 Good Evening";
    }

    let profileName =

        document.getElementById(
            "profileName"
        );

    if(profileName){

        document.getElementById(
            "welcomeUser"
        ).innerHTML =

            `${greeting},
             ${profileName.innerText}`;
    }
}

updateGreeting();


function resetTimer(){

    clearInterval(timerInterval);

    timerStarted = false;

    time = focusMinutes * 60;

    document.getElementById(
        "timer"
    ).innerHTML =

        focusMinutes + ":00";

    document.getElementById(
        "timer"
    ).classList.remove(
        "focus-active"
    );

    document.getElementById(
        "sessionStatus"
    ).innerHTML =

        "🟢 Focus Time";
}

function addStudyHistory(){

    let historyBody =
        document.getElementById(
            "historyBody"
        );

    let row =
        document.createElement("tr");

    row.innerHTML = `

        <td>Focus Session</td>

        <td>25 Min</td>

        <td>
            ${new Date().toLocaleDateString()}
        </td>
    `;

    historyBody.prepend(row);
}

function renderSubjectProgress(){

fetch(

"subject"

)

.then(
r=>r.text()
)

.then(

data=>{

let subjects =

data
.split("\n")
.filter(
x=>x.trim()
);

let progressList =

document.getElementById(
"subjectProgressList"
);

if(!progressList){

return;

}

progressList.innerHTML="";

subjects.forEach(

function(subject){

progressList.innerHTML += `

<div class="subject-box">

<div class="d-flex justify-content-between">

<span>${subject}</span>

<span id="progressText-${subject}">
0%
</span>

</div>

<div class="progress">

<div

class="progress-bar"

id="progressBar-${subject}"

style="width:0%">

</div>

</div>

<button

class="btn add-btn mt-2"

onclick="increaseProgress('${subject}')">

Increase Progress

</button>

</div>

`;

}

);

loadSubjectProgress();

}

);

}

function increaseProgress(subject){

let text =

document.getElementById(
`progressText-${subject}`
);

let current =

parseInt(
text.innerHTML
) || 0;

let newProgress =

Math.min(
100,
current + 10
);

fetch(

"progress",

{

method:"POST",

headers:{

"Content-Type":

"application/x-www-form-urlencoded"

},

body:

"subject="+
encodeURIComponent(subject)

+

"&progress="+
newProgress

}

)

.then(
r=>r.text()
)

.then(

data=>{

if(
data==="saved"
){

loadSubjectProgress();

}

}

)

.catch(
e=>console.log(e)
);

}
function loadSubjectProgress(){

fetch(

"progress"

)

.then(
r=>r.json()
)

.then(

data=>{

data.forEach(

item=>{

let bar =

document.getElementById(
`progressBar-${item.subject}`
);

let text =

document.getElementById(
`progressText-${item.subject}`
);

if(
bar
&&
text
){

bar.style.width =

item.progress + "%";

text.innerHTML =

item.progress + "%";

}

}

);

}

)

.catch(
e=>console.log(e)
);

}

function resetData(){

    localStorage.removeItem(
        getKey("notes")
    );

    localStorage.removeItem(
        getKey("subjects")
    );

    localStorage.removeItem(
        getKey("tracker_history")
    );

    localStorage.removeItem(
        getKey("current_tracker")
    );

    localStorage.removeItem(
        getKey("streak")
    );

    localStorage.removeItem(
        getKey("next_targets")
    );

    localStorage.removeItem(
        getKey("notes_data")
    );

    localStorage.removeItem(
        getKey("profileImage")
    );

    localStorage.removeItem(
        getKey("mainSubjects")
    );

    localStorage.removeItem(
        getKey("userCourse")
    );

    localStorage.removeItem(
        getKey("userYear")
    );

    localStorage.removeItem(
        getKey("user_id")
    );

    alert(
        "Your Data Reset Successfully!"
    );

    location.reload();
}

function downloadNotes(){

    let notes =
        document.getElementById(
            "notesBox"
        ).value;

    let blob =
        new Blob(
            [notes],
            { type: "text/plain" }
        );

    let link =
        document.createElement("a");

    link.href =
        URL.createObjectURL(blob);

    link.download =
        "FocusFlow_Notes.txt";

    link.click();
}

let motivationMessages = [

    "Stay focused and never give up!",

    "Small progress is still progress!",

    "Consistency beats motivation!",

    "Your future depends on today!",

    "Push yourself every single day!"
];

function showMotivation(){

    let random =

        Math.floor(
            Math.random() *
            motivationMessages.length
        );

    alert(
        motivationMessages[random]
    );
}

function uploadImage(){

    let file =
        document.getElementById(
            "imageInput"
        ).files[0];

    let reader =
        new FileReader();

    reader.onload = function(e){

        let imageData =
            e.target.result;

        localStorage.setItem(
            getKey("profileImage"),
            imageData
        );

let profileImage =

    document.getElementById(
        "sidebarProfileImage"
    );

if(profileImage){

    profileImage.src =
        imageData;
}
    };

    reader.readAsDataURL(file);
}

function openProfile(){

    document.getElementById(
        "profilePopup"
    ).style.display = "block";
}

function closeProfile(){

    document.getElementById(
        "profilePopup"
    ).style.display = "none";
}


function toggleSubjects(){

    let subjectBox =
        document.getElementById(
            "subjectInputs"
        );

    if(subjectBox.style.display === "none"){

        subjectBox.style.display = "block";

    }else{

        subjectBox.style.display = "none";
    }
}

function saveSubjects(){

    let subjects = [

        document.getElementById(
            "subject1"
        ).value,

        document.getElementById(
            "subject2"
        ).value,

        document.getElementById(
            "subject3"
        ).value,

        document.getElementById(
            "subject4"
        ).value,

        document.getElementById(
            "subject5"
        ).value
    ];

    localStorage.setItem(
    getKey("mainSubjects"),
        JSON.stringify(subjects)
    );

    renderProfileSubjects();
}

function renderProfileSubjects(){

    let subjects =
        JSON.parse(
            localStorage.getItem(
                getKey("mainSubjects")
            )
        ) || [];

    let html = "";

    subjects.forEach(function(sub){

        if(sub.trim() !== ""){

            html +=
            `<p class="subject-pill">

                ${sub}

            </p>`;
        }
    });

   let savedSubjects =
    document.getElementById(
        "savedSubjects"
    );

if(savedSubjects){

    savedSubjects.innerHTML =
        html;
}
}

function generateUserId(){

    let savedId =
        localStorage.getItem(
            getKey("user_id")
        );

    if(savedId){

        document.getElementById(
            "userId"
        ).innerHTML =

        "User ID : " + savedId;

        return;
    }

    let newId =

        "FF" +

        Math.floor(
            1000 + Math.random() * 9000
        );

    localStorage.setItem(
        getKey("user_id"),
        newId
    );

    document.getElementById(
        "userId"
    ).innerHTML =

    "User ID : " + newId;
}

generateUserId();
let savedProfile =

    localStorage.getItem(
        getKey("profileImage")
    );

if(savedProfile){

    let profileImage =

        document.getElementById(
            "sidebarProfileImage"
        );

    if(profileImage){

        profileImage.src =
            savedProfile;
    }
}

function saveCourse(){

    let course =

        document.getElementById(
            "courseInput"
        ).value;

    localStorage.setItem(
        getKey("userCourse"),
        course
    );

    document.getElementById(
        "userCourse"
    ).innerHTML =

        course;
}

function openAcademicPopup(){

    document.getElementById(
        "academicPopup"
    ).style.display = "block";
}

function closeAcademicPopup(){

    document.getElementById(
        "academicPopup"
    ).style.display = "none";
}

function saveAcademicInfo(){

let courseInput =

document.getElementById(
"courseInput"
);

let yearInput =

document.getElementById(
"yearInput"
);

if(
!courseInput
||
!yearInput
){

alert(
"courseInput or yearInput not found"
);

return;

}

let course =
courseInput.value.trim();

let year =
yearInput.value.trim();

if(
course===""
||
year===""
){

alert(
"Fill all fields"
);

return;

}

fetch(

"profile",

{

method:"POST",

headers:{

"Content-Type":
"application/x-www-form-urlencoded"

},

body:

"course="+
encodeURIComponent(course)

+

"&year="+
encodeURIComponent(year)

}

)

.then(
r=>r.text()
)

.then(

data=>{

console.log(data);

if(
data.trim()==="saved"
){

let c =

document.getElementById(
"userCourse"
);

let y =

document.getElementById(
"userYear"
);

if(c){

c.innerHTML =
course;

}

if(y){

y.innerHTML =
year;

}

alert(
"Academic Info Saved"
);

closeAcademicPopup();

}

else{

alert(
"Server Response: "+data
);

}

}

)

.catch(

e=>{

console.log(e);

alert(
"Save failed"
);

}

);

}
function loadAcademicInfo(){

fetch(

"profile"

)

.then(
r=>r.text()
)

.then(

data=>{

if(
!data
||
data.trim()===""
||
data==="{}"
){

return;

}

let profile =

JSON.parse(
data
);

if(
profile.course
){

document.getElementById(
"userCourse"
).innerHTML=
profile.course;

}

if(
profile.year
){

document.getElementById(
"userYear"
).innerHTML=
profile.year;

}

}

)

.catch(
()=>{}
);

}

loadAcademicInfo();

function openSubjectPopup(){

    document.getElementById(
        "subjectPopup"
    ).style.display = "block";

    renderPopupSubjects();
}

function closeSubjectPopup(){

    document.getElementById(
        "subjectPopup"
    ).style.display = "none";
}

function addNewSubject(){

let input =

document.getElementById(
"newSubjectInput"
);

let subject =

input.value.trim();

if(subject===""){

return;

}

fetch(

"subject",

{

method:"POST",

headers:{

"Content-Type":

"application/x-www-form-urlencoded"

},

body:

"subject="+
encodeURIComponent(
subject
)

}

)

.then(

r=>r.text()

)

.then(

data=>{

if(data==="saved"){

    input.value="";

    renderPopupSubjects();

    renderSubjects();

    renderSubjectProgress();

}

}

);

}

function renderPopupSubjects(){

fetch(

"subject"

)

.then(
r=>r.text()
)

.then(

data=>{

let container =

document.getElementById(
"subjectContainer"
);

if(!container){

return;

}

container.innerHTML="";

let subjects =

data
.split("\n")
.filter(
x=>x.trim()
);

subjects.forEach(

subject=>{

container.innerHTML += `

<div
class="subject-card mt-2"

onclick="openSubjectNotes('${subject}')">

${subject}

</div>

`;

}

);

}

);

}

function removeSubject(index){

    let subjects =
        JSON.parse(
            localStorage.getItem(
                getKey("subjects")
            )
        ) || [];

    subjects.splice(index, 1);

    localStorage.setItem(

        getKey("subjects"),

        JSON.stringify(subjects)
    );

    renderPopupSubjects();
}
let currentSubject = "";

function openSubjectNotes(subject){

    currentSubject = subject;

    document.getElementById(
        "subjectNotesPopup"
    ).style.display = "block";
    document.getElementById(
    "subjectNotesPopup"
).classList.add(
    "active-popup"
);

    document.getElementById(
        "notesSubjectTitle"
    ).innerHTML = subject;

    renderSubjectNotes();
    closeAddNotesPopup();
}

function closeSubjectNotes(){

    let popup =

        document.getElementById(
            "subjectNotesPopup"
        );

    popup.style.display = "none";

    popup.classList.remove(
        "active-popup"
    );
}

function openAddNotesPopup(){

    document.getElementById(
        "addNotesPopup"
    ).style.display = "block";
}

function closeAddNotesPopup(){

    document.getElementById(
        "addNotesPopup"
    ).style.display = "none";
}

function saveSubjectNote(){

let topic =

document.getElementById(
"noteTopicInput"
).value;

let content =

document.getElementById(
"noteContentInput"
).value;

if(
topic.trim()===""
||

content.trim()===""
){

return;

}

fetch(

"notes",

{

method:"POST",

headers:{

"Content-Type":

"application/x-www-form-urlencoded"

},

body:

"subject=" +

encodeURIComponent(
currentSubject
)

+

"&topic=" +

encodeURIComponent(
topic
)

+

"&content=" +

encodeURIComponent(
content
)

}

)

.then(
r=>r.text()
)

.then(

data=>{

if(
data==="saved"
){

alert(
"Notes Saved"
);

closeAddNotesPopup();

}

}

);

}

let loadedNotes=[];

function renderSubjectNotes(){

fetch(

"notes?subject="+
encodeURIComponent(
currentSubject
)

)

.then(
r=>r.json()
)

.then(

notes=>{

loadedNotes =
notes;

let container =

document.getElementById(
"subjectNotesList"
);

container.innerHTML="";

notes.forEach(

function(note,index){

container.innerHTML += `

<div
class="note-row">

<div
class="note-topic"

onclick="openFullNote(${index})">

${note.topic}

</div>

<button

class="delete-note-btn"

onclick="deleteSubjectNote(${index});event.stopPropagation();">

✕

</button>

</div>

`;

}

);

}

);

}

function deleteSubjectNote(index){

let note =

loadedNotes[index];

fetch(

"deleteNote",

{

method:"POST",

headers:{

"Content-Type":

"application/x-www-form-urlencoded"

},

body:

"subject="+
encodeURIComponent(
currentSubject
)

+

"&topic="+

encodeURIComponent(
note.topic
)

}

)

.then(
r=>r.text()
)

.then(

data=>{

if(
data==="deleted"
){

renderSubjectNotes();

}

}

);

}

function openFullNote(index){

let note =

loadedNotes[index];

closeSubjectNotes();

document.getElementById(
"viewNotePopup"
).style.display="flex";

document.getElementById(
"viewNoteTitle"
).innerHTML=

note.topic;

document.getElementById(
"viewNoteContent"
).innerHTML=

note.content;

}

function closeViewNote(){

    document.getElementById(
        "viewNotePopup"
    ).style.display = "none";
}


function openDailyTracker(){

    document.getElementById(
        "dailyTrackerPopup"
    ).style.display = "block";

    renderDailyTargets();
}

function closeDailyTracker(){

    document.getElementById(
        "dailyTrackerPopup"
    ).style.display = "none";
}

function addDailyTarget(){

    let input =

        document.getElementById(
            "dailyTargetInput"
        );

    let value =
        input.value.trim();

    if(value === ""){

        return;
    }

    dailyTargets.push({

        text: value,

        completed: false
    });

    input.value = "";

    renderDailyTargets();
}

function renderDailyTargets(){

    let container =

        document.getElementById(
            "dailyTargetList"
        );

    container.innerHTML = "";

    dailyTargets.forEach(function(target, index){

     container.innerHTML += `

<div class="tracker-task-card
            ${
                target.completed
                ? 'completed-task'
                : ''
            }">

    <div class="tracker-task-left">

        <input type="checkbox"

            onchange="toggleDailyTarget(${index})"

            ${target.completed ? 'checked' : ''}>

        <span>

            ${target.text}

        </span>

    </div>

</div>
`; 
    });
    let completed =

    dailyTargets.filter(function(target){

        return target.completed;
    }).length;

let total =
    dailyTargets.length;

let productivity =

    total > 0
    ? Math.floor(
        (completed / total) * 100
    )
    : 0;

let goalCounter =

    document.getElementById(
        "goalCounter"
    );

if(goalCounter){

    goalCounter.innerHTML =

        `${completed}/${total} Completed`;
}

let productivityElement =

    document.getElementById(
        "productivityScore"
    );

if(productivityElement){

    productivityElement.innerHTML =

        productivity + "%";
}
}

function toggleDailyTarget(index){

    dailyTargets[index].completed =

        !dailyTargets[index].completed;

    renderDailyTargets();
}

function saveDailyTracker(){

let notes =

document.getElementById(
"dailyNotesInput"
).value;

let reason =

document.getElementById(
"dailyReason"
).value;

let targetsText =

JSON.stringify(
dailyTargets
);

fetch(

"tracker",

{

method:"POST",

headers:{

"Content-Type":

"application/x-www-form-urlencoded"

},

body:

"notes="+
encodeURIComponent(
notes
)

+

"&targets="+
encodeURIComponent(
targetsText
)

+

"&reason="+
encodeURIComponent(
reason
)

}

)

.then(
r=>r.text()
)

.then(

data=>{

if(
data==="saved"
){

alert(
"Day Saved Successfully"
);
document.getElementById(
"todayNotesPreview"
).innerHTML =
notes;

document.getElementById(
"todayReasonPreview"
).innerHTML =
reason;

let dashboardTargets =

document.getElementById(
"dashboardTodayTargets"
);

dashboardTargets.innerHTML="";

dailyTargets.forEach(

target=>{

dashboardTargets.innerHTML += `

<div class="text-white mt-2">

${target.completed ? "☑" : "☐"} ${target.text}

</div>

`;

}

);
let completedCount =

dailyTargets.filter(function(target){

    return target.completed;

}).length;

fetch(

"streak",

{

method:"POST",

headers:{

"Content-Type":
"application/x-www-form-urlencoded"

},

body:

"streak=" +

(
completedCount > 0
? 1
: 0
)

}

)

.then(
r=>r.text()
)

.then(

data=>{

loadStreak();

}

)

.catch(
e=>console.log(e)
);
loadStreak();
loadTrackerData();

}

else{

alert(
"Save Failed"
);

}

}

)

.catch(

e=>{

console.log(e);

alert(
"Server Error"
);

}

);

}

function openTrackerHistory(){

document.getElementById(
"trackerHistoryPopup"
).style.display="flex";

fetch(

"tracker"

)

.then(
r=>r.json()
)

.then(

data=>{

let container =

document.getElementById(
"trackerHistoryList"
);

container.innerHTML="";

if(
data.length===0
){

container.innerHTML=

"<p>No History Found</p>";

return;

}

data.forEach(

(entry,index)=>{

let targets =

JSON.parse(
entry.targets
);

let targetHTML="";

targets.forEach(

t=>{

targetHTML += `

<div>

${t.completed ? "☑" : "☐"}

${t.text}

</div>

`;

}

);

container.innerHTML += `

<div class="history-card">

<div class="history-top">

<h4>

📅 ${entry.date}

</h4>

<button

class="delete-history-btn"

onclick="deleteTrackerEntry('${entry.id}')">

✕

</button>

</div>

<p>

<b>Notes:</b>

${entry.notes}

</p>

<p>

<b>Reason:</b>

${entry.reason}

</p>

<div class="mt-2">

<b>Targets:</b>

${targetHTML}

</div>

</div>

`;

}

);

}

)

.catch(
e=>console.log(e)
);

}
function deleteTrackerEntry(id){

fetch(

"deleteTracker",

{

method:"POST",

headers:{

"Content-Type":

"application/x-www-form-urlencoded"

},

body:

"id="+id

}

)

.then(
r=>r.text()
)

.then(

data=>{

if(
data==="deleted"
){

openTrackerHistory();

}

}

);

}

function closeTrackerHistory(){

    document.getElementById(
        "trackerHistoryPopup"
    ).style.display = "none";
}

function renderTrackerHistory(){

    let history =
        JSON.parse(
            localStorage.getItem(
                getKey("tracker_history")
            )
        ) || [];

    let container =

        document.getElementById(
            "trackerHistoryList"
        );

    container.innerHTML = "";

    history.reverse().forEach(function(day){

        let html = `

        <div class="history-card mt-4">

            <h4>${day.date}</h4>
        `;

        day.targets.forEach(function(target){

            html += `

            <p class="${
                target.completed
                ? 'text-success'
                : 'text-danger'
            }">

                ${target.completed ? '✔' : '✘'}

                ${target.text}

            </p>
            `;
        });

        if(day.reason){

            html += `

            <p>

                <strong>Reason:</strong>

                ${day.reason}

            </p>
            `;
        }

        html += `</div>`;

        container.innerHTML += html;
    });
}
function updateDashboardTracker(){

    let savedData =
        JSON.parse(
            localStorage.getItem(
                getKey("current_tracker")
            )
        );

    if(!savedData){

        return;
    }

    let notes =
        document.getElementById(
            "todayNotesPreview"
        );

    if(notes){

        notes.innerHTML =
            savedData.notes ||
            "No notes added today.";
    }

    let reason =
        document.getElementById(
            "todayReasonPreview"
        );

    if(reason){

        reason.innerHTML =
            savedData.reason ||
            "No reason added.";
    }

    let targetContainer =
        document.getElementById(
            "dashboardTodayTargets"
        );

    if(targetContainer){

        targetContainer.innerHTML = "";

        savedData.targets.forEach(function(target){

            targetContainer.innerHTML += `

            <div class="${
                target.completed
                ? 'text-success'
                : 'text-white'
            } mt-2">

                ${target.completed ? '✔' : '☐'}

                ${target.text}

            </div>
            `;
        });
    }
}
let dailyTargets = [];
let nextDayTargets = [];

function addNextDayTarget(){

    let date =

        document.getElementById(
            "nextDayDate"
        ).value;

    let target =

        document.getElementById(
            "nextDayTargetInput"
        ).value;

    if(date === "" || target === ""){

        return;
    }

    fetch(

        "nextDayTarget",

        {

            method:"POST",

            headers:{

                "Content-Type":

                "application/x-www-form-urlencoded"

            },

            body:

            "date=" +

            encodeURIComponent(date)

            +

            "&target=" +

            encodeURIComponent(target)

        }

    )

    .then(r=>r.text())

    .then(data=>{

if(data==="saved"){

    document.getElementById(
        "nextDayTargetInput"
    ).value="";

    localStorage.removeItem(
        getKey("tracker_date")
    );

    loadNextDayTargets();
}

    })

    .catch(
        e=>console.log(e)
    );
}
function renderNextDayTargets(){

    let container =

        document.getElementById(
            "nextDayTargetList"
        );

    if(!container){

        return;
    }

    container.innerHTML = "";

    nextDayTargets.forEach(function(target){

container.innerHTML += `

<div class="d-flex justify-content-between align-items-center text-white mt-2">

    <span>

        📅 ${target.date}

        — ${target.text}

    </span>

    <button

        class="btn btn-sm btn-danger"

        onclick="deleteNextDayTarget('${target.id}')">

        ✕

    </button>

</div>
`;
    });
}
loadNextDayTargets();

function checkNewDay(){

    let today =

        new Date().toLocaleDateString();

    let savedDate =
        localStorage.getItem(
            getKey("tracker_date")
        );

    if(savedDate !== today){

        localStorage.setItem(
            getKey("tracker_date"),
            today
        );
let todayISO =
new Date().toISOString().split("T")[0];

let todayTargets =
nextDayTargets.filter(function(target){
    return target.date === todayISO;
});

console.log(
"Today's Targets:",
todayTargets
);
console.log(
"Today ISO:",
todayISO
);

todayTargets.forEach(function(target){

    let alreadyExists =

    dailyTargets.some(function(t){

        return t.text === target.text;

    });

    if(!alreadyExists){

        dailyTargets.push({

            text: target.text,

            completed: false

        });

    }

});
    console.log(
"Today's Targets:",
todayTargets
);

localStorage.setItem(

    getKey("current_tracker"),

    JSON.stringify({

        notes: "",

        targets: dailyTargets,

        reason: ""
    })
);

        document.getElementById(
            "dailyNotesInput"
        ).value = "";

        document.getElementById(
            "dailyReason"
        ).value = "";

        updateDashboardTracker();

        renderDailyTargets();
    }
}
/*
function loadCurrentTracker(){

    let current =
        JSON.parse(
            localStorage.getItem(
                getKey("current_tracker")
            )
        );

    if(!current){

        return;
    }

    dailyTargets =
        current.targets || [];

    let notesInput =
        document.getElementById(
            "dailyNotesInput"
        );

    if(notesInput){

        notesInput.value =
            current.notes || "";
    }

    let reasonInput =
        document.getElementById(
            "dailyReason"
        );

    if(reasonInput){

        reasonInput.value =
            current.reason || "";
    }

    renderDailyTargets();

    updateDashboardTracker();
}
 * 
 */

let savedTrackerDate =

    localStorage.getItem(
        getKey("tracker_date")
    );

let todayDate =

    new Date().toLocaleDateString();
/*
loadCurrentTracker();

updateDashboardTracker();
 * 
 */

function loadStreak(){

fetch(

"streak"

)

.then(
r=>r.text()
)

.then(

data=>{

let streakElement =

document.getElementById(
"streakValue"
);

if(streakElement){

streakElement.innerHTML =

"🔥 " + data + " Days";

}

}

)

.catch(
e=>console.log(e)
);

}

function playLofi(){

    let audio =

        document.getElementById(
            "studyAudio"
        );

    audio.src =

    "https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3";

    audio.loop = true;

    audio.volume = 0.40;

    audio.play();

    document.getElementById(
        "nowPlayingText"
    ).innerHTML =

    "🎧 Soft Study Lofi";
}

function playRain(){

    let audio =

        document.getElementById(
            "studyAudio"
        );

    audio.pause();

    audio.src =

    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

    audio.load();

    audio.loop = true;

    audio.volume = 0.18;

    audio.play();

    document.getElementById(
        "nowPlayingText"
    ).innerHTML =

    "🌧 Deep Rain Ambience";
}

function playMeditation(){

    let audio =

        document.getElementById(
            "studyAudio"
        );

    audio.pause();

    audio.src =

    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3";

    audio.load();

    audio.loop = true;

    audio.volume = 0.16;

    audio.play();

    document.getElementById(
        "nowPlayingText"
    ).innerHTML =

    "🧘 Meditation";
}
function stopMusic(){

    let audio =

        document.getElementById(
            "studyAudio"
        );

    audio.pause();

    audio.currentTime = 0;

    document.getElementById(
        "nowPlayingText"
    ).innerHTML =

        "Nothing Playing";
}
function updateWeeklyTarget(){

    let history =

        JSON.parse(
            localStorage.getItem(
                getKey("tracker_history")
            )
        ) || [];

    let completed = 0;

    let total = 0;

    history.forEach(function(day){

        day.targets.forEach(function(target){

            total++;

            if(target.completed){

                completed++;
            }
        });
    });

    let percentage =

        total > 0
        ? Math.floor(
            (completed / total) * 100
        )
        : 0;

    let circle =

        document.getElementById(
            "weeklyProgressCircle"
        );

    if(circle){

        circle.innerHTML =
            percentage + "%";
    }

    let text =

        document.getElementById(
            "weeklyTargetText"
        );

    if(text){

if(total === 0){

    text.innerHTML =

        "Start completing targets 🚀";

}else{

    text.innerHTML =

        `${completed} / ${total}
         Targets Completed`;
}
    }
}
window.onload = function(){

    let focusInput =

        document.getElementById(
            "focusTime"
        );

    if(focusInput){

        focusInput.value =
            focusMinutes;
    }

    let breakInput =

        document.getElementById(
            "breakTime"
        );

    if(breakInput){

        breakInput.value =
            breakMinutes;
    }
};
function appendCalc(value){

    let display =

        document.getElementById(
            "calcDisplay"
        );

    if(!display){

        return;
    }

    display.value += value;
}

function clearCalc(){

    let display =

        document.getElementById(
            "calcDisplay"
        );

    if(!display){

        return;
    }

    display.value = "";
}

function calculateResult(){

    let display =

        document.getElementById(
            "calcDisplay"
        );

    if(!display){

        return;
    }

    try{

        display.value =
            eval(display.value);

    }catch{

        display.value = "Error";
    }
}

function removeLastCalc(){

    let display =

        document.getElementById(
            "calcDisplay"
        );

    if(!display){

        return;
    }

    display.value =

        display.value.slice(0, -1);
}
function openCalculator(){

    let popup =

        document.getElementById(
            "calculatorPopup"
        );

    if(popup){

        popup.style.display = "flex";
    }
}

function closeCalculator(){

    let popup =

        document.getElementById(
            "calculatorPopup"
        );

    if(popup){

        popup.style.display = "none";
    }
}
function openPomodoro(){

    let popup =

        document.getElementById(
            "pomodoroPopup"
        );

    if(popup){

        popup.style.display = "flex";
    }
}

function closePomodoro(){

    let popup =

        document.getElementById(
            "pomodoroPopup"
        );

    if(popup){

        popup.style.display = "none";
    }
}

function openChallengeTimer(){

    alert(
        "⏱ Timer Coming Soon"
    );
}
function openWorldMap(){

    let popup =

        document.getElementById(
            "worldMapPopup"
        );

    if(popup){

        popup.style.display = "flex";
    }
}

function closeWorldMap(){

    let popup =

        document.getElementById(
            "worldMapPopup"
        );

    if(popup){

        popup.style.display = "none";
    }
}
let challengeInterval;

let challengeSeconds = 120;

let analogRotation = 0;

function openChallengeTimer(){

    let popup =

        document.getElementById(
            "challengeTimerPopup"
        );

    if(popup){

        popup.style.display = "block";
    }
}

function closeChallengeTimer(){

    let popup =

        document.getElementById(
            "challengeTimerPopup"
        );

    if(popup){

        popup.style.display = "none";
    }
}

function updateChallengeDisplay(){

    let minutes =

        Math.floor(
            challengeSeconds / 60
        );

    let seconds =

        challengeSeconds % 60;

    if(seconds < 10){

        seconds = "0" + seconds;
    }

    document.getElementById(
        "challengeDigitalTimer"
    ).innerHTML =

        `${minutes}:${seconds}`;
}

function startChallengeTimer(){

    clearInterval(challengeInterval);

    let minutes =

        parseInt(
            document.getElementById(
                "challengeMinutes"
            ).value
        ) || 2;

    challengeSeconds = minutes * 60;

    updateChallengeDisplay();

    challengeInterval = setInterval(function(){

        if(challengeSeconds <= 0){

            clearInterval(
                challengeInterval
            );

let endSound =

    document.getElementById(
        "timerEndSound"
    );

if(endSound){

    endSound.currentTime = 0;

    endSound.play();
}

document.querySelector(
    ".floating-timer-card"
).classList.add(
    "timer-finished"
);

setTimeout(function(){

    document.querySelector(
        ".floating-timer-card"
    ).classList.remove(
        "timer-finished"
    );

},1500);

            return;
        }

        challengeSeconds--;

        updateChallengeDisplay();

        analogRotation += 6;

        document.getElementById(
            "secondHand"
        ).style.transform =

        `translateX(-50%)
         rotate(${analogRotation}deg)`;

        let tick =

            document.getElementById(
                "tickSound"
            );

        if(tick){

            tick.currentTime = 0;
            tick.volume = 0.08;

            tick.play();
        }

    },1000);
}

function resetChallengeTimer(){

    clearInterval(challengeInterval);

    analogRotation = 0;

    document.getElementById(
        "secondHand"
    ).style.transform =

        "translateX(-50%) rotate(0deg)";

    challengeSeconds = 120;

    updateChallengeDisplay();
}
let reminders =

    JSON.parse(
        localStorage.getItem(
            "smartReminders"
        )
    ) || [];

function openReminderPopup(){

    let popup =

        document.getElementById(
            "reminderPopup"
        );

    if(popup){

        popup.style.display = "flex";
    }
}

function closeReminderPopup(){

    let popup =

        document.getElementById(
            "reminderPopup"
        );

    if(popup){

        popup.style.display = "none";
    }
}

function saveReminder(){

let date =

document.getElementById(
"reminderDate"
).value;

let text =

document.getElementById(
"reminderText"
).value;

if(
!date
||
!text
){

return;

}

fetch(

"reminder",

{

method:"POST",

headers:{

"Content-Type":

"application/x-www-form-urlencoded"

},

body:

"text="+
encodeURIComponent(text)

+

"&date="+
encodeURIComponent(date)

}

)

.then(
r=>r.text()
)

.then(

data=>{

if(
data==="saved"
){

loadReminders();

generateCalendar();

closeReminderPopup();

}

}

)

.catch(
e=>console.log(e)
);

}

function renderMiniReminders(){

    let list =

        document.getElementById(
            "miniReminderList"
        );

    let count =

        document.getElementById(
            "reminderCount"
        );

    if(!list || !count){

        return;
    }

    count.innerHTML =

        reminders.length + " Tasks";

    list.innerHTML = "";

    if(reminders.length === 0){

        list.innerHTML =

        "<p>No reminders yet</p>";

        return;
    }

    reminders.forEach(function(r,index){

        let item =

            document.createElement(
                "div"
            );

        item.className =
            "reminder-item";

item.innerHTML =

`
<div class="reminder-item-top">

    <span>

        📌 ${r.text}

    </span>

    <button class="delete-reminder-btn"

        onclick="deleteReminder(${index})">

        ✕
    </button>

</div>

<small>

    ${r.date}

</small>
`;

        list.appendChild(item);
    });
}
function loadReminders(){

fetch(

"reminder"

)

.then(
r=>r.json()
)

.then(

data=>{

let today =

new Date()
.toISOString()
.split("T")[0];

reminders =

data.filter(function(r){

    return r.date >= today;

});

let list =

document.getElementById(
"miniReminderList"
);

let count =

document.getElementById(
"reminderCount"
);

if(!list || !count){

return;

}

count.innerHTML =

reminders.length + " Tasks";

list.innerHTML = "";

if(reminders.length===0){

list.innerHTML =

"<p>No reminders yet</p>";

return;

}

reminders.forEach(

function(r,index){

let item =

document.createElement(
"div"
);

item.className =
"reminder-item";

item.innerHTML =

`

<div class="reminder-item-top">

<span>

📌 ${r.text}

</span>

<button class="delete-reminder-btn"

onclick="deleteReminder('${r.id}')">

✕

</button>

</div>

<small>

${r.date}

</small>

`;

list.appendChild(item);

}

);

generateCalendar();

}

)

.catch(
e=>console.log(e)
);

}

function generateCalendar(){

    let calendar =

        document.getElementById(
            "calendarDays"
        );

    if(!calendar){

        return;
    }

    calendar.innerHTML = "";

    for(let i=1; i<=31; i++){

        let day =

            document.createElement(
                "div"
            );

        day.className =
            "calendar-day";

        day.innerHTML = i;

        let hasReminder =

            reminders.some(function(r){

                return parseInt(
                    r.date.split("-")[2]
                ) === i;
            });

        if(hasReminder){

            let dot =

                document.createElement(
                    "div"
                );

            dot.className =
                "reminder-dot";

            day.appendChild(dot);
        }

        calendar.appendChild(day);
    }
}

loadReminders();

generateCalendar();
function deleteReminder(id){

fetch(

"deleteReminder",

{

method:"POST",

headers:{

"Content-Type":

"application/x-www-form-urlencoded"

},

body:

"id="+id

}

)

.then(
r=>r.text()
)

.then(

data=>{

if(
data==="deleted"
){

loadReminders();

}

}

)

.catch(
e=>console.log(e)
);

}
let stickyNotes =

    JSON.parse(
        localStorage.getItem(
            "stickyNotes"
        )
    ) || [];

const stickyColors =

[
    "yellow",
    "blue",
    "green",
    "pink",
    "purple"
];

function loadStickyNotes(){

fetch(

"sticky"

)

.then(
r=>r.json()
)

.then(

data=>{

stickyNotes = data;

let grid =

document.getElementById(
"stickyNotesGrid"
);

if(!grid){

return;

}

grid.innerHTML = "";

stickyNotes.forEach(

function(note,index){

let card =

document.createElement(
"div"
);

let color =

stickyColors[
index %
stickyColors.length
];

card.className =
`sticky-note ${color}`;

card.innerHTML =

`

<div class="sticky-note-top">

<button class="delete-sticky-btn"

onclick="deleteStickyNote('${note.id}')">

✕

</button>

</div>

<textarea

onchange="updateStickyNote('${note.id}',this.value)"

placeholder="Write something...">${note.text}</textarea>

<div class="note-counter">

${note.text.length}/300

</div>

`;

grid.appendChild(card);

}

);

}

)

.catch(
e=>console.log(e)
);

}

function addStickyNote(){

fetch(

"sticky",

{

method:"POST",

headers:{

"Content-Type":

"application/x-www-form-urlencoded"

},

body:

"note="

}

)

.then(
r=>r.text()
)

.then(

data=>{

if(
data==="saved"
){

loadStickyNotes();

}

}

)

.catch(
e=>console.log(e)
);

}

function updateStickyNote(id, value){

    value = value.substring(0,300);

    fetch(

        "updateSticky",

        {

            method:"POST",

            headers:{
                "Content-Type":
                "application/x-www-form-urlencoded"
            },

            body:

            "id=" +
            encodeURIComponent(id)

            +

            "&note=" +

            encodeURIComponent(value)

        }

    )

    .then(r=>r.text())

    .then(data=>{

        console.log(
            "Sticky Update:",
            data
        );

    })

    .catch(
        e=>console.log(e)
    );
}

function deleteStickyNote(id){

fetch(

"deleteSticky",

{

method:"POST",

headers:{

"Content-Type":

"application/x-www-form-urlencoded"

},

body:

"id="+id

}

)

.then(
r=>r.text()
)

.then(

data=>{

if(
data==="deleted"
){

loadStickyNotes();

}

}

)

.catch(
e=>console.log(e)
);

}

loadStickyNotes();
function toggleMute(){

    let muteToggle =

        document.getElementById(
            "muteToggle"
        );

    isMuted =
        muteToggle.checked;

    localStorage.setItem(

        "focusflowMute",

        isMuted
    );

    updateAllAudio();
}

function updateAllAudio(){

    let audios =

        document.querySelectorAll(
            "audio"
        );

    audios.forEach(function(audio){

        audio.muted = isMuted;
    });
}

window.addEventListener(

    "load",

    function(){

        let muteToggle =

            document.getElementById(
                "muteToggle"
            );

        if(muteToggle){

            muteToggle.checked =
            isMuted;
        }

        updateAllAudio();
    }
);
window.addEventListener(

    "load",

    function(){

        let darkMode =

            localStorage.getItem(
                "darkMode"
            );

        if(darkMode === "false"){

            document.body.classList
                .add("light-mode");

            let darkToggle =

                document.getElementById(
                    "darkToggle"
                );

            if(darkToggle){

                darkToggle.checked = true;
            }
        }

        let muteMode =

            localStorage.getItem(
                "focusflowMute"
            );

        if(muteMode === "true"){

            isMuted = true;

            let muteToggle =

                document.getElementById(
                    "muteToggle"
                );

            if(muteToggle){

                muteToggle.checked = true;
            }

            updateAllAudio();
        }
    }
);
function setPrompt(text){

    let input =

        document.getElementById(
            "aiInput"
        );

    input.value = text;

    input.focus();
}

function sendAIMessage(){

    let input =

        document.getElementById(
            "aiInput"
        );

    let chatBox =

        document.getElementById(
            "aiChatBox"
        );

    if(!input || !chatBox){

        return;
    }

    let text =
        input.value.trim();

    if(text === ""){

        return;
    }

    chatBox.innerHTML += `

    <div class="ai-message user-message">

        ${text}

    </div>
    `;

let typing = document.createElement("div");

typing.className =
"ai-message";

typing.id = "typingMessage";

typing.innerHTML =
"🤖 AI is typing...";

chatBox.appendChild(typing);

chatBox.scrollTop =
chatBox.scrollHeight;

setTimeout(function(){

    document.getElementById(
        "typingMessage"
    ).remove();

    chatBox.innerHTML += `

    <div class="ai-message">

        I understood your question:
        "${text}"

    </div>
    `;

    chatBox.scrollTop =
    chatBox.scrollHeight;

},1200);

    input.value = "";

    chatBox.scrollTop =
        chatBox.scrollHeight;
}
let aiInput =

document.getElementById(
"aiInput"
);

if(
aiInput
){

aiInput.addEventListener(

"keypress",

function(event){

if(
event.key==="Enter"
){

sendAIMessage();

}

}

);

}
function loadTrackerData(){

fetch(

"tracker"

)

.then(
r=>r.json()
)

.then(

data=>{

if(
data.length===0
){

return;

}

let latest =

data[0];

document.getElementById(
"todayNotesPreview"
).innerHTML =

latest.notes;

if(dailyTargets.length === 0){

    dailyTargets =

    JSON.parse(
        latest.targets
    );

}

renderDailyTargets();
document.getElementById(
"dailyNotesInput"
).value =
latest.notes || "";

document.getElementById(
"dailyReason"
).value =
latest.reason || "";
document.getElementById(
"todayNotesPreview"
).innerHTML =
latest.notes;

document.getElementById(
"todayReasonPreview"
).innerHTML =
latest.reason || "";

let dashboardTargets =

document.getElementById(
"dashboardTodayTargets"
);

dashboardTargets.innerHTML="";

dailyTargets.forEach(

target=>{

dashboardTargets.innerHTML += `

<div class="text-white mt-2">

${target.completed ? "☑" : "☐"}

${target.text}

</div>

`;

}

);

}

)

.catch(
e=>console.log(e)
);

}

loadTrackerData();
loadStreak();
function savePomodoroSession(type,duration){

fetch(

"pomodoro",

{

method:"POST",

headers:{

"Content-Type":

"application/x-www-form-urlencoded"

},

body:

"type="+
encodeURIComponent(type)

+

"&duration="+
encodeURIComponent(duration)

}

)

.then(
r=>r.text()
)

.then(

data=>{

console.log(
"Pomodoro:",
data
);

}

)

.catch(
e=>console.log(e)
);

}
function loadPomodoroAnalytics(){

fetch(

"pomodoro"

)

.then(
r=>r.json()
)

.then(

data=>{

let totalMinutes = 0;

let totalSessions = data.length;

let todayMinutes = 0;

let today =

new Date()
.toISOString()
.split("T")[0];

data.forEach(

session=>{

totalMinutes +=

parseInt(
session.duration
);

if(
session.date===today
){

todayMinutes +=

parseInt(
session.duration
);

}

}

);

document.getElementById(
"todayFocusHours"
).innerHTML =

"Today's Focus: "

+

todayMinutes

+

" Min";

document.getElementById(
"weeklyFocusHours"
).innerHTML =

"Total Focus: "

+

totalMinutes

+

" Min";

document.getElementById(
"totalSessions"
).innerHTML =

"Sessions: "

+

totalSessions;
let productivity =

todayMinutes > 0

?

Math.min(

100,

Math.floor(
(todayMinutes / 240) * 100
)

)

: 0;

document.getElementById(
"productivityPercent"
).innerHTML =

"Productivity: "

+

productivity

+

"%";
let progressBar =

document.getElementById(
"focusProgressBar"
);

if(
progressBar
){

progressBar.style.width =

productivity + "%";

progressBar.innerHTML =

productivity + "%";

}

}

)

.catch(
e=>console.log(e)
);

}

loadPomodoroAnalytics();
function loadNextDayTargets(){

    fetch("nextDayTarget")

    .then(r=>r.json())

    .then(data=>{

        nextDayTargets = data;

        renderNextDayTargets();

        let savedTrackerDate =
            localStorage.getItem(
                getKey("tracker_date")
            );

        let todayDate =
            new Date().toLocaleDateString();

        checkNewDay();
        loadTrackerData();

    })

    .catch(
        e=>console.log(e)
    );
}
function deleteNextDayTarget(id){

    fetch(

        "deleteNextDayTarget",

        {

            method:"POST",

            headers:{

                "Content-Type":

                "application/x-www-form-urlencoded"

            },

            body:

            "id=" +

            encodeURIComponent(id)

        }

    )

    .then(r=>r.text())

    .then(data=>{

        if(data==="deleted"){

            loadNextDayTargets();

        }

    })

    .catch(
        e=>console.log(e)
    );
}

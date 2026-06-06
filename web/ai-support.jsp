<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport"
      content="width=device-width,
               initial-scale=1.0">

<title>

    AI Support - FocusFlow

</title>

<link rel="stylesheet"
      href="css/style.css">

<link href=
"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
rel="stylesheet">

</head>

<body>

<div class="dashboard-container">

    <!-- SIDEBAR -->

    <div class="sidebar">

        <h2 class="logo">

            FocusFlow

        </h2>

        <ul>

            <li>

                <a href="dashboard.jsp"
                   class="logout-link">

                    Dashboard

                </a>

            </li>

            <li>

                <a href="settings.jsp"
                   class="logout-link">

                    Settings

                </a>

            </li>

            <li>

                <a href="ai-support.jsp"
                   class="logout-link">

                   &#129302; AI Support

                </a>

            </li>

            <li>

                <a href="logout"
                   class="logout-link">

                    Logout

                </a>

            </li>

        </ul>

    </div>

    <!-- MAIN AI AREA -->
   

    <div class="main-content">
<div class="ai-layout">

<!-- LEFT HISTORY -->

<div class="ai-history-panel">

<h3
style="
display:flex;
justify-content:space-between;
align-items:center;
">

<span>

Recent Chats

</span>

<button
onclick="newChat()"

style="
background:#17c9ff;
border:none;
color:white;
padding:8px 12px;
border-radius:10px;
cursor:pointer;
">

New

</button>

</h3>

<div id="historyList">

</div>

</div>


<!-- RIGHT CHAT -->

<div class="ai-main-section">
             

        <div class="ai-header">

            <h1>

                &#129302; Focus AI

            </h1>

            <p>

                Your Smart Study Assistant

            </p>
<button
class="ai-action-btn"
onclick="newChat()">

New Chat

</button>

        </div>

        <!-- QUICK ACTIONS -->

        <div class="ai-actions">

<button class="ai-action-btn"

onclick="setPrompt(
'Summarize this topic simply'
)">

&#10024; Summarize

</button>


<button class="ai-action-btn"

onclick="setPrompt(
'Explain this topic in easy language'
)">

&#128218; Explain

</button>


<button class="ai-action-btn"

onclick="setPrompt(
'Generate short notes for this topic'
)">

&#128221; Notes

</button>


<button class="ai-action-btn"

onclick="setPrompt(
'Create 5 quiz questions'
)">

&#127919; Quiz

</button>


<button class="ai-action-btn"

onclick="setPrompt(
'Give quick revision points'
)">

&#9889; Revision

</button>

        </div>

        <!-- CHAT AREA -->

        <div class="ai-chat-box"
             id="aiChatBox">

            <div class="ai-message">

                &#128075; Hello!
Ask anything about study.

            </div>

        </div>

        <!-- INPUT -->

        <div class="ai-input-area">

            <input type="text"

                   id="aiInput"

                   placeholder=
                   "Ask anything...">

            <button onclick="sendAIMessage()">

                Send

            </button>

        </div>
        </div>

    </div>

</div>
    </div>

<script>
    function setPrompt(text){

    let input =

        document.getElementById(
            "aiInput"
        );

    if(!input){

        return;
    }

    input.value = text;

    input.focus();
}

document.addEventListener(

    "DOMContentLoaded",

    function(){

        let input =

            document.getElementById(
                "aiInput"
            );

        if(input){

            input.addEventListener(

                "keypress",

                function(event){

                    if(event.key === "Enter"){

                        sendAIMessage();
                    }
                }
            );
        }
    }
);
let savedChats =

localStorage.getItem(
    "focusAIChats"
);

if(savedChats){

    document.getElementById(
        "aiChatBox"
    ).innerHTML = savedChats;
}
let savedHistory =

JSON.parse(

localStorage.getItem(
"focusAIHistory"
)

)||[];

let currentChat=[];

let currentTitle="";

renderHistory();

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
if(text===""){

return;

}
if(currentTitle===""){

currentTitle =

text
.trim()
.substring(
0,
20
);

savedHistory.unshift({

title:
currentTitle,

messages:[]
});

}

savedHistory[0]
.messages
.push({

type:"user",

text:text

});

currentChat =

savedHistory[0]
.messages;

localStorage.setItem(

"focusAIHistory",

JSON.stringify(
savedHistory
)
);

renderHistory();

let userMessage =

document.createElement("div");

userMessage.className =

"ai-message user-message";

userMessage.innerHTML =
text +

"<span class='message-time'>" +

new Date().toLocaleTimeString(
[],
{
hour: '2-digit',
minute: '2-digit'
}
)

+

"</span>";

chatBox.appendChild(
    userMessage
);
chatBox.scrollTop =

chatBox.scrollHeight;

    let typing =
        document.createElement("div");

    typing.className =
        "ai-message";

typing.innerHTML = `

<div class="typing-dots">

    <span></span>

    <span></span>

    <span></span>

</div>
`;

    chatBox.appendChild(typing);

fetch("ai-chat",{

    method: "POST",

    headers:{
        "Content-Type":
        "application/x-www-form-urlencoded"
    },

    body:
    "message=" +
    encodeURIComponent(text)

})

.then(response => response.text())

.then(data => {

    typing.remove();

    let aiMessage =
    document.createElement("div");

    aiMessage.className =
    "ai-message";

aiMessage.innerHTML =

formatAI(data)

+

    "<span class='message-time'>" +

    new Date().toLocaleTimeString(
    [],
    {
        hour: '2-digit',
        minute: '2-digit'
    }
    )

    +

    "</span>";

   chatBox.appendChild(aiMessage);

savedHistory[0].messages.push({

type:"ai",

text:data

});

localStorage.setItem(

"focusAIHistory",

JSON.stringify(
savedHistory
)

);

chatBox.scrollTop =
chatBox.scrollHeight;

localStorage.setItem(

"focusAIChats",

chatBox.innerHTML
);

})

.catch(error => {

    typing.remove();

    let errorMessage =
    document.createElement("div");

    errorMessage.className =
    "ai-message";

    errorMessage.innerHTML =

    "AI Error: " +
    error;

    chatBox.appendChild(
        errorMessage
    );
});

input.value = "";
}

function renderHistory(){

let list =

document.getElementById(
"historyList"
);

list.innerHTML="";

savedHistory.forEach(

(chat,index)=>{

let div=

document.createElement(
"div"
);

div.className=

"history-item";
div.style.padding =
"14px";

div.style.marginBottom =
"12px";

div.style.background =
"#1b2954";

div.style.borderRadius =
"14px";

div.style.color =
"white";
let title =

chat.title

||

chat.messages?.[0]?.text

||

"New Chat";

div.textContent = title;

div.style.cursor="pointer";

let del =

document.createElement(
"span"
);

del.innerHTML=" ×";

del.style.color=
"#ff5c5c";

del.style.float=
"right";

div.appendChild(
del
);

div.addEventListener(

"click",

function(e){

if(
e.target===del
){

deleteHistory(
index
);

return;

}

loadHistory(
index
);

}

);



list.insertAdjacentElement(
"beforeend",
div
);

});

}
function newChat(){

currentChat=[];

currentTitle="";

localStorage.removeItem(
"focusAIChats"
);

let chatBox=

document.getElementById(
"aiChatBox"
);

chatBox.innerHTML=`

<div class="ai-message">

? Hello!
Ask anything about study.

</div>

`;

}



function clearHistory(){

savedHistory = [];

localStorage.removeItem(
"focusAIHistory"
);

renderHistory();

}
function deleteHistory(index){

savedHistory.splice(
index,
1
);

localStorage.setItem(

"focusAIHistory",

JSON.stringify(
savedHistory
)

);

currentChat=[];

currentTitle="";

renderHistory();

}
function loadHistory(index){

let chat =
savedHistory[index];

if(!chat){

return;

}

let chatBox =
document.getElementById(
"aiChatBox"
);

chatBox.innerHTML="";
currentChat =
chat.messages;

currentTitle =
chat.title;

chat.messages.forEach(

msg=>{

let div =
document.createElement(
"div"
);

div.className =

msg.type==="user"

?

"ai-message user-message"

:

"ai-message";

div.innerHTML =

msg.text

||

msg;

chatBox.appendChild(
div

);

});

}

function formatAI(text){

return text

.replace(/\n/g,"<br>")

.replace(
/\*\*(.*?)\*\*/g,
"<b>$1</b>"
);

}

</script>

</body>

</html>
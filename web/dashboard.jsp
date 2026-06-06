<%@ page import="com.focusflow.DBConnection" %>
<%@ page import="java.sql.Connection" %>

<%

Connection con =
DBConnection.getConnection();

%>


<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%

if(session.getAttribute("userName") == null){

    response.sendRedirect("login.html");
}

%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>FocusFlow Dashboard</title>

    <!-- Bootstrap -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          rel="stylesheet">

    <!-- CSS -->
    <link rel="stylesheet" href="css/style.css">

</head>
<body>
    <audio id="alarmSound">

    <source
        src="https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
        type="audio/ogg">

    </audio>

<div class="dashboard-container">

    <!-- Sidebar -->
    <div class="sidebar">

        <h2 class="logo">FocusFlow</h2>

        <ul>
            <li>

                <button
                    type="button"
                    class="logout-link profile-nav-btn"
                    onclick="openProfile()">

                    Profile

                </button>

            </li>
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

        🤖 AI Support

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

    <!-- Main Content -->
    <div class="main-content">

        <h1 class="welcome-text"
            id="welcomeUser">

        </h1>
<div class="top-clock-layout">

    <!-- LEFT SIDE -->

    <div class="main-clock-box">

        <h2 id="liveClock"></h2>

        <p id="liveDate"
           class="live-date-text">

        </p>

        <p id="liveDay"
           class="live-day-text">

        </p>

    </div>

    <!-- RIGHT SIDE -->

    <div class="world-time-box">

        <h5 class="world-title">

            🌍 World Time

        </h5>

        <div class="world-time-item">

            🇺🇸 New York
            <span id="newyorkTime"></span>

        </div>

        <div class="world-time-item">

            🇬🇧 London
            <span id="londonTime"></span>

        </div>

        <div class="world-time-item">

            🇯🇵 Tokyo
            <span id="tokyoTime"></span>

        </div>

        <div class="world-time-item">

            🇦🇺 Sydney
            <span id="sydneyTime"></span>

        </div>

        <div class="world-time-item">

            🇮🇳 Delhi
            <span id="indiaTime"></span>

        </div>

    </div>
    <div class="reminder-card">

    <div class="reminder-top">

        <h5 class="world-title">

            📅 Reminder

        </h5>

        <span id="reminderCount">

            0 Tasks

        </span>

    </div>

    <div id="miniReminderList"
         class="mini-reminder-list">

        <p>

            No reminders yet

        </p>

    </div>

    <button class="open-calendar-btn"
            onclick="openReminderPopup()">

       Calendar

    </button>

</div>

</div>

        <!-- Cards -->
<div class="top-dashboard-layout">

    <!-- LEFT SIDE -->

    <div class="dashboard-stats">

        <div class="mini-card">

            <h4>Study Hours</h4>

            <p id="studyHours">

                0 Hours

            </p>

        </div>

        <div class="mini-card">

            <h4>Productivity</h4>

            <p id="productivityScore">

                0%

            </p>

        </div>

        <div class="mini-card">

            <h4>Streak</h4>

            <p id="streakValue">

                🔥 0 Days

            </p>

        </div>

        <div class="mini-card">

            <h4>Goals</h4>

            <p id="goalCounter">

                0/0 Completed

            </p>

        </div>

    </div>

    <!-- RIGHT SIDE -->

    <div class="daily-tracker-card">

        <h2>

            Daily Tracker

        </h2>

        <div class="tracker-divider"></div>

        <h4>

            Today's Notes

        </h4>

        <p id="todayNotesPreview">

            No notes added today.

        </p>

        <div class="tracker-divider"></div>

        <h4>

            Today's Target

        </h4>

        <div id="dashboardTodayTargets">

        </div>


        <div class="tracker-divider"></div>

        <h4>

            Reason (if incomplete)

        </h4>

        <p id="todayReasonPreview">

            No reason added.

        </p>


    </div>

</div>
<!-- Chart JS -->



<!-- timer-section -->
<div class="tools-wrapper">
<div class="tools-heading">

    Productivity Tools

</div>

<div class="tools-hub">

    <button class="hub-btn"
            onclick="openPomodoro()">

        🍅 Pomodoro

    </button>

    <button class="hub-btn"
            onclick="openWorldMap()">

        🌍 World Map

    </button>

    <button class="hub-btn"
            onclick="openCalculator()">

        🧮 Calculator

    </button>

    <button class="hub-btn"
            onclick="openChallengeTimer()">

        ⏱ Timer

    </button>
    </div>

</div>
<!-- timer-section -->


<!-- timer-section -->


<div class="sticky-notes-section mt-5">

    <div class="sticky-header">

        <h2>

            📌 Sticky Notes

        </h2>

        <button onclick="addStickyNote()"
                class="add-sticky-btn">

            +

        </button>

    </div>

    <div id="stickyNotesGrid"
         class="sticky-notes-grid">

    </div>

</div>

<div class="subject-list-section mt-5">

    <h3>

        Your Subjects

    </h3>

    <div id="subjectList"
         class="subject-display">

    </div>

</div>
<!-- add subject-section -->

<!-- goal -->

<div class="quote-section mt-5">

    <div class="quote-card">

        <h2 id="quoteText">

            Stay consistent and trust the process.

        </h2>

    </div>

</div>
<!-- quote-section -->



<!-- target-section -->
<div class="analytics-card">

<h3>
🔥 Focus Analytics
</h3>

<p id="todayFocusHours">
Today's Focus:
0 Min
</p>

<p id="weeklyFocusHours">
Total Focus:
0 Min
</p>

<p id="totalSessions">
Sessions:
0
</p>

<p id="productivityPercent">
Productivity:
0%
</p>

<div class="progress mt-3">

<div
id="focusProgressBar"
class="progress-bar"
style="width:0%">

0%

</div>

</div>

</div>
<!-- target-section -->


<div class="focus-mode-section mt-5">

    <h3>

        Study Ambience

    </h3>

    <div class="focus-card">

        <h2>

            Relax & Focus 🎧

        </h2>

        <p>

            Play calming ambience while studying.

        </p>

        <div class="ambience-buttons">

            <button class="ambience-btn lofi-btn"
                    onclick="playLofi()">

                🎧 Lofi

            </button>

          <button class="ambience-btn rain-btn"
                    onclick="playRain()">

                🌧 Rain

            </button>

            <button class="ambience-btn meditation-btn"
                    onclick="playMeditation()">

                🧘 Meditation

            </button>
           <button class="ambience-btn stop-btn"
        onclick="stopMusic()">

    ⏹ Stop

</button>

        </div>

        <p id="nowPlayingText"
           class="mt-4">

            Nothing Playing

        </p>

    </div>

</div>

<audio id="studyAudio"></audio>




<div class="text-center mt-4">

    <button class="btn btn-danger"
            onclick="resetData()">

        Reset All Data

    </button>

</div>


<script>

    function toggleTheme(){

        document.body.classList.toggle("light-mode");

    }

</script>
<div id="profilePopup"
     class="profile-popup">

    <div class="profile-popup-content">

        <span class="close-btn"
              onclick="closeProfile()">

            &times;

        </span>

        <div class="profile-image-box">

            <img id="sidebarProfileImage"
                 src=""
                 alt="Profile Image">

        </div>

        <label for="imageInput"
               class="upload-btn">

            Update Profile Pic

        </label>

        <input type="file"
               id="imageInput"
               hidden
               onchange="uploadImage()">

        <h2 id="profileName">

            <%= session.getAttribute("userName") %>

        </h2>

        <p id="profileEmail">

            <%= session.getAttribute("userEmail") %>

        </p>

<p id="userCourse">

    Add Your Course

</p>

<p id="userYear">

    Add Year / Semester

</p>


        <p id="userId">

            User ID : FF0000

        </p>

    </div>

</div>


<div class="fixed-toolbar">

    <button class="quick-btn"
            onclick="openAcademicPopup()">

        Academic Info

    </button>

<button class="quick-btn"
        onclick="openSubjectPopup()">

    Subjects

</button>

<button class="quick-btn daily-btn special-daily-btn"
        onclick="openDailyTracker()">

    Daily Tracker

</button>
<div id="academicPopup"
     class="custom-popup">

    <div class="custom-popup-content">

        <span class="close-btn"
              onclick="closeAcademicPopup()">

            &times;

        </span>

        <h2>

            Academic Info

        </h2>

        <input type="text"
               id="courseInput"
               class="form-control mt-3"
               placeholder="Enter Course">

        <input type="text"
               id="yearInput"
               class="form-control mt-3"
               placeholder="Enter Year / Semester">

        <button class="btn add-btn mt-4"
                onclick="saveAcademicInfo()">

            Save

        </button>

    </div>

</div>
            
            <div id="subjectPopup"
     class="custom-popup">

    <div class="custom-popup-content">

        <span class="close-btn"
              onclick="closeSubjectPopup()">

            &times;

        </span>

        <h2>

            Subjects

        </h2>

        <input type="text"
               id="newSubjectInput"
               class="form-control mt-3"
               placeholder="Enter Subject">

        <button class="btn add-btn mt-3"
                onclick="addNewSubject()">

            Add Subject

        </button>

        <div id="subjectContainer"
             class="mt-4">

        </div>

    </div>

</div>
            
      <div id="subjectNotesPopup"
     class="custom-popup">

    <div class="custom-popup-content">

        <span class="close-btn"
              onclick="closeSubjectNotes()">

            &times;

        </span>

        <h2 id="notesSubjectTitle">

        </h2>

        <div id="subjectNotesList"
             class="mt-4">

        </div>

        <button class="btn add-btn mt-4"
                onclick="openAddNotesPopup()">

            + Add Notes

        </button>

    </div>

</div>
            <div id="addNotesPopup"
     class="custom-popup">

    <div class="custom-popup-content">

        <span class="close-btn"
              onclick="closeAddNotesPopup()">

            &times;

        </span>

        <h2>

            Add Notes

        </h2>

        <input type="text"
               id="noteTopicInput"
               class="form-control mt-3"
               placeholder="Enter Topic">

        <textarea id="noteContentInput"
                  class="form-control mt-3"
                  rows="6"
                  placeholder="Write Notes">

        </textarea>

        <button class="btn add-btn mt-4"
                onclick="saveSubjectNote()">

            Save Notes

        </button>

    </div>

</div>
            <div id="viewNotePopup"
     class="note-view-popup">

    <div class="note-paper">

        <span class="close-btn"
              onclick="closeViewNote()">

            &times;

        </span>

        <h2 id="viewNoteTitle">

        </h2>

        <hr>

        <div id="viewNoteContent"
             class="note-content">

        </div>

    </div>

</div>
<div id="dailyTrackerPopup"
     class="custom-popup">

    <div class="tracker-popup-box">

        <span class="close-btn"
              onclick="closeDailyTracker()">

            &times;

        </span>

        <h2 class="tracker-title">

            Daily Tracker

        </h2>

        <div class="tracker-section">

            <h4>

                Today's Notes

            </h4>

            <textarea id="dailyNotesInput"
                      class="tracker-textarea"
                      placeholder="What happened today?">

            </textarea>

        </div>

        <div class="tracker-divider"></div>

        <div class="tracker-section">

            <h4>

                Today's Target

            </h4>

            <div class="tracker-target-add">

                <input type="text"
                       id="dailyTargetInput"
                       class="tracker-input"
                       placeholder="Enter Today's Target">

                <button class="tracker-add-btn"
                        onclick="addDailyTarget()">

                    +
                </button>

            </div>

            <div id="dailyTargetList"
                 class="tracker-target-list">

            </div>

        </div>

        <div class="tracker-divider"></div>

        <div class="tracker-section">

            <h4>

                Reason if incomplete

            </h4>

            <textarea id="dailyReason"
                      class="tracker-textarea small-textarea"
                      placeholder="Why targets not completed?">

            </textarea>

        </div>
        <div class="tracker-divider"></div>

<div class="tracker-section">

    <h4>

        Next Day Target

    </h4>

    <input type="date"
           id="nextDayDate"
           class="tracker-input mt-3">

    <div class="tracker-target-add mt-3">

        <input type="text"
               id="nextDayTargetInput"
               class="tracker-input"
               placeholder="Enter Next Day Target">

        <button class="tracker-add-btn"
                onclick="addNextDayTarget()">

            +
        </button>

    </div>

    <div id="nextDayTargetList"
         class="tracker-target-list">

    </div>

</div>

        <div class="tracker-buttons">

            <button class="tracker-save-btn"
                    onclick="saveDailyTracker()">

                Save Day

            </button>

            <button class="tracker-history-btn"
                    onclick="openTrackerHistory()">

                History

            </button>

        </div>

    </div>

</div>

</div>
    <div id="trackerHistoryPopup"
     class="custom-popup">

    <div class="custom-popup-content">

        <span class="close-btn"
              onclick="closeTrackerHistory()">

            &times;

        </span>

        <h2>

            Tracker History

        </h2>

        <div id="trackerHistoryList"
             class="mt-4">

        </div>

    </div>

</div>
<div id="pomodoroPopup"
     class="tool-popup fullscreen-tool-popup">

    <div class="tool-popup-content pomodoro-popup-box">

        <span class="close-tool-btn"
              onclick="closePomodoro()">

            &times;

        </span>

        <div class="pomodoro-section">

            <div class="pomodoro-card">

                <h3 class="pomodoro-title">

                    🍅 Pomodoro Session

                </h3>

                <h1 id="timer"
                    class="pomodoro-timer">

                    25:00

                </h1>

                <p id="sessionStatus"
                   class="session-status">

                    🟢 Focus Time

                </p>

                <div class="pomodoro-inputs">

                    <input type="number"
                           id="focusTime"
                           value="25"
                           min="1"
                           class="pomodoro-input"
                           placeholder="Focus">

                    <input type="number"
                           id="breakTime"
                           value="5"
                           min="1"
                           class="pomodoro-input"
                           placeholder="Break">

                </div>

                <div class="pomodoro-buttons">

                    <button class="pomodoro-btn start-btn"
                            onclick="startTimer()">

                        ▶ Start

                    </button>

                    <button class="pomodoro-btn reset-btn"
                            onclick="resetTimer()">

                        ⟳ Reset

                    </button>

                </div>

                <p id="sessionCount"
                   class="session-counter">

                    Completed Sessions: 0

                </p>

            </div>

        </div>

    </div>

</div>
<div id="worldMapPopup"
     class="tool-popup fullscreen-tool-popup">

    <div class="tool-popup-content worldmap-popup-box">

        <span class="close-tool-btn"
              onclick="closeWorldMap()">

            &times;

        </span>

        <h2 class="worldmap-title">

            🌍 World Explorer

        </h2>

        <iframe
            src="https://www.google.com/maps?q=20,0&z=2&output=embed"
            class="worldmap-frame"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade">

        </iframe>

    </div>

</div>

<div id="calculatorPopup"
     class="tool-popup">

    <div class="tool-popup-content calculator-popup-box">

        <span class="close-tool-btn"
              onclick="closeCalculator()">

            &times;

        </span>

        <h2 class="popup-tool-title">

            🧮 Calculator

        </h2>

        <input type="text"
               id="calcDisplay"
               readonly>

        <div class="calc-grid">

            <button onclick="appendCalc('7')">7</button>
            <button onclick="appendCalc('8')">8</button>
            <button onclick="appendCalc('9')">9</button>
            <button onclick="appendCalc('/')">÷</button>

            <button onclick="appendCalc('4')">4</button>
            <button onclick="appendCalc('5')">5</button>
            <button onclick="appendCalc('6')">6</button>
            <button onclick="appendCalc('*')">×</button>

            <button onclick="appendCalc('1')">1</button>
            <button onclick="appendCalc('2')">2</button>
            <button onclick="appendCalc('3')">3</button>
            <button onclick="appendCalc('-')">−</button>

            <button onclick="appendCalc('0')">0</button>
            <button onclick="appendCalc('.')">.</button>
            <button onclick="calculateResult()">=</button>
            <button onclick="appendCalc('+')">+</button>
            <button class="backspace-btn"
                    onclick="removeLastCalc()">

                            ⌫

            </button>
<button class="clear-calc-btn"
        onclick="clearCalc()">

    Clear

</button>

        </div>
        
</div>

</div>
<div id="challengeTimerPopup"
     class="floating-timer-popup">

    <div class="floating-timer-card">

        <span class="close-tool-btn"
              onclick="closeChallengeTimer()">

            &times;

        </span>

        <div class="analog-clock">

            <div class="clock-center"></div>

            <div id="secondHand"
                 class="clock-hand second-hand">

            </div>

        </div>

        <h1 id="challengeDigitalTimer"
            class="challenge-digital-time">

            02:00

        </h1>

        <input type="number"
               id="challengeMinutes"
               class="challenge-input"
               value="2"
               min="1">

        <div class="challenge-buttons">

            <button onclick="startChallengeTimer()">

                ▶ Start

            </button>

            <button onclick="resetChallengeTimer()">

                ⟳ Reset

            </button>

        </div>

    </div>

</div>

<audio id="tickSound"
       preload="auto">

    <source
        src="https://assets.mixkit.co/active_storage/sfx/2570/2570-preview.mp3"
        type="audio/mpeg">

</audio>

<audio id="timerEndSound">

    <source
        src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"
        type="audio/mpeg">

</audio>
<div id="reminderPopup"
     class="tool-popup fullscreen-tool-popup">

    <div class="tool-popup-content reminder-calendar-popup">

        <span class="close-tool-btn"
              onclick="closeReminderPopup()">

            &times;

        </span>

        <div class="calendar-popup-header">

            <h2>

                📅 Smart Calendar

            </h2>

            <button onclick="saveReminder()">

                Save Reminder

            </button>

        </div>

        <div class="calendar-inputs">

            <input type="date"
                   id="reminderDate">

            <input type="text"
                   id="reminderText"
                   placeholder="Enter reminder">

        </div>

        <div id="calendarDays"
             class="calendar-grid">

        </div>

    </div>

</div>
            <script>

localStorage.setItem(

"focusflowUser",

"<%=session.getAttribute(
"userEmail"
)%>"

);

</script>
<script src="js/script.js?v=99"></script>
</div> <!-- main-content -->

</div> <!-- dashboard-container -->

</body>
</html>

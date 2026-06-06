<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>Settings - FocusFlow</title>

    <!-- Bootstrap -->

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          rel="stylesheet">

    <!-- CSS -->

    <link rel="stylesheet" href="css/style.css">

</head>

<body>

<div class="dashboard-container">

    <!-- SIDEBAR -->

    <div class="sidebar">

        <h2 class="logo">FocusFlow</h2>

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

                <a href="logout"
                    class="logout-link">

                    Logout

                </a>

            </li>

        </ul>

    </div>

    <!-- MAIN CONTENT -->

    <div class="main-content">

        <h1 class="welcome-text">

           Settings ?

        </h1>
        <div class="profile-section mt-4">

            <div class="profile-card">

                <h2>

                    <%= session.getAttribute("userName") %>

                </h2>

                <p>

                    <%= session.getAttribute("userEmail") %>

                </p>

            </div>

        </div>

        <div class="settings-section mt-5">


            <div class="setting-card">

                <span>Dark Mode</span>

                <input type="checkbox"
                    id="darkToggle"
                        onchange="toggleTheme()">

            </div>
            <div class="setting-card">

    <span>Mute Sounds</span>

    <input type="checkbox"
           id="muteToggle"
           onchange="toggleMute()">

</div>

        </div>

    </div>

</div>
<script>

    console.log(
        localStorage.getItem("focusflowUser")
    );

</script>

<script>

    let currentUser =
        JSON.parse(
            localStorage.getItem("focusflowUser")
        );

    if(currentUser){

        document.getElementById("userName")
            .innerHTML =
            currentUser.name;

        document.getElementById("userEmail")
            .innerHTML =
            currentUser.email;
    }

</script>
<script src="js/script.js"></script>

</body>
</html>

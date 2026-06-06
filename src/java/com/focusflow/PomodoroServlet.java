package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/pomodoro")

public class PomodoroServlet
extends HttpServlet{


@Override
protected void doPost(

HttpServletRequest request,

HttpServletResponse response

)

throws ServletException,
IOException{

try{

String email =

(String)
request
.getSession()
.getAttribute(
"userEmail"
);

String sessionType =

request.getParameter(
"type"
);

String duration =

request.getParameter(
"duration"
);

Connection con =

DBConnection.getConnection();

PreparedStatement ps =

con.prepareStatement(

"INSERT INTO pomodoro_sessions(user_id,session_type,duration,session_date) VALUES((SELECT id FROM users WHERE email=?),?,?,CURDATE())"

);

ps.setString(
1,
email
);

ps.setString(
2,
sessionType
);

ps.setString(
3,
duration
);

ps.executeUpdate();

response
.getWriter()
.write(
"saved"
);

}catch(Exception e){

e.printStackTrace();

response
.getWriter()
.write(
"error"
);

}

}



@Override
protected void doGet(

HttpServletRequest request,

HttpServletResponse response

)

throws ServletException,
IOException{

try{

String email =

(String)
request
.getSession()
.getAttribute(
"userEmail"
);

Connection con =

DBConnection.getConnection();

PreparedStatement ps =

con.prepareStatement(

"SELECT session_type,duration,session_date FROM pomodoro_sessions WHERE user_id=(SELECT id FROM users WHERE email=?) ORDER BY id DESC"

);

ps.setString(
1,
email
);

ResultSet rs =

ps.executeQuery();

response.setContentType(
"application/json"
);

String json="[";

while(
rs.next()
){

json +=

"{"

+

"\"type\":\""

+

rs.getString(
"session_type"
)

+

"\","

+

"\"duration\":\""

+

rs.getString(
"duration"
)

+

"\","

+

"\"date\":\""

+

rs.getString(
"session_date"
)

+

"\""

+

"},";

}

if(
json.endsWith(",")
){

json =

json.substring(
0,
json.length()-1
);

}

json += "]";

response
.getWriter()
.write(
json
);

}catch(Exception e){

e.printStackTrace();

response
.getWriter()
.write(
"[]"
);

}

}

}
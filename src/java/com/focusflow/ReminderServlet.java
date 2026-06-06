package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/reminder")

public class ReminderServlet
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

String text =

request.getParameter(
"text"
);

String date =

request.getParameter(
"date"
);

Connection con =

DBConnection.getConnection();

PreparedStatement ps =

con.prepareStatement(

"INSERT INTO reminders(user_id,reminder_text,reminder_date) VALUES((SELECT id FROM users WHERE email=?),?,?)"

);

ps.setString(
1,
email
);

ps.setString(
2,
text
);

ps.setString(
3,
date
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

"SELECT id,reminder_text,reminder_date FROM reminders WHERE user_id=(SELECT id FROM users WHERE email=?) ORDER BY id DESC"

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

"\"id\":\""

+

rs.getString(
"id"
)

+

"\","

+

"\"text\":\""

+

rs.getString(
"reminder_text"
)

+

"\","

+

"\"date\":\""

+

rs.getString(
"reminder_date"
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
package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/progress")

public class ProgressServlet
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

String subject =

request.getParameter(
"subject"
);

String progress =

request.getParameter(
"progress"
);

Connection con =

DBConnection.getConnection();

PreparedStatement ps =

con.prepareStatement(

"INSERT INTO subject_progress(user_id,subject_name,progress) VALUES((SELECT id FROM users WHERE email=?),?,?)"

+

" ON DUPLICATE KEY UPDATE progress=?"

);

ps.setString(
1,
email
);

ps.setString(
2,
subject
);

ps.setString(
3,
progress
);

ps.setString(
4,
progress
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

"SELECT subject_name,progress FROM subject_progress WHERE user_id=(SELECT id FROM users WHERE email=?)"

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

"\"subject\":\""

+

rs.getString(
"subject_name"
)

+

"\","

+

"\"progress\":\""

+

rs.getString(
"progress"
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
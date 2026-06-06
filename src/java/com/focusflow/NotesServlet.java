package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/notes")

public class NotesServlet extends HttpServlet{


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

String topic =

request.getParameter(
"topic"
);

String content =

request.getParameter(
"content"
);

Connection con =

DBConnection
.getConnection();

PreparedStatement ps =

con.prepareStatement(

"INSERT INTO subject_notes(user_id,subject_name,topic,content) VALUES((SELECT id FROM users WHERE email=?),?,?,?)"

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
topic
);

ps.setString(
4,
content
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

String subject =

request.getParameter(
"subject"
);

Connection con =

DBConnection
.getConnection();

PreparedStatement ps =

con.prepareStatement(

"SELECT topic,content FROM subject_notes WHERE user_id=(SELECT id FROM users WHERE email=?) AND subject_name=?"

);

ps.setString(
1,
email
);

ps.setString(
2,
subject
);

ResultSet rs =

ps.executeQuery();

response.setContentType(
"application/json"
);

String json = "[";

while(
rs.next()
){

json +=

"{\"topic\":\""

+

rs.getString(
"topic"
)

+

"\","

+

"\"content\":\""

+

rs.getString(
"content"
)
.replace("\\","\\\\")
.replace("\"","\\\"")
.replace("\n","\\n")
.replace("\r","")

+

"\"},";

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

}

}

}
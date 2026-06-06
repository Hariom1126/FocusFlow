package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/sticky")

public class StickyServlet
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

String note =

request.getParameter(
"note"
);

Connection con =

DBConnection.getConnection();

PreparedStatement ps =

con.prepareStatement(

"INSERT INTO sticky_notes(user_id,note_text) VALUES((SELECT id FROM users WHERE email=?),?)"

);

ps.setString(
1,
email
);

ps.setString(
2,
note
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

"SELECT id,note_text FROM sticky_notes WHERE user_id=(SELECT id FROM users WHERE email=?) ORDER BY id DESC"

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

String text =

rs.getString(
"note_text"
)

.replace("\"","\\\"")
.replace("\n"," ");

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

text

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
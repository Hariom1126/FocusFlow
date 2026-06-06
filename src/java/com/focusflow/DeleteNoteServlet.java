package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/deleteNote")

public class DeleteNoteServlet
extends HttpServlet{

@Override

protected void doPost(

HttpServletRequest request,

HttpServletResponse response

)

throws IOException{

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

Connection con =

DBConnection.getConnection();

PreparedStatement ps =

con.prepareStatement(

"DELETE FROM subject_notes WHERE user_id=(SELECT id FROM users WHERE email=?) AND subject_name=? AND topic=?"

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

ps.executeUpdate();

response
.getWriter()
.write(
"deleted"
);

}catch(Exception e){

response
.getWriter()
.write(
"error"
);

}

}

}
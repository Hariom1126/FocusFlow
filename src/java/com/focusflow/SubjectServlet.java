package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/subject")

public class SubjectServlet
extends HttpServlet{


@Override

protected void doPost(

HttpServletRequest request,

HttpServletResponse response

)

throws ServletException,
IOException{

String subject =

request.getParameter(
"subject"
);

String email =

(String)
request
.getSession()
.getAttribute(
"userEmail"
);

try{

Connection con =

DBConnection
.getConnection();

PreparedStatement ps =

con.prepareStatement(

"INSERT INTO subjects(user_id,subject_name) VALUES((SELECT id FROM users WHERE email=?),?)"

);

ps.setString(
1,
email
);

ps.setString(
2,
subject
);

ps.executeUpdate();

response.getWriter()
.write(
"saved"
);

}catch(Exception e){

e.printStackTrace();

response.getWriter()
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

DBConnection
.getConnection();

PreparedStatement ps =

con.prepareStatement(

"SELECT subject_name FROM subjects WHERE user_id=(SELECT id FROM users WHERE email=?)"

);

ps.setString(
1,
email
);

ResultSet rs =

ps.executeQuery();

response.setContentType(
"text/plain"
);

while(
rs.next()
){

response
.getWriter()
.println(

rs.getString(
"subject_name"
)

);

}

}catch(Exception e){

e.printStackTrace();

}

}

}
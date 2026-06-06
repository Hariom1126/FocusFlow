package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/profile")

public class ProfileServlet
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
if(email==null){

response
.getWriter()
.write(
"not_logged_in"
);

return;

}

String course =

request.getParameter(
"course"
);

String year =

request.getParameter(
"year"
);
System.out.println(
"EMAIL="+email
);

System.out.println(
"COURSE="+course
);

System.out.println(
"YEAR="+year
);

Connection con =

DBConnection.getConnection();

PreparedStatement ps =

con.prepareStatement(

"INSERT INTO user_profile(user_id,course,year) "

+

"VALUES((SELECT id FROM users WHERE email=?),?,?) "

+

"ON DUPLICATE KEY UPDATE "

+

"course=?, "

+

"year=?"

);

ps.setString(
1,
email
);

ps.setString(
2,
course
);

ps.setString(
3,
year
);

ps.setString(
4,
course
);

ps.setString(
5,
year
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

DBConnection.getConnection();

PreparedStatement ps =

con.prepareStatement(

"SELECT course,year FROM user_profile WHERE user_id=(SELECT id FROM users WHERE email=?)"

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

if(rs.next()){

response
.getWriter()
.write(

"{\"course\":\""

+

rs.getString(
"course"
)

+

"\","

+

"\"year\":\""

+

rs.getString(
"year"
)

+

"\"}"

);

}else{

response
.getWriter()
.write(
"{}"
);

}

}catch(Exception e){

e.printStackTrace();

response.setContentType(
"text/plain"
);

response
.getWriter()
.write(

"ERROR -> "

+

e.getClass()
.getSimpleName()

+

" : "

+

e.getMessage()

);

}

}

}
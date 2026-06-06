package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/deleteTracker")

public class DeleteTrackerServlet
extends HttpServlet{

@Override

protected void doPost(

HttpServletRequest request,

HttpServletResponse response

)

throws IOException{

try{

String id =

request.getParameter(
"id"
);

Connection con =

DBConnection.getConnection();

PreparedStatement ps =

con.prepareStatement(

"DELETE FROM tracker_entries WHERE id=?"

);

ps.setString(
1,
id
);

ps.executeUpdate();

response
.getWriter()
.write(
"deleted"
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

}
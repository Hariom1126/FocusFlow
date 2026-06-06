package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/tracker")

public class TrackerServlet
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

String notes =

request.getParameter(
"notes"
);

String targets =

request.getParameter(
"targets"
);

String reason =

request.getParameter(
"reason"
);

Connection con =

DBConnection.getConnection();
PreparedStatement checkPs =

con.prepareStatement(

"SELECT id FROM tracker_entries " +

"WHERE user_id=(SELECT id FROM users WHERE email=?) " +

"AND entry_date=CURDATE()"

);

checkPs.setString(
1,
email
);

ResultSet rs =

checkPs.executeQuery();
System.out.println(
"CHECK QUERY EXECUTED"
);

if(rs.next()){
    System.out.println(
"UPDATE MODE"
);

PreparedStatement updatePs =

con.prepareStatement(

"UPDATE tracker_entries " +

"SET notes=?, targets=?, reason=? " +

"WHERE id=?"

);

updatePs.setString(
1,
notes
);

updatePs.setString(
2,
targets
);

updatePs.setString(
3,
reason
);

updatePs.setInt(
4,
rs.getInt("id")
);

updatePs.executeUpdate();

}else{
    System.out.println(
"INSERT MODE"
);

PreparedStatement insertPs =

con.prepareStatement(

"INSERT INTO tracker_entries" +

"(user_id,notes,targets,reason,entry_date) " +

"VALUES(" +

"(SELECT id FROM users WHERE email=?)," +

"?,?,?,CURDATE())"

);

insertPs.setString(
1,
email
);

insertPs.setString(
2,
notes
);

insertPs.setString(
3,
targets
);

insertPs.setString(
4,
reason
);

insertPs.executeUpdate();

}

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

"SELECT id,notes,targets,reason,entry_date FROM tracker_entries WHERE user_id=(SELECT id FROM users WHERE email=?) ORDER BY id DESC"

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

String json = "[";

while(rs.next()){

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

"\"notes\":\""

+

rs.getString(
"notes"
)
.replace("\"","\\\"")
.replace("\n"," ")

+

"\","

+

"\"targets\":\""

+

rs.getString(
"targets"
)
.replace("\"","\\\"")
.replace("\n"," ")

+

"\","

+

"\"reason\":\""

+

rs.getString(
"reason"
)
.replace("\"","\\\"")
.replace("\n"," ")

+

"\","

+

"\"date\":\""

+

rs.getString(
"entry_date"
)

+

"\""

+

"},";

}

if(json.endsWith(",")){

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
package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/nextDayTarget")
public class NextDayTargetServlet extends HttpServlet {

    @Override
    protected void doPost(
            HttpServletRequest request,
            HttpServletResponse response)
            throws ServletException, IOException {

        try {

            String email =
                    (String) request
                            .getSession()
                            .getAttribute("userEmail");

            String date =
                    request.getParameter("date");

            String target =
                    request.getParameter("target");

            Connection con =
                    DBConnection.getConnection();

            PreparedStatement ps =
                    con.prepareStatement(

                    "INSERT INTO next_day_targets " +
                    "(user_id,target_date,target_text) " +
                    "VALUES(" +
                    "(SELECT id FROM users WHERE email=?)," +
                    "?," +
                    "?)"

                    );

            ps.setString(1, email);
            ps.setString(2, date);
            ps.setString(3, target);

            ps.executeUpdate();

            response.getWriter().write("saved");

        } catch(Exception e){

            e.printStackTrace();

            response.getWriter().write("error");
        }
    }

    @Override
    protected void doGet(
            HttpServletRequest request,
            HttpServletResponse response)
            throws ServletException, IOException {

        try {

            String email =
                    (String) request
                            .getSession()
                            .getAttribute("userEmail");

            Connection con =
                    DBConnection.getConnection();

            PreparedStatement ps =
                    con.prepareStatement(

                    "SELECT id,target_date,target_text " +
                    "FROM next_day_targets " +
                    "WHERE user_id=(" +
                    "SELECT id FROM users " +
                    "WHERE email=?) " +
                    "ORDER BY target_date"

                    );

            ps.setString(1, email);

            ResultSet rs =
                    ps.executeQuery();

            response.setContentType(
                    "application/json");

            String json = "[";

            while(rs.next()){

                json +=

                "{"

                +

                "\"id\":\""

                +

                rs.getString("id")

                +

                "\","

                +

                "\"date\":\""

                +

                rs.getString("target_date")

                +

                "\","

                +

                "\"text\":\""

                +

                rs.getString("target_text")
                .replace("\"","\\\"")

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

            response.getWriter()
                    .write(json);

        } catch(Exception e){

            e.printStackTrace();

            response.getWriter()
                    .write("[]");
        }
    }
}
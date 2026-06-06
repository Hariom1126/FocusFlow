package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/deleteNextDayTarget")
public class DeleteNextDayTargetServlet extends HttpServlet {

    @Override
    protected void doPost(
            HttpServletRequest request,
            HttpServletResponse response)
            throws IOException {

        try {

            String email =

                    (String)

                    request.getSession()
                           .getAttribute(
                               "userEmail"
                           );

            String id =

                    request.getParameter(
                        "id"
                    );

            Connection con =

                    DBConnection
                    .getConnection();

            PreparedStatement ps =

                    con.prepareStatement(

                    "DELETE FROM next_day_targets " +

                    "WHERE id=? " +

                    "AND user_id=(" +

                    "SELECT id FROM users " +

                    "WHERE email=?)"

                    );

            ps.setString(1,id);

            ps.setString(2,email);

            int rows =

                    ps.executeUpdate();

            if(rows > 0){

                response.getWriter()
                        .write(
                            "deleted"
                        );

            }else{

                response.getWriter()
                        .write(
                            "not_found"
                        );
            }

        }catch(Exception e){

            e.printStackTrace();

            response.getWriter()
                    .write(
                        "error"
                    );
        }
    }
}
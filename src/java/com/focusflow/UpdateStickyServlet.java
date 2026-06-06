package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/updateSticky")
public class UpdateStickyServlet extends HttpServlet {

    @Override
    protected void doPost(
            HttpServletRequest request,
            HttpServletResponse response)
            throws IOException {

        try {

            String email =
                    (String) request.getSession()
                            .getAttribute("userEmail");

            String id =
                    request.getParameter("id");

            String note =
                    request.getParameter("note");

            Connection con =
                    DBConnection.getConnection();

            PreparedStatement ps =
                    con.prepareStatement(

                    "UPDATE sticky_notes " +
                    "SET note_text=? " +
                    "WHERE id=? " +
                    "AND user_id=(" +
                    "SELECT id FROM users " +
                    "WHERE email=?)"

                    );

            ps.setString(1, note);
            ps.setString(2, id);
            ps.setString(3, email);

            int rows = ps.executeUpdate();

            if(rows > 0){

                response.getWriter()
                        .write("updated");

            }else{

                response.getWriter()
                        .write("not_found");
            }

        } catch(Exception e){

            e.printStackTrace();

            response.getWriter()
                    .write("error");
        }
    }
}
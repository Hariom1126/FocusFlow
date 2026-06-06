package com.focusflow;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/streak")

public class StreakServlet
extends HttpServlet{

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

            "SELECT streak_count " +

            "FROM user_streak " +

            "WHERE user_id=(" +

            "SELECT id FROM users WHERE email=?" +

            ")"

            );

            ps.setString(
                1,
                email
            );

            ResultSet rs =

            ps.executeQuery();

            int streak = 0;

            if(rs.next()){

                streak =
                rs.getInt(
                    "streak_count"
                );

            }

            response.getWriter()
            .write(
                String.valueOf(streak)
            );

        }catch(Exception e){

            e.printStackTrace();

            response.getWriter()
            .write("0");

        }

    }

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

            int streak =

            Integer.parseInt(

            request.getParameter(
                "streak"
            )

            );

            Connection con =

            DBConnection.getConnection();

            PreparedStatement checkPs =

            con.prepareStatement(

            "SELECT user_id " +

            "FROM user_streak " +

            "WHERE user_id=(" +

            "SELECT id FROM users WHERE email=?" +

            ")"

            );

            checkPs.setString(
                1,
                email
            );

            ResultSet rs =

            checkPs.executeQuery();

            if(rs.next()){

                PreparedStatement updatePs =

                con.prepareStatement(

                "UPDATE user_streak " +

                "SET streak_count=?, " +

                "last_updated=CURDATE() " +

                "WHERE user_id=(" +

                "SELECT id FROM users WHERE email=?" +

                ")"

                );

                updatePs.setInt(
                    1,
                    streak
                );

                updatePs.setString(
                    2,
                    email
                );

                updatePs.executeUpdate();

            }else{

                PreparedStatement insertPs =

                con.prepareStatement(

                "INSERT INTO user_streak " +

                "(user_id,streak_count,last_updated) " +

                "VALUES(" +

                "(SELECT id FROM users WHERE email=?)," +

                "?,CURDATE())"

                );

                insertPs.setString(
                    1,
                    email
                );

                insertPs.setInt(
                    2,
                    streak
                );

                insertPs.executeUpdate();

            }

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

}
package com.focusflow;

import java.io.IOException;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.sql.Connection;

import java.sql.PreparedStatement;

import java.sql.ResultSet;
import jakarta.servlet.http.HttpSession;

@WebServlet("/login")

public class LoginServlet extends HttpServlet {

    @Override

    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {
        DBConnection.getConnection();

        String email =
                request.getParameter("email");

        String password =
                request.getParameter("password");

        try{

            Connection con =
            DBConnection.getConnection();

            String query =
                "SELECT * FROM users WHERE email=? AND password=?";

            PreparedStatement ps =
                    con.prepareStatement(query);

            ps.setString(1, email);

            ps.setString(2, password);

            ResultSet rs =
                     ps.executeQuery();

        if(rs.next()){
            HttpSession session =
                    request.getSession();

            session.setAttribute(
                    "userName",
                    rs.getString("name")
);

session.setAttribute(
        "userEmail",
        rs.getString("email")
);
session.setAttribute(

"currentUser",

rs.getString(
"email"
)

);
            response.sendRedirect(

                request.getContextPath()

                + "/dashboard.jsp"

            );

        }else{

            response.getWriter()
                .println(
                    "Invalid Email or Password 😭"
                );
    }
        }catch(Exception e){

    response.getWriter().println(e);

    e.printStackTrace();
}
    }
}
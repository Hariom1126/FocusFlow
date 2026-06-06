package com.focusflow;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.net.HttpURLConnection;
import java.net.URL;

@WebServlet("/ai-chat")
public class AIChatServlet extends HttpServlet {

    private static final String API_KEY =
        System.getenv("GROQ_API_KEY");

    @Override
    protected void doPost(
            HttpServletRequest request,
            HttpServletResponse response
    ) throws ServletException, IOException {

        String userMessage =
                request.getParameter("message");
        if(API_KEY == null || API_KEY.isEmpty()){

    response.setContentType("text/plain");

    response.getWriter().write(
            "Groq API Key not configured."
    );

    return;
}

String apiUrl =
"https://api.groq.com/openai/v1/chat/completions";

        URL url = new URL(apiUrl);

        HttpURLConnection conn =
                (HttpURLConnection) url.openConnection();

        conn.setRequestMethod("POST");


conn.setRequestProperty(
        "Content-Type",
        "application/json"
);

conn.setDoOutput(true);

conn.setRequestProperty(
    "Authorization",
    "Bearer " + API_KEY
);

    JsonObject message = new JsonObject();

message.addProperty(
    "role",
    "user"
);

message.addProperty(
    "content",
    userMessage
);

JsonArray messages =
        new JsonArray();

messages.add(message);

JsonObject requestBody =
        new JsonObject();

requestBody.addProperty(
"model",
"llama-3.3-70b-versatile"
);

requestBody.add(
    "messages",
    messages
);
    conn.connect();
        OutputStream os =
                conn.getOutputStream();

        os.write(
                requestBody.toString().getBytes()
        );

        os.flush();
        os.close();

BufferedReader br;

if(conn.getResponseCode() >= 400){

    br = new BufferedReader(
    new InputStreamReader(
    conn.getErrorStream()
    )
    );

}else{

    br = new BufferedReader(
    new InputStreamReader(
    conn.getInputStream()
    )
    );
}

        StringBuilder result =
                new StringBuilder();

        String line;

        while((line = br.readLine()) != null){

            result.append(line);
        }

        br.close();
        System.out.println(result.toString());

        JsonObject jsonResponse =
                JsonParser.parseString(
                        result.toString()
                ).getAsJsonObject();

response.setContentType("text/plain");

if(jsonResponse.has("choices")){

    String aiText =
            jsonResponse
            .getAsJsonArray("choices")
            .get(0)
            .getAsJsonObject()
            .getAsJsonObject("message")
            .get("content")
            .getAsString();

    response.getWriter().write(aiText);

}else{

    response.getWriter().write(
        "AI Error: " + result.toString()
    );
}
    }
}
package com.example.QAi.service;

// File: UserService.java

public class UserService {

    public boolean registerUser(String username, String email, int age) {
        if (username == null || username.isEmpty()) {
            return false;
        }

        if (email == null || !email.contains("@")) {
            return false;
        }

        if (age < 18 || age > 60) {
            return false;
        }

        // Simulate successful registration
        return true;
    }

    public String loginUser(String username, String password) {
        if (username == null || password == null) {
            return "Invalid input";
        }

        if (username.equals("admin") && password.equals("admin123")) {
            return "Login successful";
        }

        return "Invalid credentials";
    }
}
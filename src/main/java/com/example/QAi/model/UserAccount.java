package com.example.QAi.model;

public class UserAccount {

    private String userId;
    private double balance;
    private boolean active;

    public UserAccount(String userId, double balance, boolean active) {
        this.userId = userId;
        this.balance = balance;
        this.active = active;
    }

    public UserAccount() {

    }

    public double getBalance() {
        return balance;
    }

    public boolean isActive() {
        return active;
    }

    public void debit(double amount) {
        this.balance -= amount;
    }
}
package com.example.QAi.service;

import com.example.QAi.model.UserAccount;
import com.example.QAi.repo.PaymentRepository;

import java.util.Optional;

public class PaymentService {

    private PaymentRepository paymentRepository;

    public PaymentService(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    public String processPayment(String userId, double amount, String paymentMethod) {

        // Input validation
        if (userId == null || userId.isBlank()) {
            throw new IllegalArgumentException("User ID cannot be empty");
        }

        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be greater than zero");
        }

        if (paymentMethod == null) {
            throw new IllegalArgumentException("Payment method required");
        }

        // Business logic
        if (amount > 10000) {
            return "Payment declined: Amount exceeds limit";
        }

        if (paymentMethod.equalsIgnoreCase("CARD")) {
            return processCardPayment(userId, amount);
        } else if (paymentMethod.equalsIgnoreCase("UPI")) {
            return processUpiPayment(userId, amount);
        } else {
            return "Unsupported payment method";
        }
    }

    private String processCardPayment(String userId, double amount) {

        Optional<UserAccount> user = paymentRepository.findUser(userId);

        if (user.isEmpty()) {
            return "User not found";
        }

        if (!user.get().isActive()) {
            return "User account inactive";
        }

        if (user.get().getBalance() < amount) {
            return "Insufficient balance";
        }

        user.get().debit(amount);
        paymentRepository.save(user.get());

        return "Card payment successful";
    }

    private String processUpiPayment(String userId, double amount) {

        Optional<UserAccount> user = paymentRepository.findUser(userId);

        if (user.isEmpty()) {
            return "User not found";
        }

        if (!user.get().isActive()) {
            return "User account inactive";
        }

        // Simulate UPI limit
        if (amount > 5000) {
            return "UPI limit exceeded";
        }

        return "UPI payment successful";
    }
}
package com.example.QAi.repo;


import com.example.QAi.model.UserAccount;

import java.util.Optional;

public interface PaymentRepository {
    Optional<UserAccount> findUser(String userId);
    void save(UserAccount user);
}
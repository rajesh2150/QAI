
package com.example.test.services;

import com.example.QAi.model.UserAccount;
import com.example.QAi.repo.PaymentRepository;
import com.example.QAi.service.PaymentService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PaymentServiceTest {

    @Mock
    private PaymentRepository paymentRepository;

    @InjectMocks
    private PaymentService paymentService;

    private static final String USER_ID = "user123";

    @Nested
    @DisplayName("processPayment - Happy Paths")
    class HappyPaths {

        @Test
        @DisplayName("Card payment successful")
        void processCardPaymentSuccess() {
            UserAccount user = mock(UserAccount.class);
            when(user.isActive()).thenReturn(true);
            when(user.getBalance()).thenReturn(2000.0);
            when(paymentRepository.findUser(USER_ID)).thenReturn(Optional.of(user));

            String result = paymentService.processPayment(USER_ID, 1500.0, "CARD");

            assertEquals("Card payment successful", result);
            verify(user).debit(1500.0);
            verify(paymentRepository).save(user);
        }

        @Test
        @DisplayName("UPI payment successful")
        void processUpiPaymentSuccess() {
            UserAccount user = mock(UserAccount.class);
            when(user.isActive()).thenReturn(true);
            when(paymentRepository.findUser(USER_ID)).thenReturn(Optional.of(user));

            String result = paymentService.processPayment(USER_ID, 3000.0, "UPI");

            assertEquals("UPI payment successful", result);
            verify(paymentRepository, never()).save(any());
        }

        @Test
        @DisplayName("Supported payment method case-insensitivity")
        void paymentMethodCaseInsensitive() {
            UserAccount user = mock(UserAccount.class);
            when(user.isActive()).thenReturn(true);
            when(user.getBalance()).thenReturn(5000.0);
            when(paymentRepository.findUser(USER_ID)).thenReturn(Optional.of(user));

            String result = paymentService.processPayment(USER_ID, 1000.0, "cArD");

            assertEquals("Card payment successful", result);
        }
    }

    @Nested
    @DisplayName("processPayment - Edge Cases")
    class EdgeCases {

        @Test
        @DisplayName("Amount exactly at limit returns success")
        void amountAtLimit() {
            UserAccount user = mock(UserAccount.class);
            when(user.isActive()).thenReturn(true);
            when(user.getBalance()).thenReturn(10000.0);
            when(paymentRepository.findUser(USER_ID)).thenReturn(Optional.of(user));

            String result = paymentService.processPayment(USER_ID, 10000.0, "CARD");

            assertEquals("Card payment successful", result);
        }

        @Test
        @DisplayName("Amount just above limit is declined")
        void amountAboveLimit() {
            String result = paymentService.processPayment(USER_ID, 10000.01, "CARD");
            assertEquals("Payment declined: Amount exceeds limit", result);
        }

        @Test
        @DisplayName("UPI amount exactly at UPI limit succeeds")
        void upiAmountAtLimit() {
            UserAccount user = mock(UserAccount.class);
            when(user.isActive()).thenReturn(true);
            when(paymentRepository.findUser(USER_ID)).thenReturn(Optional.of(user));

            String result = paymentService.processPayment(USER_ID, 5000.0, "UPI");
            assertEquals("UPI payment successful", result);
        }

        @Test
        @DisplayName("UPI amount just above limit fails")
        void upiAmountAboveLimit() {
            UserAccount user = mock(UserAccount.class);
            when(user.isActive()).thenReturn(true);
            when(paymentRepository.findUser(USER_ID)).thenReturn(Optional.of(user));

            String result = paymentService.processPayment(USER_ID, 5000.01, "UPI");
            assertEquals("UPI limit exceeded", result);
        }

        @Test
        @DisplayName("Unsupported payment method")
        void unsupportedPaymentMethod() {
            String result = paymentService.processPayment(USER_ID, 100.0, "CASH");
            assertEquals("Unsupported payment method", result);
        }

        @Test
        @DisplayName("Blank userId treated as invalid")
        void blankUserId() {
            IllegalArgumentException ex = assertThrows(IllegalArgumentException.class,
                    () -> paymentService.processPayment("   ", 100.0, "CARD"));
            assertEquals("User ID cannot be empty", ex.getMessage());
        }
    }

    @Nested
    @DisplayName("processPayment - Exception Cases")
    class ExceptionCases {

        @Test
        @DisplayName("Null userId throws IllegalArgumentException")
        void nullUserId() {
            IllegalArgumentException ex = assertThrows(IllegalArgumentException.class,
                    () -> paymentService.processPayment(null, 100.0, "CARD"));
            assertEquals("User ID cannot be empty", ex.getMessage());
        }

        @Test
        @DisplayName("Zero amount throws IllegalArgumentException")
        void zeroAmount() {
            IllegalArgumentException ex = assertThrows(IllegalArgumentException.class,
                    () -> paymentService.processPayment(USER_ID, 0.0, "CARD"));
            assertEquals("Amount must be greater than zero", ex.getMessage());
        }

        @Test
        @DisplayName("Negative amount throws IllegalArgumentException")
        void negativeAmount() {
            IllegalArgumentException ex = assertThrows(IllegalArgumentException.class,
                    () -> paymentService.processPayment(USER_ID, -50.0, "CARD"));
            assertEquals("Amount must be greater than zero", ex.getMessage());
        }

        @Test
        @DisplayName("Null paymentMethod throws IllegalArgumentException")
        void nullPaymentMethod() {
            IllegalArgumentException ex = assertThrows(IllegalArgumentException.class,
                    () -> paymentService.processPayment(USER_ID, 100.0, null));
            assertEquals("Payment method required", ex.getMessage());
        }
    }

    @Nested
    @DisplayName("processCardPayment - Specific Scenarios")
    class CardSpecificScenarios {

        @Test
        @DisplayName("User not found returns appropriate message")
        void userNotFound() {
            when(paymentRepository.findUser(USER_ID)).thenReturn(Optional.empty());

            String result = paymentService.processPayment(USER_ID, 100.0, "CARD");

            assertEquals("User not found", result);
            verify(paymentRepository, never()).save(any());
        }

        @Test
        @DisplayName("Inactive user account")
        void inactiveUser() {
            UserAccount user = mock(UserAccount.class);
            when(user.isActive()).thenReturn(false);
            when(paymentRepository.findUser(USER_ID)).thenReturn(Optional.of(user));

            String result = paymentService.processPayment(USER_ID, 100.0, "CARD");

            assertEquals("User account inactive", result);
            verify(paymentRepository, never()).save(any());
        }

        @Test
        @DisplayName("Insufficient balance")
        void insufficientBalance() {
            UserAccount user = mock(UserAccount.class);
            when(user.isActive()).thenReturn(true);
            when(user.getBalance()).thenReturn(50.0);
            when(paymentRepository.findUser(USER_ID)).thenReturn(Optional.of(user));

            String result = paymentService.processPayment(USER_ID, 100.0, "CARD");

            assertEquals("Insufficient balance", result);
            verify(paymentRepository, never()).save(any());
        }
    }

    @Nested
    @DisplayName("processUpiPayment - Specific Scenarios")
    class UpiSpecificScenarios {

        @Test
        @DisplayName("User not found for UPI")
        void userNotFound() {
            when(paymentRepository.findUser(USER_ID)).thenReturn(Optional.empty());

            String result = paymentService.processPayment(USER_ID, 100.0, "UPI");

            assertEquals("User not found", result);
        }

        @Test
        @DisplayName("Inactive user for UPI")
        void inactiveUser() {
            UserAccount user = mock(UserAccount.class);
            when(user.isActive()).thenReturn(false);
            when(paymentRepository.findUser(USER_ID)).thenReturn(Optional.of(user));

            String result = paymentService.processPayment(USER_ID, 100.0, "UPI");

            assertEquals("User account inactive", result);
        }
    }
}

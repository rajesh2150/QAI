package com.example.test.model;

import static org.junit.jupiter.api.Assertions.*;

import com.example.QAi.model.UserAccount;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class UserAccountTest {

    @Nested
    @DisplayName("getBalance() tests")
    class GetBalanceTests {

        @Test
        @DisplayName("Happy path: returns correct balance")
        void testGetBalance_HappyPath() {
            UserAccount account = new UserAccount("user1", 150.0, true);
            assertEquals(150.0, account.getBalance(), 0.0001);
        }
    }

    @Nested
    @DisplayName("isActive() tests")
    class IsActiveTests {

        @Test
        @DisplayName("Happy path: active account")
        void testIsActive_True() {
            UserAccount account = new UserAccount("user2", 0.0, true);
            assertTrue(account.isActive());
        }

        @Test
        @DisplayName("Edge case: inactive account")
        void testIsActive_False() {
            UserAccount account = new UserAccount("user3", 0.0, false);
            assertFalse(account.isActive());
        }
    }

    @Nested
    @DisplayName("debit(double) tests")
    class DebitTests {

        @Test
        @DisplayName("Happy path: debit reduces balance")
        void testDebit_HappyPath() {
            UserAccount account = new UserAccount("user4", 200.0, true);
            account.debit(50.0);
            assertEquals(150.0, account.getBalance(), 0.0001);
        }

        @Test
        @DisplayName("Edge case: debit zero amount")
        void testDebit_ZeroAmount() {
            UserAccount account = new UserAccount("user5", 75.0, true);
            account.debit(0.0);
            assertEquals(75.0, account.getBalance(), 0.0001);
        }

        @Test
        @DisplayName("Edge case: debit negative amount (balance increases)")
        void testDebit_NegativeAmount() {
            UserAccount account = new UserAccount("user6", 80.0, true);
            account.debit(-20.0);
            assertEquals(100.0, account.getBalance(), 0.0001);
        }

        @Test
        @DisplayName("Edge case: debit large amount resulting in negative balance")
        void testDebit_LargeAmount() {
            UserAccount account = new UserAccount("user7", 500.0, true);
            account.debit(1_000_000_000.0);
            assertEquals(-999_999_500.0, account.getBalance(), 0.0001);
        }

        @Test
        @DisplayName("Exception case: ensure debit does not throw for valid input")
        void testDebit_NoException() {
            UserAccount account = new UserAccount("user8", 100.0, true);
            assertDoesNotThrow(() -> account.debit(10.0));
            assertEquals(90.0, account.getBalance(), 0.0001);
        }

        @Test
        @DisplayName("Edge case: debit with NaN amount results in NaN balance")
        void testDebit_NaNAmount() {
            UserAccount account = new UserAccount("user9", 123.45, true);
            account.debit(Double.NaN);
            assertTrue(Double.isNaN(account.getBalance()));
        }
    }
}

package com.example.test.services;

import com.example.QAi.service.UserService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    private final UserService userService = new UserService();

    @Nested
    @DisplayName("registerUser")
    class RegisterUserTests {

        @Test
        @DisplayName("Happy path: valid input")
        void shouldRegisterUserWhenAllInputsValid() {
            boolean result = userService.registerUser("john_doe", "john@example.com", 30);
            assertTrue(result, "Expected registration to succeed with valid inputs");
        }

        @Test
        @DisplayName("Edge case: username null")
        void shouldFailWhenUsernameIsNull() {
            boolean result = userService.registerUser(null, "john@example.com", 30);
            assertFalse(result, "Expected registration to fail when username is null");
        }

        @Test
        @DisplayName("Edge case: username empty")
        void shouldFailWhenUsernameIsEmpty() {
            boolean result = userService.registerUser("", "john@example.com", 30);
            assertFalse(result, "Expected registration to fail when username is empty");
        }

        @Test
        @DisplayName("Edge case: email null")
        void shouldFailWhenEmailIsNull() {
            boolean result = userService.registerUser("john_doe", null, 30);
            assertFalse(result, "Expected registration to fail when email is null");
        }

        @Test
        @DisplayName("Edge case: email without '@'")
        void shouldFailWhenEmailMissingAtSymbol() {
            boolean result = userService.registerUser("john_doe", "johnexample.com", 30);
            assertFalse(result, "Expected registration to fail when email lacks '@'");
        }

        @Test
        @DisplayName("Edge case: age below minimum")
        void shouldFailWhenAgeBelowMinimum() {
            boolean result = userService.registerUser("john_doe", "john@example.com", 17);
            assertFalse(result, "Expected registration to fail when age is below 18");
        }

        @Test
        @DisplayName("Edge case: age at minimum")
        void shouldSucceedWhenAgeAtMinimum() {
            boolean result = userService.registerUser("john_doe", "john@example.com", 18);
            assertTrue(result, "Expected registration to succeed when age is exactly 18");
        }

        @Test
        @DisplayName("Edge case: age at maximum")
        void shouldSucceedWhenAgeAtMaximum() {
            boolean result = userService.registerUser("john_doe", "john@example.com", 60);
            assertTrue(result, "Expected registration to succeed when age is exactly 60");
        }

        @Test
        @DisplayName("Edge case: age above maximum")
        void shouldFailWhenAgeAboveMaximum() {
            boolean result = userService.registerUser("john_doe", "john@example.com", 61);
            assertFalse(result, "Expected registration to fail when age is above 60");
        }
    }

    @Nested
    @DisplayName("loginUser")
    class LoginUserTests {

        @Test
        @DisplayName("Happy path: correct credentials")
        void shouldLoginSuccessfullyWithValidCredentials() {
            String result = userService.loginUser("admin", "admin123");
            assertEquals("Login successful", result);
        }

        @Test
        @DisplayName("Edge case: null username")
        void shouldReturnInvalidInputWhenUsernameIsNull() {
            String result = userService.loginUser(null, "admin123");
            assertEquals("Invalid input", result);
        }

        @Test
        @DisplayName("Edge case: null password")
        void shouldReturnInvalidInputWhenPasswordIsNull() {
            String result = userService.loginUser("admin", null);
            assertEquals("Invalid input", result);
        }

        @Test
        @DisplayName("Edge case: both username and password null")
        void shouldReturnInvalidInputWhenBothInputsNull() {
            String result = userService.loginUser(null, null);
            assertEquals("Invalid input", result);
        }

        @Test
        @DisplayName("Exception case: incorrect credentials")
        void shouldReturnInvalidCredentialsWhenWrongPassword() {
            String result = userService.loginUser("admin", "wrongPass");
            assertEquals("Invalid credentials", result);
        }

        @Test
        @DisplayName("Exception case: incorrect username")
        void shouldReturnInvalidCredentialsWhenWrongUsername() {
            String result = userService.loginUser("user", "admin123");
            assertEquals("Invalid credentials", result);
        }

        @Test
        @DisplayName("Exception case: both username and password incorrect")
        void shouldReturnInvalidCredentialsWhenBothWrong() {
            String result = userService.loginUser("user", "pass");
            assertEquals("Invalid credentials", result);
        }
    }
}

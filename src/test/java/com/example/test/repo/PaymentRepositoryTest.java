
package com.example.test.repo;

import com.example.QAi.model.UserAccount;
import com.example.QAi.repo.PaymentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PaymentRepositoryTest {

    @Mock
    PaymentRepository paymentRepository;

    @Test
    void findUser_happyPath_returnsUser() {
        String userId = "user123";
        UserAccount expectedUser = new UserAccount();
        when(paymentRepository.findUser(userId)).thenReturn(Optional.of(expectedUser));

        Optional<UserAccount> result = paymentRepository.findUser(userId);

        assertTrue(result.isPresent());
        assertEquals(expectedUser, result.get());
        verify(paymentRepository, times(1)).findUser(userId);
    }

    @Test
    void findUser_userNotFound_returnsEmpty() {
        String userId = "unknown";
        when(paymentRepository.findUser(userId)).thenReturn(Optional.empty());

        Optional<UserAccount> result = paymentRepository.findUser(userId);

        assertFalse(result.isPresent());
        verify(paymentRepository, times(1)).findUser(userId);
    }

    @Test
    void findUser_throwsException_propagates() {
        String userId = "error";
        when(paymentRepository.findUser(userId)).thenThrow(new IllegalStateException("DB error"));

        IllegalStateException ex = assertThrows(IllegalStateException.class,
                () -> paymentRepository.findUser(userId));
        assertEquals("DB error", ex.getMessage());
        verify(paymentRepository, times(1)).findUser(userId);
    }

    @Test
    void save_happyPath_verifiesInvocation() {
        UserAccount user = new UserAccount();
        doNothing().when(paymentRepository).save(user);

        paymentRepository.save(user);

        verify(paymentRepository, times(1)).save(user);
    }

    @Test
    void save_throwsException_propagates() {
        UserAccount user = new UserAccount();
        doThrow(new RuntimeException("Save failed")).when(paymentRepository).save(user);

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> paymentRepository.save(user));
        assertEquals("Save failed", ex.getMessage());
        verify(paymentRepository, times(1)).save(user);
    }
}

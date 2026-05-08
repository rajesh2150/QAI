
package com.example.test;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import com.example.QAi.QAiApplication;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.MockedStatic;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.boot.SpringApplication;

@ExtendWith(MockitoExtension.class)
class QAiApplicationTest {

    @Nested
    @DisplayName("main(String[])")
    class MainMethod {

        @Test
        @DisplayName("Happy path: SpringApplication.run is invoked with correct arguments")
        void happyPath() {
            String[] args = {"arg1", "arg2"};
            try (MockedStatic<SpringApplication> mockedSpring = mockStatic(SpringApplication.class)) {
                mockedSpring.when(() -> SpringApplication.run(QAiApplication.class, args))
                            .thenReturn(null);

                QAiApplication.main(args);

                mockedSpring.verify(() -> SpringApplication.run(QAiApplication.class, args), times(1));
            }
        }

        @Test
        @DisplayName("Edge case: null args array")
        void nullArgs() {
            String[] args = null;
            try (MockedStatic<SpringApplication> mockedSpring = mockStatic(SpringApplication.class)) {
                mockedSpring.when(() -> SpringApplication.run(QAiApplication.class, args))
                            .thenReturn(null);

                QAiApplication.main(args);

                mockedSpring.verify(() -> SpringApplication.run(QAiApplication.class, args), times(1));
            }
        }

        @Test
        @DisplayName("Exception case: SpringApplication.run throws RuntimeException")
        void springApplicationThrowsException() {
            String[] args = {"test"};
            RuntimeException expected = new RuntimeException("boot failure");
            try (MockedStatic<SpringApplication> mockedSpring = mockStatic(SpringApplication.class)) {
                mockedSpring.when(() -> SpringApplication.run(QAiApplication.class, args))
                            .thenThrow(expected);

                RuntimeException actual = assertThrows(RuntimeException.class, () -> QAiApplication.main(args));
                assertSame(expected, actual);
                mockedSpring.verify(() -> SpringApplication.run(QAiApplication.class, args), times(1));
            }
        }
    }
}

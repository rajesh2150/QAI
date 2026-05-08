package com.example.QAi.tools;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.github.cdimascio.dotenv.Dotenv;

import java.io.IOException;
import java.net.URI;
import java.net.http.*;
import java.nio.file.*;
import java.util.*;

public class TestGenerator {

    Dotenv dotenv = Dotenv.load();

    String API_KEY = dotenv.get("GROQ_API_KEY");


    public static void main(String[] args) throws IOException {

        String sourceDir = "src/main/java";
        String testDir = "src/test/java";

        Files.createDirectories(Paths.get(testDir));

        Files.walk(Paths.get(sourceDir))
                .filter(path -> path.toString().endsWith(".java"))
                .forEach(path -> {
                    try {
                        processFile(path, testDir);
                    } catch (Exception e) {
                        System.err.println("❌ Error processing file: " + path);
                        e.printStackTrace();
                    }
                });
    }

    private static void processFile(Path filePath, String testDir) throws Exception {

        System.out.println("📂 Processing: " + filePath);

        String code = Files.readString(filePath);

        String prompt = buildPrompt(code);

        String aiResponse = callAI(prompt);

        if (aiResponse == null || aiResponse.isBlank()) {
            System.err.println("⚠️ Empty response for: " + filePath);
            return;
        }

        String className = filePath.getFileName().toString().replace(".java", "");
        Path outputPath = Paths.get(testDir, className + "Test.java");

        Files.writeString(outputPath, aiResponse);

        System.out.println("✅ Generated: " + outputPath);
    }

    private static String buildPrompt(String code) {
        return """
You are a senior Java SDET.

Generate a COMPLETE JUnit 5 test class using Mockito.

STRICT RULES:
- Cover ALL methods
- Include:
  1. Happy path
  2. Edge cases
  3. Exception cases
- Use @ExtendWith(MockitoExtension.class)
- Use proper assertions
- Mock dependencies correctly
- Generate compilable code
- DO NOT include explanation
- ONLY return Java code

Java Code:
""" + code;
    }

    private static String callAI(String prompt) throws Exception {
        Dotenv dotenv = Dotenv.load();
        String API_KEY = dotenv.get("GROQ_API_KEY");

        ObjectMapper mapper = new ObjectMapper();

        Map<String, Object> request = new HashMap<>();
        request.put("model", "openai/gpt-oss-120b");

        List<Map<String, String>> messages = new ArrayList<>();
        messages.add(Map.of("role", "user", "content", prompt));

        request.put("messages", messages);
        request.put("temperature", 0.2);

        String requestBody = mapper.writeValueAsString(request);

        HttpRequest httpRequest = HttpRequest.newBuilder()
                .uri(URI.create("https://api.groq.com/openai/v1/chat/completions"))
                .header("Authorization", "Bearer " + API_KEY)
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(requestBody))
                .build();

        HttpResponse<String> response = HttpClient.newHttpClient()
                .send(httpRequest, HttpResponse.BodyHandlers.ofString());

        String responseBody = response.body();

        System.out.println("🔍 API RESPONSE:\n" + responseBody);

        JsonNode jsonNode = mapper.readTree(responseBody);

        // ✅ SAFE parsing
        if (jsonNode.has("choices") &&
                jsonNode.get("choices").isArray() &&
                jsonNode.get("choices").size() > 0) {

            return jsonNode.get("choices")
                    .get(0)
                    .get("message")
                    .get("content")
                    .asText();

        } else if (jsonNode.has("error")) {

            System.err.println("❌ API ERROR: " + jsonNode.get("error").toString());
            return null;

        } else {
            throw new RuntimeException("Unexpected API response: " + responseBody);
        }
    }
}
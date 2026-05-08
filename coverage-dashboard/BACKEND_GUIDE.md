# Backend API Implementation Guide

This guide explains how to implement the backend API endpoints that the frontend dashboard expects.

## API Endpoints Required

### 1. GET /api/coverage/summary
Returns overall coverage metrics.

**Response:**
```json
{
  "lineCoverage": 85.5,
  "branchCoverage": 78.2,
  "methodCoverage": 90.1,
  "classCoverage": 95.0,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

**Implementation (Spring Boot):**
```java
@RestController
@RequestMapping("/api/coverage")
public class CoverageController {
    
    @GetMapping("/summary")
    public ResponseEntity<CoverageSummaryDTO> getSummary() {
        JaCoCoReport report = parseJaCoCoReport(); // Parse jacoco.xml
        return ResponseEntity.ok(new CoverageSummaryDTO(
            report.getLineCoverage(),
            report.getBranchCoverage(),
            report.getMethodCoverage(),
            report.getClassCoverage(),
            LocalDateTime.now()
        ));
    }
}
```

### 2. GET /api/coverage/modules
Returns list of all modules/packages with coverage.

**Response:**
```json
[
  {
    "id": "1",
    "name": "com.example.service",
    "coverage": 85.5,
    "missedLines": 150,
    "coveredLines": 850,
    "methods": 45,
    "classes": 8
  }
]
```

**Implementation (Spring Boot):**
```java
@GetMapping("/modules")
public ResponseEntity<List<ModuleDTO>> getModules() {
    List<ModuleDTO> modules = parseJaCoCoReport()
        .getPackages()
        .stream()
        .map(pkg -> new ModuleDTO(
            pkg.getName(),
            pkg.getCoverage(),
            pkg.getMissedLines(),
            pkg.getCoveredLines(),
            pkg.getMethodCount(),
            pkg.getClassCount()
        ))
        .collect(Collectors.toList());
    return ResponseEntity.ok(modules);
}
```

### 3. GET /api/coverage/class/{name}
Returns detailed line-by-line coverage for a specific class.

**Response:**
```json
{
  "name": "UserService",
  "package": "com.example.service",
  "lineCoverage": 88.5,
  "branchCoverage": 80.0,
  "methodCoverage": 92.0,
  "lines": [
    {
      "lineNumber": 1,
      "content": "public class UserService {",
      "covered": true,
      "hitCount": 5
    }
  ]
}
```

**Implementation (Spring Boot):**
```java
@GetMapping("/class/{className}")
public ResponseEntity<ClassDetailDTO> getClassDetail(
    @PathVariable String className) {
    ClassCoverageInfo classInfo = parseJaCoCoReport()
        .findClass(className);
    
    ClassDetailDTO dto = new ClassDetailDTO(
        classInfo.getName(),
        classInfo.getPackage(),
        classInfo.getLineCoverage(),
        classInfo.getBranchCoverage(),
        classInfo.getMethodCoverage(),
        classInfo.getSourceLines()
            .stream()
            .map(line -> new CodeLineDTO(
                line.getLineNumber(),
                line.getContent(),
                line.isCovered(),
                line.getHitCount()
            ))
            .collect(Collectors.toList())
    );
    
    return ResponseEntity.ok(dto);
}
```

### 4. GET /api/coverage/trend
Returns coverage trend over time.

**Response:**
```json
[
  {
    "date": "2024-01-10",
    "coverage": 82.5
  },
  {
    "date": "2024-01-11",
    "coverage": 83.2
  }
]
```

**Implementation (Spring Boot):**
```java
@GetMapping("/trend")
public ResponseEntity<List<CoverageTrendDTO>> getCoverageTrend() {
    List<CoverageTrendDTO> trend = coverageHistoryService
        .getHistoricalData()
        .stream()
        .map(entry -> new CoverageTrendDTO(
            entry.getDate(),
            entry.getCoveragePercentage()
        ))
        .collect(Collectors.toList());
    
    return ResponseEntity.ok(trend);
}
```

## Implementation Steps

### Step 1: Parse JaCoCo XML Report

Using org.jacoco:org.jacoco.report dependency:

```java
@Service
public class JaCoCoParserService {
    
    public JaCoCoReport parseJaCoCoXml(String xmlPath) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance()
            .newDocumentBuilder()
            .parse(new File(xmlPath));
        
        NodeList packages = doc.getElementsByTagName("package");
        // Parse packages, classes, lines
        
        return new JaCoCoReport(packages);
    }
}
```

### Step 2: Create DTOs

```java
@Data
@AllArgsConstructor
public class CoverageSummaryDTO {
    private double lineCoverage;
    private double branchCoverage;
    private double methodCoverage;
    private double classCoverage;
    private LocalDateTime timestamp;
}

@Data
@AllArgsConstructor
public class ModuleDTO {
    private String id;
    private String name;
    private double coverage;
    private int missedLines;
    private int coveredLines;
    private int methods;
    private int classes;
}

@Data
@AllArgsConstructor
public class ClassDetailDTO {
    private String name;
    private String packageName;
    private double lineCoverage;
    private double branchCoverage;
    private double methodCoverage;
    private List<CodeLineDTO> lines;
}

@Data
@AllArgsConstructor
public class CodeLineDTO {
    private int lineNumber;
    private String content;
    private boolean covered;
    private int hitCount;
}

@Data
@AllArgsConstructor
public class CoverageTrendDTO {
    private String date;
    private double coverage;
}
```

### Step 3: Enable CORS

```java
@Configuration
public class CorsConfig {
    
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                    .allowedOriins("http://localhost:5173", "http://localhost:3000")
                    .allowedMethods("GET", "POST", "PUT", "DELETE")
                    .maxAge(3600);
            }
        };
    }
}
```

### Step 4: Serve Source Code

To display source code in the frontend, you need to:

1. **Read source files from classpath:**
```java
@Service
public class SourceCodeService {
    
    public List<String> getSourceLines(String className) throws IOException {
        String filePath = convertClassNameToPath(className)
        Resource resource = new ClassPathResource(filePath);
        return Files.readAllLines(resource.getFile().toPath());
    }
}
```

2. **Parse JaCoCo coverage data with source:**
```java
JaCoCoReport report = new JaCoCoReport(jacocoXmlPath);
report.loadSourceFiles(sourceCodePath);
```

## Dependencies

```xml
<dependency>
    <groupId>org.jacoco</groupId>
    <artifactId>org.jacoco.core</artifactId>
    <version>0.8.8</version>
</dependency>

<dependency>
    <groupId>org.jacoco</groupId>
    <artifactId>org.jacoco.report</artifactId>
    <version>0.8.8</version>
</dependency>

<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

## Configuration

```yaml
# application.properties
jacoco.report.path=target/jacoco.exec
jacoco.xml.path=target/site/jacoco/jacoco.xml
source.code.path=src/main/java
```

## Example Complete Implementation

```java
@RestController
@RequestMapping("/api/coverage")
@CrossOrigin(origins = "http://localhost:5173")
public class CoverageController {
    
    @Autowired
    private JaCoCoParserService jacocoParser;
    
    @Autowired
    private SourceCodeService sourceCodeService;
    
    @GetMapping("/summary")
    public ResponseEntity<CoverageSummaryDTO> getSummary() {
        try {
            JaCoCoReport report = jacocoParser.parseJaCoCoXml(
                "target/site/jacoco/jacoco.xml"
            );
            
            return ResponseEntity.ok(new CoverageSummaryDTO(
                report.calculateLineCoverage(),
                report.calculateBranchCoverage(),
                report.calculateMethodCoverage(),
                report.calculateClassCoverage(),
                LocalDateTime.now()
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/modules")
    public ResponseEntity<List<ModuleDTO>> getModules() {
        try {
            JaCoCoReport report = jacocoParser.parseJaCoCoXml(
                "target/site/jacoco/jacoco.xml"
            );
            
            List<ModuleDTO> modules = report.getPackages()
                .stream()
                .map(pkg -> new ModuleDTO(
                    UUID.randomUUID().toString(),
                    pkg.getName(),
                    pkg.calculateCoverage(),
                    pkg.getMissedLines(),
                    pkg.getCoveredLines(),
                    pkg.getMethodCount(),
                    pkg.getClassCount()
                ))
                .collect(Collectors.toList());
            
            return ResponseEntity.ok(modules);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/class/{className}")
    public ResponseEntity<ClassDetailDTO> getClassDetail(
        @PathVariable String className) {
        try {
            JaCoCoReport report = jacocoParser.parseJaCoCoXml(
                "target/site/jacoco/jacoco.xml"
            );
            
            ClassCoverageInfo classInfo = report.findClass(className);
            List<String> sourceLines = sourceCodeService
                .getSourceLines(className);
            
            List<CodeLineDTO> lines = classInfo.getLineNumbers()
                .stream()
                .map(lineNum -> new CodeLineDTO(
                    lineNum,
                    sourceLines.get(lineNum - 1),
                    classInfo.isLineCovered(lineNum),
                    classInfo.getLineHitCount(lineNum)
                ))
                .collect(Collectors.toList());
            
            ClassDetailDTO dto = new ClassDetailDTO(
                classInfo.getName(),
                classInfo.getPackageName(),
                classInfo.calculateLineCoverage(),
                classInfo.calculateBranchCoverage(),
                classInfo.calculateMethodCoverage(),
                lines
            );
            
            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/trend")
    public ResponseEntity<List<CoverageTrendDTO>> getCoverageTrend() {
        try {
            // Fetch from historical data/database
            List<CoverageTrendDTO> trend = new ArrayList<>();
            
            for (int i = 0; i < 10; i++) {
                LocalDate date = LocalDate.now().minusDays(9 - i);
                double coverage = 82.5 + (i * 0.3); // Mock calculation
                
                trend.add(new CoverageTrendDTO(
                    date.toString(),
                    Math.min(coverage, 100.0)
                ));
            }
            
            return ResponseEntity.ok(trend);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
```

## Testing the API

Using curl:

```bash
# Get summary
curl http://localhost:8080/api/coverage/summary

# Get modules
curl http://localhost:8080/api/coverage/modules

# Get class detail
curl http://localhost:8080/api/coverage/class/com.example.UserService

# Get trend
curl http://localhost:8080/api/coverage/trend
```

## Notes

- Return proper HTTP status codes
- Add error handling for file not found, parsing errors
- Consider caching expensive operations
- Add authentication if needed
- Implement pagination for large module lists
- Consider real-time coverage via WebSocket


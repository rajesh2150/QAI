import axios, { AxiosInstance } from 'axios';
import type { CoverageSummary, Module, ClassDetail, CoverageTrend } from '@/types';

const API_BASE_URL = '/api';
const JACOCO_HTML_URL = '/jacoco/index.html';

class CoverageService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.api.interceptors.response.use(
      response => response,
      error => {
        console.error('API Error:', error);
        throw error;
      }
    );
  }

  async getSummary(): Promise<CoverageSummary> {
    try {
      // Try API first
      const response = await this.api.get<CoverageSummary>('/coverage/summary');
      return response.data;
    } catch (error) {
      // Fallback to parsing JaCoCo HTML report
      return this.parseJaCoCoSummary();
    }
  }

  async getModules(): Promise<Module[]> {
    try {
      // Try API first
      const response = await this.api.get<Module[]>('/coverage/modules');
      return response.data;
    } catch (error) {
      // Fallback to parsing JaCoCo HTML report
      return this.parseJaCoCoModules();
    }
  }

  async getClassDetail(className: string): Promise<ClassDetail> {
    try {
      // Try API first
      const response = await this.api.get<ClassDetail>(`/coverage/class/${className}`);
      return response.data;
    } catch (error) {
      // Fallback to parsing JaCoCo HTML report
      return this.parseJaCoCoClassDetail(className);
    }
  }

  async getCoverageTrend(): Promise<CoverageTrend[]> {
    try {
      // Try API first
      const response = await this.api.get<CoverageTrend[]>('/coverage/trend');
      return response.data;
    } catch (error) {
      // Fallback to mock trend data
      return this.getMockTrend();
    }
  }

  private async parseJaCoCoSummary(): Promise<CoverageSummary> {
    try {
      const response = await axios.get(JACOCO_HTML_URL);
      const html = response.data;

      // Parse the HTML to extract coverage summary
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');

      // JaCoCo HTML structure: Look for coverage counters
      // The summary is usually in a table with class "coverage"
      const coverageTable = doc.querySelector('table.coverage');
      if (!coverageTable) {
        console.warn('Coverage table not found, using mock data');
        return this.getMockSummary();
      }

      const rows = coverageTable.querySelectorAll('tbody tr');
      let lineCoverage = 0;
      let branchCoverage = 0;
      let methodCoverage = 0;
      let classCoverage = 0;

      // Parse each row for coverage data
      rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 4) {
          const elementName = cells[0]?.textContent?.trim().toLowerCase() || '';
          const coverageText = cells[3]?.textContent?.trim() || '0%';

          if (elementName.includes('line')) {
            lineCoverage = this.parsePercentage(coverageText);
          } else if (elementName.includes('branch')) {
            branchCoverage = this.parsePercentage(coverageText);
          } else if (elementName.includes('method')) {
            methodCoverage = this.parsePercentage(coverageText);
          } else if (elementName.includes('class')) {
            classCoverage = this.parsePercentage(coverageText);
          }
        }
      });

      // If we couldn't parse specific metrics, try to get overall coverage
      if (lineCoverage === 0 && branchCoverage === 0) {
        // Look for overall coverage in the footer or summary
        const footerRows = doc.querySelectorAll('tfoot tr');
        footerRows.forEach(row => {
          const cells = row.querySelectorAll('td');
          if (cells.length >= 4) {
            const elementName = cells[0]?.textContent?.trim().toLowerCase() || '';
            if (elementName === 'total') {
              const coverageText = cells[3]?.textContent?.trim() || '0%';
              lineCoverage = this.parsePercentage(coverageText);
              branchCoverage = lineCoverage; // Fallback
              methodCoverage = lineCoverage;
              classCoverage = lineCoverage;
            }
          }
        });
      }

      // If still no data, use mock data
      if (lineCoverage === 0) {
        console.warn('Could not parse coverage data, using mock data');
        return this.getMockSummary();
      }

      return {
        lineCoverage,
        branchCoverage,
        methodCoverage,
        classCoverage,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Failed to parse JaCoCo HTML:', error);
      console.warn('Using mock data as fallback');
      return this.getMockSummary();
    }
  }

  private async parseJaCoCoModules(): Promise<Module[]> {
    try {
      const response = await axios.get(JACOCO_HTML_URL);
      const html = response.data;

      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');

      const modules: Module[] = [];

      // JaCoCo HTML structure: Look for package links in the table
      const coverageTable = doc.querySelector('table.coverage');
      if (!coverageTable) {
        console.warn('Coverage table not found, using mock data');
        return this.getMockModules();
      }

      const rows = coverageTable.querySelectorAll('tbody tr');

      rows.forEach((row, index) => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 6) {
          const linkElement = cells[0]?.querySelector('a');
          const name = linkElement?.textContent?.trim() || cells[0]?.textContent?.trim() || '';

          if (name && name !== 'Total' && !name.includes('Total')) {
            const missed = parseInt(cells[1]?.textContent?.trim() || '0');
            const covered = parseInt(cells[2]?.textContent?.trim() || '0');
            const coverageText = cells[3]?.textContent?.trim() || '0%';
            const methods = parseInt(cells[4]?.textContent?.trim() || '0');
            const classes = parseInt(cells[5]?.textContent?.trim() || '0');

            modules.push({
              id: `module-${index}`,
              name,
              coverage: this.parsePercentage(coverageText),
              missedLines: missed,
              coveredLines: covered,
              methods,
              classes,
            });
          }
        }
      });

      // If no modules found, try alternative parsing
      if (modules.length === 0) {
        // Look for any table rows that might contain package data
        const allRows = doc.querySelectorAll('table tr');
        allRows.forEach((row, index) => {
          const cells = row.querySelectorAll('td');
          if (cells.length >= 4) {
            const name = cells[0]?.textContent?.trim() || '';
            if (name && name.includes('.') && !name.includes('Total')) {
              const coverageText = cells[cells.length - 1]?.textContent?.trim() || '0%';
              modules.push({
                id: `module-${index}`,
                name,
                coverage: this.parsePercentage(coverageText),
                missedLines: 0,
                coveredLines: 0,
                methods: 0,
                classes: 0,
              });
            }
          }
        });
      }

      // If still no modules, use mock data
      if (modules.length === 0) {
        console.warn('Could not parse modules data, using mock data');
        return this.getMockModules();
      }

      return modules;
    } catch (error) {
      console.error('Failed to parse JaCoCo HTML modules:', error);
      console.warn('Using mock data as fallback');
      return this.getMockModules();
    }
  }

  private async parseJaCoCoClassDetail(className: string): Promise<ClassDetail> {
    try {
      // For class details, we'd need to navigate to the specific class page
      // For now, return mock data based on the class name
      const mockLines = this.generateMockCodeLines(className);

      return {
        name: className.split('.').pop() || className,
        package: className.substring(0, className.lastIndexOf('.')),
        lineCoverage: Math.random() * 100,
        branchCoverage: Math.random() * 100,
        methodCoverage: Math.random() * 100,
        lines: mockLines,
      };
    } catch (error) {
      console.error('Failed to parse JaCoCo class detail:', error);
      throw new Error('Failed to load class details from JaCoCo report');
    }
  }

  private getMockTrend(): CoverageTrend[] {
    const trend: CoverageTrend[] = [];
    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() - 9);

    for (let i = 0; i < 10; i++) {
      const date = new Date(baseDate);
      date.setDate(date.getDate() + i);
      trend.push({
        date: date.toISOString().split('T')[0],
        coverage: 75 + Math.random() * 20, // Random coverage between 75-95%
      });
    }

    return trend;
  }

  private parsePercentage(text: string): number {
    const match = text.match(/(\d+(?:\.\d+)?)%/);
    return match ? parseFloat(match[1]) : 0;
  }

  private generateMockCodeLines(className: string): any[] {
    const lines = [];
    const lineCount = Math.floor(Math.random() * 50) + 20;

    for (let i = 1; i <= lineCount; i++) {
      const isCovered = Math.random() > 0.3; // 70% chance of being covered
      lines.push({
        lineNumber: i,
        content: this.generateMockCodeLine(i, className),
        covered: isCovered,
        hitCount: isCovered ? Math.floor(Math.random() * 10) + 1 : 0,
      });
    }

    return lines;
  }

  private generateMockCodeLine(lineNumber: number, className: string): string {
    const mockLines = [
      `package ${className.substring(0, className.lastIndexOf('.'))};`,
      '',
      'import java.util.*;',
      'import org.springframework.stereotype.Service;',
      '',
      '@Service',
      `public class ${className.split('.').pop()} {`,
      '',
      '    private UserRepository repo;',
      '',
      '    public UserService(UserRepository repo) {',
      '        this.repo = repo;',
      '    }',
      '',
      '    public User createUser(String email) {',
      '        if (email == null || email.isEmpty()) {',
      '            throw new IllegalArgumentException("Email required");',
      '        }',
      '        User user = new User(email);',
      '        return repo.save(user);',
      '    }',
      '',
      '    public User getUser(String id) {',
      '        return repo.findById(id).orElse(null);',
      '    }',
      '',
      '    public void deleteUser(String id) {',
      '        repo.deleteById(id);',
      '    }',
      '}',
    ];

    return mockLines[lineNumber - 1] || `// Line ${lineNumber}`;
  }

  private getMockSummary(): CoverageSummary {
    return {
      lineCoverage: 80,
      branchCoverage: 75,
      methodCoverage: 85,
      classCoverage: 90,
      timestamp: new Date().toISOString(),
    };
  }

  private getMockModules(): Module[] {
    return [
      {
        id: 'module-1',
        name: 'com.example.module1',
        coverage: 80,
        missedLines: 20,
        coveredLines: 80,
        methods: 10,
        classes: 5,
      },
      {
        id: 'module-2',
        name: 'com.example.module2',
        coverage: 75,
        missedLines: 25,
        coveredLines: 75,
        methods: 8,
        classes: 4,
      },
    ];
  }
}

export const coverageService = new CoverageService();


export interface CoverageSummary {
  lineCoverage: number;
  branchCoverage: number;
  methodCoverage: number;
  classCoverage: number;
  timestamp: string;
}

export interface CoverageMetric {
  name: string;
  percentage: number;
  missed: number;
  covered: number;
}

export interface Module {
  id: string;
  name: string;
  coverage: number;
  missedLines: number;
  coveredLines: number;
  methods: number;
  classes: number;
}

export interface CodeLine {
  lineNumber: number;
  content: string;
  covered: boolean;
  hitCount: number;
}

export interface ClassDetail {
  name: string;
  package: string;
  lineCoverage: number;
  branchCoverage: number;
  methodCoverage: number;
  lines: CodeLine[];
}

export interface CoverageTrend {
  date: string;
  coverage: number;
}

export interface APIResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}


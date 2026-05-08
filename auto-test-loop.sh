#!/bin/bash

echo "🚀 Starting AI Test Improvement Loop..."

MAX_ITERATIONS=5
COUNT=1

while [ $COUNT -le $MAX_ITERATIONS ]
do
  echo "🔁 Iteration $COUNT"

  # Step 1: Generate tests using Java agent
  echo "🤖 Generating tests..."
  cd tools
  javac TestGenerator.java
  java TestGenerator
  cd ..

  # Step 2: Run tests
  echo "🧪 Running tests..."
  mvn clean test

  # Step 3: Extract coverage
  COVERAGE=$(grep -o 'Total.*[0-9]\+%' target/site/jacoco/index.html | grep -o '[0-9]\+')

  echo "📊 Coverage: $COVERAGE%"

  # Step 4: Check coverage
  if [ "$COVERAGE" -ge 95 ]; then
    echo "✅ Coverage target reached!"
    exit 0
  fi

  echo "⚠️ Coverage below 95%. Improving tests..."

  COUNT=$((COUNT+1))
done

echo "❌ Failed to reach 95% coverage after $MAX_ITERATIONS iterations"
exit 1
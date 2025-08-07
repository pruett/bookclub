# Testing Guidelines

## Testing Framework
- **Jest** - Primary testing framework
- **React Testing Library** - Component testing utilities
- **Playwright** - End-to-end testing (optional)

## Test Structure
```
src/
  __tests__/          # Test files
  components/
    __tests__/        # Component-specific tests
  lib/
    __tests__/        # Utility function tests
```

## Testing Patterns

### Unit Tests
- Test individual functions and utilities
- Mock external dependencies
- Focus on business logic

### Component Tests
- Test component behavior and rendering
- Test user interactions
- Mock API calls and external dependencies

### Integration Tests
- Test component integration
- Test data flow between components
- Test API routes

## Test Commands
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## Best Practices
- Write tests for new functionality
- Maintain existing test coverage
- Test edge cases and error conditions
- Use descriptive test names
- Keep tests focused and isolated
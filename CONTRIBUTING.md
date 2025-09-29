# Contributing to RCM Validation Engine - Frontend

Thank you for your interest in contributing to the HUMAEIN RCM Validation Engine frontend! This document provides guidelines and best practices for contributing to this Next.js TypeScript project.

## 🚀 Quick Start

1. **Fork and Clone**
   ```bash
   git clone <your-fork-url>
   cd frontend
   npm install
   ```

2. **Set up development environment**
   ```bash
   # Copy environment template
   cp .env.local.example .env.local

   # Start development server
   npm run dev

   # Run tests
   npm test

   # Lint code
   npm run lint
   ```

## 📋 Development Guidelines

### **Code Quality Standards**

#### **TypeScript Standards**
- **Strict typing**: Use explicit types, avoid `any`
- **Interface definitions**: Define interfaces for all data structures
- **Null safety**: Use optional chaining and nullish coalescing (`?.`, `??`)
- **Type imports**: Use specific type imports (`import type { User } from './types'`)

#### **React Best Practices**
- **Functional components**: Use modern React with hooks
- **Custom hooks**: Extract reusable logic into custom hooks
- **Component composition**: Prefer composition over class-based patterns
- **Props validation**: Use proper TypeScript interfaces for component props

#### **SOLID Principles**
- **Single Responsibility**: One component/function per concern
- **Open-Closed**: Design extensible components via props
- **DRY**: Reuse utilities and avoid code duplication
- **Interface Segregation**: Create specific interfaces, not generic ones
- **Dependency Inversion**: Abstract dependencies, use dependency injection

### **Testing Philosophy**

#### **Test Organization**
```
src/
├── lib/__tests__/          # Utility function tests
├── components/__tests__/   # Component logic tests
└── __tests__/             # Integration tests
```

#### **Test Guidelines**
- **Jest + Testing Library**: Standard React testing tools
- **Unit tests**: Test business logic and utilities
- **Component tests**: Test component behavior and interactions
- **Integration tests**: Test complete user workflows
- **No DOM simulation**: Prefer logic testing over DOM assertions

#### **Testing Rules**
```javascript
// ✅ DO: Test business logic
describe('Currency formatter', () => {
  test('formats values correctly', () => {
    expect(formatCurrency(1234)).toBe('AED 1,234');
  });
});

// ❌ DON'T: Test DOM details
test('button has correct classes', () => {
  render(<Button>Click</Button>);
  expect(screen.getByRole('button')).toHaveClass('primary');
});
```

#### **Coverage Requirements**
- **Minimum 80%** overall coverage
- **All utility functions** must be tested
- **Component state logic** must be tested
- **Error conditions** must be covered

### **File Structure Conventions**

#### **Component Organization**
```
components/
├── ui/                   # Base UI components (button, input, etc.)
├── charts/              # Visualization components
├── forms/               # Form-related components
└── layout/              # Layout components
```

#### **Naming Conventions**
```typescript
// Components: PascalCase
interface UserProfileProps {
  user: User;
  onUpdate: (user: User) => void;
}

// Functions: camelCase
export function formatCurrency(value: number): string {
  return `AED ${value.toLocaleString()}`;
}

// Types: PascalCase
export interface ValidationResult {
  id: string;
  status: 'valid' | 'invalid';
}

// Test files: descriptive naming
// utils.test.js, data-table.test.js, api-integration.test.js
```

### **Commit Message Guidelines**

#### **Format**
```
type(scope): description

[optional body]

[optional footer]
```

#### **Types**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (formatting, etc.)
- `refactor`: Code restructure
- `test`: Testing
- `chore`: Maintenance

#### **Examples**
```bash
feat(auth): add JWT token refresh functionality

fix(dashboard): resolve chart rendering bug on mobile

test(validation): add unit tests for form validators

docs(readme): update API documentation for v2.0
```

## 🔧 Development Workflow

### **1. Create Feature Branch**
```bash
git checkout -b feature/your-feature-name
```

### **2. Make Changes**
- Follow coding standards outlined above
- Write tests for new functionality
- Update documentation if needed
- Ensure all tests pass

### **3. Before Committing**
```bash
# Run full test suite
npm test

# Lint code
npm run lint

# Build for production
npm run build

# Type checking
npx tsc --noEmit
```

### **4. Commit Changes**
```bash
git add -A
git commit -m "feat: add new authentication feature

- Implement JWT token refresh
- Add error handling for network failures
- Update API client with retry logic

Tests: Added comprehensive test coverage"
```

### **5. Push and Create PR**
```bash
git push origin feature/your-feature-name
# Create pull request on GitHub
```

## 🎯 Pull Request Process

### **PR Checklist**
- [ ] **Description**: Clear explanation of changes
- [ ] **Tests**: All tests pass, new tests added
- [ ] **Types**: TypeScript compilation successful
- [ ] **Linting**: Code follows style guidelines
- [ ] **Documentation**: Updated if needed

### **Review Process**
1. **Automated Checks**: GitHub Actions CI passes
2. **Peer Review**: Code reviewed by team member
3. **Comments Resolved**: All review comments addressed
4. **Merge Ready**: Approved by reviewer

### **PR Template**
```markdown
## Description
Brief description of the changes.

## Type of Change
- [ ] Bug fix (non-breaking change)
- [ ] New feature (non-breaking change)
- [ ] Breaking change
- [ ] Documentation update

## Tests
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] All tests passing

## Screenshots (if applicable)
Add screenshots to help explain changes.

## Checklist
- [ ] My code follows the project's style guidelines
- [ ] I have performed self-review of my code
- [ ] I have updated documentation if needed
- [ ] I have added tests for new functionality
```

## 🐛 Issue Reporting

### **Bug Reports**
When reporting bugs, please include:
1. **Steps to reproduce**
2. **Expected behavior**
3. **Actual behavior**
4. **Environment**: Browser, OS, Node version
5. **Console errors** or screenshots

### **Feature Requests**
Feature requests should include:
1. **Use case**: What problem does it solve?
2. **Proposed solution**: How should it work?
3. **Alternatives considered**: Other approaches?

## 📚 Resources

- **[Next.js Documentation](https://nextjs.org/docs)**
- **[TypeScript Handbook](https://www.typescriptlang.org/docs/)**
- **[Tailwind CSS](https://tailwindcss.com/docs)**
- **[React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)**

## 📞 Communication

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Email**: For security issues only

## 🤝 Code of Conduct

This project follows a professional code of conduct. Please be respectful, collaborative, and focused on quality.

---

**Thank you for contributing to the RCM Validation Engine! 🚀**

Your contributions help make healthcare revenue cycle management more efficient and accurate.

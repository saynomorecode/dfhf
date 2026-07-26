# Contributing to IMDB Sentiment Analyzer

We welcome contributions from the community! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Assume good intentions
- Focus on constructive feedback
- Report inappropriate behavior to maintainers

## Getting Started

### 1. Fork and Clone

```bash
git clone https://github.com/your-username/dfhf.git
cd dfhf
git remote add upstream https://github.com/saynomorecode/dfhf.git
```

### 2. Create Feature Branch

```bash
git checkout -b feature/your-feature-name
```

Branch naming convention:
- `feature/` - New features
- `fix/` - Bug fixes
- `refactor/` - Code improvements
- `docs/` - Documentation
- `test/` - Tests

### 3. Make Changes

- Follow existing code style
- Add tests for new functionality
- Update documentation as needed

### 4. Test Your Changes

```bash
# Frontend
npm run lint
npm run test

# Backend
cd backend
pytest
```

### 5. Commit with Clear Messages

```bash
git commit -m "feat: add sentiment analysis feature"
```

### 6. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 7. Create Pull Request

- Use descriptive title
- Reference related issues
- Describe changes clearly
- Add screenshots if UI changes

## Reporting Issues

### Before Opening an Issue

- Search existing issues
- Check documentation
- Try troubleshooting steps

### Issue Template

```markdown
**Describe the bug**
Clear description of what's wrong

**To Reproduce**
Steps to reproduce the issue

**Expected behavior**
What should happen

**Screenshots**
If applicable

**Environment**
- OS: 
- Browser:
- Node version:
- Python version:
```

## Feature Requests

- Describe use case
- Provide examples
- Suggest implementation if possible
- Discuss potential impact

## Development Guidelines

### Frontend

- Use TypeScript for type safety
- Follow existing component patterns
- Use Tailwind CSS for styling
- Add tests with React Testing Library
- Keep components focused and reusable

### Backend

- Use FastAPI best practices
- Add type hints
- Write docstrings
- Add tests with pytest
- Follow PEP 8 style guide

### Code Style

**TypeScript:**
```bash
npm run lint
```

**Python:**
```bash
pip install black isort
black backend/
isort backend/
```

### Testing Requirements

- Frontend: 80% coverage minimum
- Backend: 80% coverage minimum
- All tests must pass before merge

### Documentation

- Update README.md for user-facing changes
- Update DEVELOPMENT.md for development changes
- Add docstrings to new functions
- Include code examples where helpful

## Review Process

1. Automated checks run (linting, tests)
2. Maintainers review code
3. Changes requested or approved
4. Address feedback and push updates
5. Merge when approved

## Commit Message Guidelines

Good commit message:
```
feat: add new feature

Detailed explanation of what was changed and why.
Relates to #123
```

Commit types:
- `feat:` new feature
- `fix:` bug fix
- `refactor:` code change without feature/bug change
- `style:` formatting, missing semicolons, etc
- `test:` adding or updating tests
- `docs:` updating documentation
- `chore:` updating dependencies, build config, etc

## Release Process

Releases follow semantic versioning (MAJOR.MINOR.PATCH):
- MAJOR: Breaking changes
- MINOR: New features
- PATCH: Bug fixes

Changelog maintained in `CHANGELOG.md`

## Recognition

Contributors will be:
- Added to README.md contributors section
- Credited in release notes
- Mentioned in discussions

## Questions?

- Open a discussion on GitHub
- Email: support@saynomorecode.dev
- Check existing documentation

## Licensing

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing!

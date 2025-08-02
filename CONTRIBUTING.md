# Contributing to ThreadDrop

Thank you for your interest in contributing to ThreadDrop! This document provides guidelines and information for contributors.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/threaddrop.git`
3. Install dependencies: `npm install`
4. Create a new branch: `git checkout -b feature/your-feature-name`

## Development Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GEMINI_API_KEY=your_gemini_api_key
```

### Running the Development Server
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

## Code Style

- Use TypeScript for all new code
- Follow the existing code style and formatting
- Use meaningful variable and function names
- Add comments for complex logic
- Ensure all components are properly typed

## Commit Guidelines

- Use clear, descriptive commit messages
- Follow conventional commits format: `type(scope): description`
- Examples:
  - `feat(auth): add email verification`
  - `fix(cart): resolve quantity update bug`
  - `docs(readme): update installation instructions`

## Pull Request Process

1. Ensure your code builds without errors
2. Test your changes thoroughly
3. Update documentation if needed
4. Create a pull request with a clear description
5. Link any related issues

## Testing

- Write tests for new features
- Ensure existing tests pass
- Test on multiple devices and browsers

## Reporting Issues

When reporting issues, please include:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Browser/device information

## Feature Requests

- Check if the feature already exists or is planned
- Provide a clear use case
- Explain the expected behavior
- Consider the impact on existing users

## Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow
- Maintain a positive environment

## Questions?

Feel free to open an issue for questions or reach out to the maintainers.

Thank you for contributing to ThreadDrop! 🎨👕
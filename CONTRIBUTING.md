# Contributing to Story Sculptor

Thank you for your interest in contributing to Story Sculptor! This document provides guidelines and instructions for contributing.

## 🌟 Ways to Contribute

- 🐛 Report bugs
- 💡 Suggest new features
- 📝 Improve documentation
- 🎨 Enhance UI/UX
- 🧪 Write tests
- 🔧 Fix issues
- 🌍 Add translations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git
- GitHub account
- Anthropic API key (for testing)
- Supabase account (for testing)

### Setup Development Environment

1. **Fork the repository**
   - Visit https://github.com/prime3679/story-sculptor
   - Click "Fork" button

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR-USERNAME/story-sculptor.git
   cd story-sculptor
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/prime3679/story-sculptor.git
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your keys
   ```

6. **Set up Supabase**
   - Create a Supabase project
   - Run the SQL from `supabase-schema.sql`
   - Add credentials to `.env.local`

7. **Start development server**
   ```bash
   npm run dev
   ```

## 📋 Development Workflow

### 1. Create a Branch

Always create a new branch for your work:

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/issue-description
```

**Branch naming conventions:**
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Test additions/updates
- `chore/` - Maintenance tasks

### 2. Make Your Changes

- Write clean, readable code
- Follow existing code style
- Add comments for complex logic
- Update documentation if needed

### 3. Test Your Changes

```bash
# Run linter
npm run lint

# Build to check for errors
npm run build

# Test manually in browser
npm run dev
```

### 4. Commit Your Changes

We follow conventional commits:

```bash
git add .
git commit -m "feat: add new teaching mode option"
```

**Commit message format:**
```
<type>: <description>

[optional body]

[optional footer]
```

**Types:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Test additions/updates
- `chore:` - Maintenance tasks
- `perf:` - Performance improvements

**Examples:**
```bash
git commit -m "feat: add dark mode toggle"
git commit -m "fix: resolve scene navigation bug"
git commit -m "docs: update deployment guide"
git commit -m "refactor: simplify AI prompt builder"
```

### 5. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 6. Create a Pull Request

1. Go to https://github.com/prime3679/story-sculptor
2. Click "Pull Requests" > "New Pull Request"
3. Click "compare across forks"
4. Select your fork and branch
5. Fill out the PR template
6. Click "Create Pull Request"

## 🎯 Pull Request Guidelines

### PR Title
Use conventional commit format:
- ✅ `feat: add keyboard shortcuts help modal`
- ✅ `fix: resolve Supabase connection timeout`
- ❌ `Updated stuff`
- ❌ `Bug fix`

### PR Description
Include:
- **What**: What changes did you make?
- **Why**: Why are these changes needed?
- **How**: How did you implement them?
- **Testing**: How did you test the changes?
- **Screenshots**: If UI changes, include before/after

**Template:**
```markdown
## Description
Brief description of changes

## Motivation
Why is this change needed?

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
- [ ] Tested locally
- [ ] Checked for TypeScript errors
- [ ] Verified build passes
- [ ] Tested on mobile (if UI change)

## Screenshots
(if applicable)

## Related Issues
Closes #123
```

### Checklist
Before submitting:
- [ ] Code follows project style
- [ ] No TypeScript errors
- [ ] Build passes (`npm run build`)
- [ ] Lint passes (`npm run lint`)
- [ ] Documentation updated (if needed)
- [ ] PR description is clear
- [ ] Commits are clean and descriptive

## 🏗️ Code Style Guide

### TypeScript
```typescript
// ✅ Good
interface ProjectProps {
  id: string;
  title: string;
  genre?: string;
}

// ❌ Bad
interface projectProps {
  id: any;
  title: any;
}
```

### React Components
```typescript
// ✅ Good - Functional components with TypeScript
interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export function Button({ onClick, children, variant = 'primary' }: ButtonProps) {
  return (
    <button onClick={onClick} className={cn('base-styles', variant)}>
      {children}
    </button>
  );
}

// ❌ Bad - No types, unclear naming
export function btn(props) {
  return <button onClick={props.click}>{props.txt}</button>;
}
```

### File Organization
```
✅ Good structure:
components/
  └── write/
      ├── Editor.tsx          # Main component
      ├── AIPartner.tsx       # Related component
      └── StoryDNA.tsx        # Related component

❌ Bad structure:
components/
  ├── editor.tsx
  ├── ai.tsx
  └── dna.tsx
```

### CSS/Tailwind
```typescript
// ✅ Good - Utility classes, semantic ordering
<div className="flex items-center gap-4 p-6 rounded-lg bg-slate-900 border border-white/10">

// ❌ Bad - Inline styles, inconsistent
<div style={{ display: 'flex', padding: '24px' }} className="border">
```

## 🧪 Testing Guidelines

### Manual Testing Checklist
When making changes, test:
- [ ] Landing page loads
- [ ] Setup wizard works
- [ ] Can create a project
- [ ] Can write in editor
- [ ] Teaching mode returns feedback
- [ ] Dreaming mode offers options
- [ ] Story DNA updates
- [ ] Keyboard shortcuts work
- [ ] Responsive on mobile
- [ ] No console errors

### Writing Tests (Future)
We plan to add automated tests. If you'd like to help:
- Jest for unit tests
- Playwright for E2E tests
- Testing Library for components

## 📚 Documentation

### Code Comments
```typescript
// ✅ Good - Explains WHY, not WHAT
// Use debounce to avoid excessive database calls during typing
const debouncedSave = debounce(handleSave, 500);

// ❌ Bad - Explains obvious code
// Set the variable to true
const isActive = true;
```

### README Updates
If you add features, update:
- Feature list
- Screenshots (if UI change)
- Configuration options
- Examples

### API Documentation
Document new API routes:
```typescript
/**
 * POST /api/ai/teach
 *
 * Analyzes a scene and returns expert feedback
 *
 * @param sceneContent - The scene text to analyze
 * @param storyDna - Current story context
 * @returns TeachingResponse with feedback, principle, example, suggestion
 */
```

## 🐛 Bug Reports

### Before Reporting
1. Check existing issues
2. Try latest version
3. Test in clean environment
4. Reproduce the bug

### Bug Report Template
```markdown
**Describe the bug**
Clear description of the issue

**To Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What should happen

**Screenshots**
If applicable

**Environment:**
- OS: [e.g. macOS 14.0]
- Browser: [e.g. Chrome 120]
- Node version: [e.g. 20.0.0]

**Additional context**
Any other relevant information
```

## 💡 Feature Requests

### Feature Request Template
```markdown
**Is your feature request related to a problem?**
Clear description of the problem

**Describe the solution you'd like**
What you want to happen

**Describe alternatives you've considered**
Other approaches you thought about

**Additional context**
Mockups, examples, etc.
```

## 🔍 Code Review Process

### For Contributors
- Be patient and respectful
- Respond to feedback promptly
- Don't take criticism personally
- Ask questions if unclear

### For Reviewers
- Be constructive and kind
- Explain the "why" behind suggestions
- Approve quickly if changes are good
- Test the changes locally

## 🎨 Design Guidelines

### Colors
We use a dark theme with accent colors:
- Primary: Indigo (#6366f1)
- Secondary: Purple (#8b5cf6)
- Accent: Pink (#ec4899)
- Background: Dark slate (#0f172a)

### Typography
- Headings: System font stack (SF Pro, Inter)
- Body: System font stack
- Code: JetBrains Mono

### Animations
- Use Framer Motion for complex animations
- Keep duration between 150-300ms
- Use `ease-out` for entries, `ease-in` for exits
- Target 60fps (avoid animating properties that trigger layout)

## 📖 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Anthropic Docs](https://docs.anthropic.com/)
- [Supabase Docs](https://supabase.com/docs)

## 🤝 Community

- 💬 [GitHub Discussions](https://github.com/prime3679/story-sculptor/discussions)
- 🐛 [Issues](https://github.com/prime3679/story-sculptor/issues)
- 📧 Email: [Your email or team email]

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## ❤️ Thank You!

Every contribution, no matter how small, helps make Story Sculptor better for writers everywhere!

---

**Questions?** Open a discussion or reach out to maintainers.
**First time contributing?** Look for issues labeled `good first issue`.
**Stuck?** Don't hesitate to ask for help!

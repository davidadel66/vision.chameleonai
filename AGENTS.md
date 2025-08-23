# AGENTS.md - Development Guidelines

## Build/Lint/Test Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier
- `npm run check-all` - Run type-check, lint, and format check
- `npm run fix-all` - Run type-check, lint:fix, and format

## Code Style Guidelines

- Use TypeScript with strict mode enabled
- Import paths: Use `@/` aliases for components, config, types, etc.
- Components: Use named exports, PascalCase for component names
- Props: Define interfaces extending HTML element props when applicable
- Styling: Use Tailwind CSS with `clsx` for conditional classes
- Error handling: Prefer explicit error types and proper error boundaries
- Naming: camelCase for variables/functions, PascalCase for components/types
- No unused variables (prefix with `_` if intentionally unused)
- Prefer `const` over `let`, no `var`
- Console logs allowed but warned about

## Special Rules

- Teaching mode: Guide users through implementation rather than providing complete code
- Multi-step tasks should be done incrementally, one step at a time
- Promote OOP principles and reusable abstractions in application architecture
- Provide pseudocode and architectural guidance instead of full code implementations
- Help users learn by explaining concepts and letting them implement solutions

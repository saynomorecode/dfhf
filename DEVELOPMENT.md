# Development Guide

This guide provides instructions for setting up and developing the IMDB Sentiment Analyzer.

## Prerequisites

- Node.js 18+ (LTS recommended)
- Python 3.9+
- npm or yarn
- Git
- Docker (optional, for containerized development)

## Initial Setup

### 1. Clone the Repository

```bash
git clone https://github.com/saynomorecode/dfhf.git
cd dfhf
```

### 2. Install Frontend Dependencies

```bash
npm install --legacy-peer-deps
```

### 3. Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
cd ..
```

## Running Development Servers

### Frontend Development

```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Development

```bash
cd backend
python -m uvicorn main:app --reload
```

The backend will be available at `http://localhost:8000`

Access API documentation at `http://localhost:8000/docs`

## Project Structure

```
.
├── app/                    # Next.js app router
│   ├── api/               # API routes
│   ├── analyzer/          # Analyzer page
│   ├── analytics/         # Analytics page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
├── backend/              # Python backend
│   ├── main.py          # FastAPI app
│   ├── requirements.txt  # Python dependencies
│   ├── models/          # ML models
│   └── test_main.py     # Tests
├── __tests__/           # Frontend tests
├── public/              # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Frontend Development

### Adding New Components

1. Create component file in `components/`
2. Use TypeScript for type safety
3. Follow existing patterns for styling (Tailwind CSS)
4. Export as default

Example:
```tsx
// components/MyComponent.tsx
export default function MyComponent() {
  return (
    <div className="p-4 rounded-lg border border-border bg-card">
      {/* Content */}
    </div>
  );
}
```

### Adding New Pages

1. Create folder in `app/`
2. Add `page.tsx` file
3. Add `layout.tsx` if needed

Example:
```tsx
// app/my-page/page.tsx
export default function MyPage() {
  return (
    <main>
      {/* Content */}
    </main>
  );
}
```

### Styling

- Use Tailwind CSS classes
- Design tokens available in `globals.css`
- Color system: `--background`, `--foreground`, `--primary`, `--accent`, etc.
- Follow mobile-first approach

### State Management

- Use React hooks (`useState`, `useContext`)
- Use SWR for server state
- Use `localStorage` for client state

## Backend Development

### Adding New Endpoints

```python
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class RequestModel(BaseModel):
    text: str

class ResponseModel(BaseModel):
    result: str

@app.post("/api/v1/my-endpoint", response_model=ResponseModel)
async def my_endpoint(request: RequestModel):
    return {"result": "success"}
```

### Running Tests

```bash
cd backend
pytest
pytest -v  # Verbose
pytest --cov  # With coverage
pytest test_main.py::TestClass::test_method  # Specific test
```

### Adding Dependencies

1. Update `backend/requirements.txt`
2. Run `pip install -r requirements.txt`
3. Commit changes

## Testing

### Frontend Tests

```bash
npm run test              # Run all tests
npm run test:watch      # Watch mode
```

Tests use Vitest and React Testing Library.

### Backend Tests

```bash
cd backend
pytest
```

Tests use pytest and FastAPI TestClient.

## Building for Production

### Frontend Build

```bash
npm run build
npm start
```

### Backend Build

```bash
cd backend
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

## Docker Development

### Using Docker Compose

```bash
docker-compose up
```

Services:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8000`

### Building Docker Images

```bash
# Frontend
docker build -f Dockerfile.frontend -t sentiment-frontend .

# Backend
docker build -f Dockerfile.backend -t sentiment-backend .

# Combined
docker build -t sentiment-analyzer .
```

## Environment Variables

### Frontend (.env.local)

```env
BACKEND_URL=http://localhost:8000
```

### Backend

```env
PYTHONUNBUFFERED=1
```

## Git Workflow

### Creating Feature Branch

```bash
git checkout -b feature/my-feature
```

### Committing Changes

```bash
git add .
git commit -m "feat: description of changes"
```

Commit message format:
- `feat:` new feature
- `fix:` bug fix
- `refactor:` code refactoring
- `style:` formatting
- `docs:` documentation
- `test:` tests
- `chore:` build, dependencies

### Creating Pull Request

```bash
git push origin feature/my-feature
```

Then create PR on GitHub.

## Code Quality

### Linting

```bash
npm run lint
```

### Type Checking

```bash
npx tsc --noEmit
```

### Code Formatting

```bash
npx prettier --write .
```

## Troubleshooting

### Port Already in Use

```bash
# Find process
lsof -i :3000
lsof -i :8000

# Kill process
kill -9 <PID>
```

### Module Not Found

```bash
npm install --legacy-peer-deps
cd backend && pip install -r requirements.txt
```

### Database/Model Loading Issues

- Ensure models are in `backend/models/`
- Check file permissions
- Verify model format (should be pickle files)

### CORS Errors

- Backend CORS is configured for all origins
- Check if backend is running
- Verify `BACKEND_URL` in frontend

## Performance Tips

### Frontend

- Use Next.js Image for optimized images
- Lazy load components
- Use SWR for efficient data fetching
- Memoize expensive components

### Backend

- Use async endpoints
- Cache predictions when possible
- Optimize ML model inference
- Use connection pooling

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com)
- [Tailwind CSS](https://tailwindcss.com)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)

## Getting Help

- Check existing GitHub issues
- Create new issue with detailed description
- Ask in discussions
- Email: support@saynomorecode.dev

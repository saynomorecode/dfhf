# Build stage for frontend
FROM node:20-alpine AS frontend-build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy source code
COPY . .

# Build Next.js
RUN npm run build

# Backend stage
FROM python:3.11-slim

WORKDIR /app

# Install Node.js for frontend serving
RUN apt-get update && apt-get install -y nodejs npm && rm -rf /var/lib/apt/lists/*

# Copy built frontend from build stage
COPY --from=frontend-build /app/.next ./.next
COPY --from=frontend-build /app/public ./public
COPY --from=frontend-build /app/package*.json ./

# Install frontend dependencies for production
RUN npm ci --only=production

# Copy backend files
COPY backend/ ./backend/

# Install Python dependencies
RUN pip install --no-cache-dir -r ./backend/requirements.txt

# Expose ports
EXPOSE 3000 8000

# Set environment variables
ENV NODE_ENV=production
ENV PYTHONUNBUFFERED=1

# Create a start script
RUN echo '#!/bin/sh\n\
python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 &\n\
npx next start -p 3000\n\
wait' > /app/start.sh && chmod +x /app/start.sh

# Start both services
CMD ["/app/start.sh"]

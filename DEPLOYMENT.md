# Deployment Guide

This guide covers deploying the IMDB Sentiment Analyzer to various platforms.

## Local Development

### Prerequisites

- Node.js 18+ with npm
- Python 3.9+
- Git

### Setup

1. Clone the repository:
```bash
git clone https://github.com/saynomorecode/dfhf.git
cd dfhf
```

2. Install frontend dependencies:
```bash
npm install --legacy-peer-deps
```

3. Install backend dependencies:
```bash
cd backend
pip install -r requirements.txt
cd ..
```

4. Create `.env.local`:
```env
BACKEND_URL=http://localhost:8000
```

5. Run both services:

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
cd backend
python -m uvicorn main:app --reload
```

6. Open http://localhost:3000

## Docker Deployment

### Build and Run

```bash
# Build
docker build -t sentiment-analyzer .

# Run
docker run -p 3000:3000 -p 8000:8000 sentiment-analyzer
```

### Docker Compose

```bash
docker-compose up
```

Services will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000

## Vercel Deployment (Frontend Only)

### Setup

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Set environment variables in Vercel dashboard:
```
BACKEND_URL=https://your-backend-domain.com
```

## Backend Deployment Options

### Render.com

1. Connect GitHub repository to Render
2. Create new Web Service
3. Build command: `pip install -r backend/requirements.txt`
4. Start command: `python -m uvicorn main:app --host 0.0.0.0 --port 8000`
5. Environment variables:
   - `PYTHON_VERSION=3.11`
   - `PYTHONUNBUFFERED=1`

### Railway.app

1. Install Railway CLI:
```bash
npm install -g @railway/cli
```

2. Login and deploy:
```bash
railway login
railway init
railway up
```

### Heroku

1. Create Heroku app:
```bash
heroku create <app-name>
```

2. Add Procfile to project root:
```
web: python -m uvicorn backend.main:app --host 0.0.0.0 --port $PORT
```

3. Deploy:
```bash
git push heroku main
```

### AWS EC2

1. SSH into instance:
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

2. Install dependencies:
```bash
sudo apt update
sudo apt install python3-pip nodejs npm
```

3. Clone and setup:
```bash
git clone https://github.com/saynomorecode/dfhf.git
cd dfhf/backend
pip install -r requirements.txt
```

4. Run with systemd (optional):
```bash
sudo nano /etc/systemd/system/sentiment-api.service
```

Add:
```ini
[Unit]
Description=IMDB Sentiment Analyzer API
After=network.target

[Service]
Type=simple
User=ubuntu
WorkingDirectory=/home/ubuntu/dfhf/backend
ExecStart=/usr/bin/python3 -m uvicorn main:app --host 0.0.0.0 --port 8000
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Enable:
```bash
sudo systemctl start sentiment-api
sudo systemctl enable sentiment-api
```

## Production Checklist

### Security

- [ ] Enable HTTPS/SSL
- [ ] Set secure CORS headers
- [ ] Use environment variables for secrets
- [ ] Enable authentication if needed
- [ ] Rate limit API endpoints
- [ ] Set Content Security Policy headers

### Performance

- [ ] Enable caching (Redis, CDN)
- [ ] Compress responses (gzip)
- [ ] Optimize database queries
- [ ] Use load balancer for multiple instances
- [ ] Enable HTTP/2

### Monitoring

- [ ] Set up error tracking (Sentry)
- [ ] Monitor performance (New Relic, Datadog)
- [ ] Set up alerts
- [ ] Log application events
- [ ] Monitor uptime

### Backup & Recovery

- [ ] Backup model files regularly
- [ ] Version control for all code
- [ ] Document recovery procedures
- [ ] Test disaster recovery

## Environment Variables

### Frontend (.env.production)

```env
BACKEND_URL=https://api.example.com
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

### Backend

```env
PYTHONUNBUFFERED=1
MODEL_PATH=/path/to/models
DEBUG=false
```

## CI/CD Pipeline

GitHub Actions automatically:

1. Runs tests on push/PR
2. Lints code
3. Builds Docker images
4. Runs security scans

See `.github/workflows/ci.yml` for configuration.

## Rollback Procedures

### Vercel
```bash
vercel rollback
```

### Heroku
```bash
heroku releases
heroku rollback v<number>
```

### Docker
```bash
docker pull sentiment-analyzer:previous
docker run -p 3000:3000 -p 8000:8000 sentiment-analyzer:previous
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

### Backend Connection Issues

1. Check backend is running:
```bash
curl http://localhost:8000/api/v1/health
```

2. Check firewall rules
3. Verify BACKEND_URL environment variable
4. Check CORS settings

### Out of Memory

Increase memory allocation or scale horizontally with load balancer.

### Slow Predictions

- Check backend logs
- Monitor CPU/memory usage
- Consider caching predictions
- Optimize ML model

## Support

For deployment issues:
- Check logs: `docker logs <container-id>`
- GitHub Issues: https://github.com/saynomorecode/dfhf/issues
- Email: support@saynomorecode.dev

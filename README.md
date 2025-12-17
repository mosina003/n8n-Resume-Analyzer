# n8n Resume Analyzer

🚀 **Live Demo:** https://resume-analyzer-pi-two.vercel.app

AI-powered resume analysis tool that provides career guidance, skill gap analysis, job matching, and personalized learning roadmaps.

## Features

- 📄 **PDF Resume Upload** - Extract and analyze resume content
- 🤖 **AI-Powered Analysis** - Using Groq's LLaMA 3.3 70B model
- 🎯 **Job Matching** - Calculate match percentage with job descriptions
- 💪 **Skill Gap Analysis** - Identify strong and missing skills
- 📚 **Learning Roadmap** - 3-month personalized learning plan
- 🎓 **Career Guidance** - Best-fit career recommendations
- ✨ **Resume Improvements** - ATS optimization tips

## Tech Stack

- **Frontend:** React + Vite (Deployed on Vercel)
- **Backend:** n8n workflow automation (Deployed on Railway)
- **AI:** Groq API (Free tier)
- **Database:** MongoDB (for local development)

## Prerequisites

1. **Install Docker Desktop**
   - Download from: https://www.docker.com/products/docker-desktop
   - Install and restart your computer
   - Start Docker Desktop and ensure it's running

## Getting Started

### 1. Start n8n

```powershell
docker-compose up -d
```

### 2. Access n8n

Open your browser and go to: http://localhost:5678

**Default Credentials:**
- Username: `admin`
- Password: `admin`

⚠️ **Important:** Change these credentials in production!

### 3. Stop n8n

```powershell
docker-compose down
```

### 4. View Logs

```powershell
docker-compose logs -f n8n
```

## Configuration

You can modify the following in `docker-compose.yml`:

- **Port:** Change `5678:5678` to use a different port
- **Credentials:** Update `N8N_BASIC_AUTH_USER` and `N8N_BASIC_AUTH_PASSWORD`
- **Workflows:** Place workflow files in the `./workflows` directory

## Data Persistence

Your n8n data is stored in a Docker volume named `n8n_data`. This ensures your workflows and configurations persist even when the container is recreated.

## Troubleshooting

- **Docker not found:** Ensure Docker Desktop is installed and running
- **Port already in use:** Change the port in docker-compose.yml
- **Permission issues:** Run PowerShell as Administrator

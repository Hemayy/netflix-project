# Push Code to GitHub

## Quick Method (Double-click)
1. Double-click **PUSH-TO-GITHUB.bat** in the project folder
2. Follow the prompts (enter GitHub username and password/token if asked)

## Manual Method

Open PowerShell or Command Prompt in the project folder and run:

```bash
cd "C:\Users\Sharanya T K\OneDrive\Desktop\Netflix project"

# Initialize git (if not done)
git init

# Add remote
git remote add origin https://github.com/Hemayy/Netfixxx.git

# Add all files
git add .

# Commit
git commit -m "Initial commit: Netflix-style movie app"

# Push
git push -u origin main
```

## If Git is Not Installed

1. Download Git from: https://git-scm.com/download/win
2. Install with default settings
3. Close and reopen your terminal
4. Run PUSH-TO-GITHUB.bat again

## Authentication

If prompted for credentials:
- **Username**: Your GitHub username
- **Password**: Use a **Personal Access Token** (not your GitHub password)
  - Create token: https://github.com/settings/tokens
  - Select scope: `repo`
  - Copy token and use it as password

# Claude Code - Personal Finance Tracker

## Project Context

This is a personal finance tracking web application built with vanilla JavaScript, HTML5, and Tailwind CSS. The application is optimized for performance (LCP < 2.5s, INP < 200ms) and is fully mobile-responsive.

### Project Structure
```
claude-code/
├── index.html          # Main HTML file with SEO optimization
├── css/
│   └── styles.css      # Custom styles and mobile optimizations
├── js/
│   └── app.js          # Application logic with performance optimizations
├── README.md           # Project documentation
├── .gitignore          # Git ignore rules
├── robots.txt          # SEO robots file
├── sitemap.xml         # SEO sitemap
└── claude.md           # This file
```

### Tech Stack
- HTML5 with semantic elements
- Tailwind CSS (CDN)
- Vanilla JavaScript (ES6+)
- Local Storage API

---

## Your Frequently Used Git Commands

These are the git commands you use most often, with shortcuts and common variations.

### Git Aliases (Add to ~/.gitconfig)

```ini
[alias]
    # Your most used commands
    a = add
    aa = add --all
    co = checkout
    cob = checkout -b
    cm = commit -m
    cam = commit -am
    ps = push
    pso = push origin
    pl = pull
    plo = pull origin

    # Additional useful shortcuts
    st = status
    s = status -s
    d = diff
    l = log --oneline
    unstage = reset HEAD --
```

### Quick Command Reference

#### 1. git init
```bash
# Initialize a new Git repository
git init

# Initialize with default branch name
git init -b main
git init -b claude-code

# Initialize and set remote
git init && git remote add origin <url>
```

#### 2. git add
```bash
# Add specific file
git add filename.txt

# Add all files in current directory
git add .

# Add all files (including deleted)
git add --all
git add -A

# Add multiple specific files
git add file1.txt file2.txt

# Add all files of a type
git add *.js
git add css/*.css

# Interactive add
git add -p

# Shortcut (with alias)
git a filename.txt
git aa  # add all
```

#### 3. git commit
```bash
# Commit with message
git commit -m "Your commit message"

# Add and commit in one step
git commit -am "Your message"

# Commit with multi-line message
git commit -m "Title" -m "Description"

# Amend last commit
git commit --amend -m "New message"

# Amend without changing message
git commit --amend --no-edit

# Shortcut (with alias)
git cm "Your message"
git cam "Add all and commit"
```

**Commit Message Tips:**
```bash
# Good commit messages
git commit -m "feat: add expense filtering"
git commit -m "fix: resolve date navigation bug"
git commit -m "docs: update README with setup instructions"
git commit -m "perf: optimize expense list rendering"
git commit -m "style: improve mobile button spacing"
```

#### 4. git push
```bash
# Push to remote (first time)
git push -u origin claude-code

# Push after tracking is set
git push

# Push to specific remote and branch
git push origin claude-code

# Push all branches
git push --all

# Push with tags
git push --tags

# Force push (use carefully!)
git push --force
git push -f

# Shortcut (with alias)
git ps
git pso claude-code
```

**Common Push Scenarios:**
```bash
# First push of new branch
git push -u origin feature-branch

# Regular push
git push

# Push and set upstream
git push --set-upstream origin claude-code
```

#### 5. git pull
```bash
# Pull from current branch
git pull

# Pull from specific remote/branch
git pull origin claude-code

# Pull with rebase (cleaner history)
git pull --rebase

# Pull and auto-stash changes
git pull --autostash

# Shortcut (with alias)
git pl
git plo claude-code
```

**Common Pull Scenarios:**
```bash
# Start of workday
git pull origin claude-code

# Update before pushing
git pull --rebase

# Pull when you have uncommitted changes
git stash && git pull && git stash pop
```

#### 6. git checkout
```bash
# Switch to existing branch
git checkout claude-code
git checkout main

# Create and switch to new branch
git checkout -b feature/new-feature

# Discard changes in file
git checkout -- filename.txt

# Discard all changes
git checkout -- .

# Checkout specific commit
git checkout abc1234

# Checkout remote branch
git checkout -b local-name origin/remote-name

# Shortcut (with alias)
git co claude-code
git cob feature/new-feature
```

**Common Checkout Scenarios:**
```bash
# Create feature branch
git checkout -b feature/expense-export

# Switch back to main branch
git checkout claude-code

# Undo changes to a file
git checkout -- index.html

# Switch to previous branch
git checkout -
```

---

## Common Workflows Using Your Commands

### Workflow 1: Initialize New Repository
```bash
# Step 1: Initialize
git init

# Step 2: Add files
git add .

# Step 3: First commit
git commit -m "Initial commit"

# Step 4: Add remote
git remote add origin <your-repo-url>

# Step 5: Push
git push -u origin main
```

### Workflow 2: Daily Development Cycle
```bash
# Morning: Pull latest changes
git pull

# Make changes to files...

# Check what changed
git status

# Add changes
git add .

# Commit
git commit -m "feat: description of changes"

# Push to remote
git push
```

### Workflow 3: Feature Branch Workflow
```bash
# Create and switch to feature branch
git checkout -b feature/new-feature

# Make changes...

# Add and commit
git add .
git commit -m "feat: implement new feature"

# Push feature branch
git push -u origin feature/new-feature

# Switch back to main branch
git checkout claude-code

# Pull latest
git pull

# Merge feature (if no PR)
git merge feature/new-feature

# Push merged changes
git push
```

### Workflow 4: Quick Fix Workflow
```bash
# Check current status
git status

# Add specific file
git add filename.txt

# Quick commit
git commit -m "fix: resolve bug description"

# Push immediately
git push
```

### Workflow 5: Undo and Retry
```bash
# Oops, made a mistake in file
git checkout -- filename.txt

# Or undo all uncommitted changes
git checkout -- .

# Made wrong commit? Undo it (keeps changes)
git reset --soft HEAD~1

# Fix and recommit
git add .
git commit -m "Correct commit message"
```

---

## One-Liner Command Combinations

```bash
# Add all and commit
git add . && git commit -m "message"

# Add, commit, and push
git add . && git commit -m "message" && git push

# Pull, add, commit, push
git pull && git add . && git commit -m "message" && git push

# Create branch and push
git checkout -b new-branch && git push -u origin new-branch

# Stash, pull, unstash
git stash && git pull && git stash pop
```

---

## Initial Setup for This Project

#### When Starting Fresh
```bash
# Step 1: Initialize repository
git init

# Step 2: Add remote
git remote add origin <repository-url>

# Step 3: Check remote
git remote -v

# Step 4: Create initial branch
git checkout -b claude-code

# Step 5: Add all files
git add .

# Step 6: Initial commit
git commit -m "First Commit"

# Step 7: Push to remote
git push -u origin claude-code
```

#### Daily Workflow
```bash
# Check status
git status
# or with alias:
git st

# View changes
git diff

# Add all changes
git add .
# or specific files:
git add index.html css/styles.css

# Commit with message
git commit -m "Your commit message"

# Push to remote
git push origin claude-code
# or if tracking is set:
git push

# Pull latest changes
git pull origin claude-code
```

#### Branch Management
```bash
# Create and switch to new branch
git checkout -b feature/new-feature

# Switch branches
git checkout claude-code
git checkout main

# List all branches
git branch -a

# Delete branch
git branch -d branch-name
```

#### Common Scenarios
```bash
# Undo last commit (keep changes)
git reset --soft HEAD^

# Unstage file
git reset HEAD filename

# Discard changes in file
git checkout -- filename

# View commit history
git log --oneline --graph

# View last commit
git log -1

# Stash changes temporarily
git stash
git stash pop

# Amend last commit
git commit --amend -m "New message"
```

#### Working with Remotes
```bash
# View remotes
git remote -v

# Fetch from remote
git fetch origin

# Pull with rebase
git pull --rebase origin claude-code

# Push new branch to remote
git push -u origin branch-name

# Delete remote branch
git push origin --delete branch-name
```

---

## Development Workflow

### Before Starting Work
```bash
# 1. Check current branch
git status

# 2. Pull latest changes
git pull origin claude-code

# 3. Create feature branch (optional)
git checkout -b feature/your-feature
```

### While Working
```bash
# 1. Check what changed
git status
git diff

# 2. Stage changes
git add .

# 3. Commit with descriptive message
git commit -m "feat: add new feature description"
```

### Commit Message Convention
```
feat: New feature
fix: Bug fix
docs: Documentation changes
style: Formatting, missing semicolons, etc.
refactor: Code restructuring
perf: Performance improvements
test: Adding tests
chore: Maintenance tasks
```

### After Completing Work
```bash
# 1. Ensure everything is committed
git status

# 2. Push to remote
git push origin claude-code

# 3. Create pull request (if using feature branches)
# Use GitHub UI or gh CLI:
gh pr create --title "Feature title" --body "Description"
```

---

---

## Quick Cheat Sheet (Your 6 Commands)

### Ultra-Quick Reference

| Command | What It Does | Common Usage |
|---------|-------------|--------------|
| `git init` | Create new repository | `git init` |
| `git add` | Stage changes | `git add .` or `git add filename` |
| `git commit` | Save changes | `git commit -m "message"` |
| `git push` | Upload to remote | `git push` or `git push -u origin branch` |
| `git pull` | Download from remote | `git pull` or `git pull origin branch` |
| `git checkout` | Switch branch/undo | `git checkout branch` or `git checkout -- file` |

### Most Common Combinations

```bash
# Complete workflow (add, commit, push)
git add .
git commit -m "your message"
git push

# One-liner version
git add . && git commit -m "your message" && git push

# Create new branch and switch
git checkout -b new-branch-name

# Undo file changes
git checkout -- filename

# Start work (update from remote)
git pull

# Setup new repo completely
git init && git add . && git commit -m "Initial commit"
```

### Emergency Commands

```bash
# Undo uncommitted changes to a file
git checkout -- filename

# Undo uncommitted changes to all files
git checkout -- .

# Undo last commit (keeps your changes)
git reset --soft HEAD~1

# Discard last commit and all changes (CAREFUL!)
git reset --hard HEAD~1

# See what files would be cleaned
git clean -n

# Remove untracked files
git clean -fd
```

---

## Project-Specific Git Notes

### Current Branch
- Main branch: `claude-code`
- All work should be committed to this branch

### Files to Always Commit
- index.html
- css/styles.css
- js/app.js
- README.md
- .gitignore
- robots.txt
- sitemap.xml

### Files Ignored by Git (see .gitignore)
- .DS_Store
- .vscode/
- node_modules/ (if added later)
- .env files

### Recommended Commit Frequency
- After completing a feature
- After fixing a bug
- Before making major changes (safety commit)
- At end of work session

---

## GitHub CLI (gh) Commands

If you have GitHub CLI installed:

```bash
# View repository
gh repo view

# Create pull request
gh pr create --title "Title" --body "Description"

# View pull requests
gh pr list

# Check out a PR
gh pr checkout <number>

# View issues
gh issue list

# Create issue
gh issue create
```

---

## Tips and Best Practices

### 1. Commit Often
- Make small, focused commits
- Each commit should represent one logical change

### 2. Write Good Commit Messages
- Use present tense ("add feature" not "added feature")
- Be descriptive but concise
- Reference issue numbers if applicable

### 3. Keep Branches Clean
- Pull before pushing
- Resolve conflicts locally
- Delete merged branches

### 4. Use .gitignore
- Never commit sensitive data
- Ignore OS-specific files
- Ignore build artifacts

### 5. Review Before Committing
```bash
# Always check what you're committing
git status
git diff
```

---

---

## Visual Workflow Diagram

```
                    TYPICAL GIT WORKFLOW

1. PULL           2. EDIT         3. ADD           4. COMMIT         5. PUSH
   ↓                 ↓               ↓                ↓                ↓
git pull    →   [edit files]  →  git add .  →  git commit -m  →  git push
   ↓                                                "message"
[update local]


                 CREATE NEW BRANCH WORKFLOW

1. CREATE         2. SWITCH        3. WORK          4. PUSH
   ↓                 ↓               ↓                ↓
git checkout -b  [automatic]   git add .      git push -u
  new-branch                    git commit     origin new-branch


                    UNDO WORKFLOWS

Undo File:          Undo Commit:         Undo Everything:
   ↓                    ↓                      ↓
git checkout --    git reset --soft      git reset --hard
  filename           HEAD~1                  HEAD
```

---

## Shell Aliases (Optional Setup)

Add these to your `~/.zshrc` or `~/.bashrc` for even faster commands:

```bash
# Git aliases for your 6 commands
alias ga='git add'
alias gaa='git add .'
alias gc='git commit -m'
alias gp='git push'
alias gl='git pull'
alias gco='git checkout'

# Combined workflows
alias gacp='git add . && git commit -m "$1" && git push'
alias gpl='git pull'

# Git status shortcuts
alias gs='git status'
alias gss='git status -s'

# Usage examples:
# ga filename.txt
# gaa
# gc "your message"
# gacp "quick commit and push"
```

To use these, add them to your shell config and run:
```bash
source ~/.zshrc  # or source ~/.bashrc
```

---

## Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

---

**Last Updated**: 2025-11-27
**Project Version**: 1.0
**Git Branch**: claude-code

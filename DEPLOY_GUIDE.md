# How to Deploy Your Site to GitHub Pages

Since you mentioned the site "doesn't go up" (안올라가), it's likely because simply uploading files doesn't work for this kind of modern website. You need to "build" it and "deploy" it.

I have already set up the configuration for you. Please follow these steps exactly:

## Step 1: Create a Repository on GitHub
1. Go to [GitHub.com](https://github.com) and sign in.
2. Click the **+** icon in the top right and select **New repository**.
3. Name it `guide-book` (or anything you like).
4. Make sure it is **Public**.
5. Click **Create repository**.

## Step 2: Connect Your Project to GitHub
Open your terminal (where you are running the site) and run these commands one by one:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
# REPLACE THE URL BELOW WITH YOUR ACTUAL REPOSITORY URL
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

## Step 3: Deploy the Site
Now that your code is on GitHub, run this special command I created for you:

```bash
npm run deploy
```

## Step 4: Enable GitHub Pages
1. Go to your repository on GitHub.
2. Click **Settings** (top right tab).
3. Click **Pages** (on the left sidebar).
4. Under **Source**, select **Deploy from a branch**.
5. Under **Branch**, make sure it says `gh-pages` and `/ (root)`. (This might happen automatically after Step 3).
6. Click **Save** if needed.

Wait a minute or two, and your site will be live! GitHub will show you the URL (usually `https://your-username.github.io/repo-name/`).

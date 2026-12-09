# PaperNest Stationery Website

A simple 3-page static website (Home, Products, Contact) with a GitHub Actions workflow that validates the HTML and deploys to GitHub Pages.

## Structure

```
.
├── .github/workflows/deploy.yml   # CI/CD workflow
└── site/
    ├── index.html
    ├── products.html
    ├── contact.html
    ├── style.css
    └── script.js
```

## Run locally

Open `site/index.html` in your browser, or run:

```
cd site
python -m http.server 8000
```

Then visit http://localhost:8000

## Deploy with GitHub Actions

1. Create a new GitHub repository and push this project to the `main` branch.
2. In the repository go to **Settings -> Pages**.
3. Under **Build and deployment -> Source**, choose **GitHub Actions**.
4. Push any change to `main`. The workflow runs, validates the HTML and deploys.
5. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

The workflow also runs on pull requests (validation only) and can be started manually from the **Actions** tab.

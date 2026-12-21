# Wise AI Lesson 8: GitHub Pages, Zero to Hero (Your Free Website)

Built 2026-12-19 from Thomas's guide "GitHub Pages: Zero to Hero", made with his two-step prompt method (his dictated prompt, then an improved prompt, then a one-file website). Live guide: https://my-blue-ocean.github.io/github.pages/. Follows [../Lesson-Plan.md](../Lesson-Plan.md).

Track: A, Personal; C, Small Business; D, Christian (ministry and Bible study sites). Level: 4 to 6. Time: 60 to 120 minutes (one level per sitting is fine). Comes after [Lesson 7](Lesson-07-AI-for-Education-Zero-to-Hero-Site.md); pairs with [Lesson 9](Lesson-09-AI-Website-Builder-Zero-to-Hero.md), where AI writes the page you publish here.

## Main idea

A website is just a set of files. GitHub Pages takes the files in a GitHub repository and publishes them as a free website at username.github.io. You can go from "What is GitHub?" to your own domain one small level at a time. Every level has a goal, steps, what you should see, a common mistake and a quick check.

How this guide was made (Thomas's method from Lessons 1 and 4):
1. His prompt: "Create a beautiful website with one HTML file containing HTML/JS/CSS with the following content: Create a zero to hero guide on how to create GitHub Pages."
2. He asked the AI: "You are the best prompt engineer. Validate, optimize, improve the following prompt:" and pasted his prompt.
3. He ran the improved prompt and published the result with GitHub Pages, the same steps this lesson teaches.

## Section 1. What Tools Are Available

- **GitHub** (github.com): a free account; the website stores your files and their history.
- **GitHub Pages**: the free publishing switch inside each repository (Settings, then Pages).
- **Your browser**: Levels 0 to 4 need nothing else.
- **GitHub Desktop** (desktop.github.com) or **VS Code** (code.visualstudio.com) with Git: for Level 5.
- **A domain name** from a registrar (about $10 to $20 a year for a .com): only for Level 6.
- **Gemini or another AI**: to explain any step you do not understand, or to write your page (Lesson 9).

## Section 2. Who Is the Audience

Beginners with no coding experience who want a free site:
- **Personal:** a resume page, a family page, a hobby page.
- **Small business:** a landing page or a page for each client or service.
- **Christian:** Bible study notes, devotionals, church event pages, one site per course (Thomas publishes his own studies this way).

## Section 3. What Does the Audience Want to Learn

### Level 0. What is GitHub Pages?

Three words first:
- **Website:** files (text, pictures, styling) a browser opens from an address.
- **GitHub:** a website that stores files and keeps a history of every change.
- **Repository (repo):** one project folder on GitHub.

Cost: free for a public repository. Publishing from a private repository needs a paid plan. A custom domain is bought separately.

| Works well | Does not work |
|---|---|
| Personal or business pages, portfolios, landing pages | Online stores that take payments on the site |
| Bible study notes, devotionals, event pages | Logins, member accounts, databases |
| Guides, documentation, blogs | Server code such as PHP or WordPress |

GitHub Pages hosts **static sites**: files that look the same for every visitor.

### Level 1. Get set up

1. Sign up at github.com. Pick a short, professional username: your site will be username.github.io.
2. Verify your email and choose the Free plan.
3. Turn on **two-factor authentication** (profile picture, Settings, Password and authentication). Save the recovery codes somewhere safe.

Tip: for a business or ministry, a free GitHub organization gives the site its own name (orgname.github.io).

### Level 2. Your first site in 10 minutes

1. Click **+**, then **New repository**. Name it exactly username.github.io (your username, lowercase). Make it Public and add a README.
2. **Add file, Create new file**, name it **index.html** (the home page).
3. Paste a simple page:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My First Website</title>
</head>
<body>
  <h1>Hello, world!</h1>
  <p>This is my very first website, published with GitHub Pages.</p>
</body>
</html>
```

4. Click **Commit changes** (a commit saves a change with a short message).
5. Wait about a minute, then open https://username.github.io.

Common mistake: a typo or capital letters in the repo name. It must match your username exactly.

### Level 3. Pages settings

- Repo **Settings, Pages**. Under Build and deployment, choose **Deploy from a branch**, branch **main**, folder **/ (root)** (or **/docs** if your files are in a docs folder). Save.
- "Your site is live at..." appears after a minute.
- The **Actions** tab shows each deployment: a green check means it published, a red X means it failed (click it to read why).

| | User site | Project site |
|---|---|---|
| Repo name | username.github.io | any name, e.g. bible-study |
| Address | https://username.github.io | https://username.github.io/bible-study |
| How many | one per account | as many as you want |

### Level 4. Make it look good

- **HTML** = content and structure. **CSS** = the look. **JavaScript** = behavior (optional).
- Add a **style.css** file and link it in the page head: `<link rel="stylesheet" href="style.css">`.
- Upload a photo with a simple lowercase name (photo.jpg) and always add **alt text** for screen readers.
- Make a second page (about.html) and a small menu linking the two.

Common mistake: Photo.JPG on your computer but photo.jpg in the code. Web servers treat capitals as different letters.

### Level 5. Work like a pro

Edit on your computer, preview, then publish.
- **GitHub Desktop:** Clone the repository, edit files, double-click index.html to preview, type a summary, **Commit to main**, then **Push origin**.
- **Git commands:** `git clone`, `git add .`, `git commit -m "message"`, `git push`. Try changes on a branch (`git switch -c new-homepage`) before merging to main.
- A **commit** saves on your computer; a **push** sends it to GitHub. Forgetting to push is the most common reason "nothing changed".

### Level 6. Custom domain and HTTPS

1. Buy a domain from a registrar.
2. Verify the domain in your GitHub account settings (Pages, Add a domain) to block takeovers.
3. At the registrar: a **CNAME** record for www pointing to username.github.io, and four **A** records for the bare domain pointing to GitHub's addresses (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153). Confirm these in GitHub's official "Configuring a custom domain" guide before you use them.
4. Repo Settings, Pages, **Custom domain**: type www.yourname.com and save.
5. Wait for DNS (minutes up to 24 hours), then tick **Enforce HTTPS**.

Remove any old "parking" records for the same names.

### Level 7. Hero level

- A **404.html** page for addresses that do not exist.
- **SEO basics:** a unique title and description on every page, one h1 per page, a sitemap.xml submitted to Google Search Console and Bing.
- **Jekyll** themes turn Markdown files into styled pages (_config.yml); an empty **.nojekyll** file turns that off. Folders starting with an underscore disappear unless you add .nojekyll.
- **GitHub Actions** for sites that need a build step (Hugo, Astro and similar).
- **Analytics** (a privacy-friendly service) and an **accessibility** check with Chrome's Lighthouse.

### Troubleshooting

| Problem | Fix |
|---|---|
| 404 "There isn't a GitHub Pages site here" | Check Settings, Pages (branch and folder), that index.html is in that folder, and the repo name spelling. |
| My changes don't show | Wait 1 to 2 minutes, check the Actions tab, then hard refresh (Ctrl+Shift+R or Cmd+Shift+R). |
| Custom domain doesn't work | Compare records with Level 6, remove extras, wait up to 24 hours. |
| "Enforce HTTPS" is greyed out | The certificate is still being issued; wait, or remove and re-add the domain. |
| Images broken online only | Match file names exactly; on project sites use relative paths (images/photo.jpg). |

### Let AI help you

When a step is unclear, ask Gemini with Lesson 3's habits:
- "I am a complete beginner. Explain what a repository and a commit are, like I am 12."
- "My GitHub Pages site shows a 404. Here is what I did: [steps]. What should I check first?"
- Check what the AI says against GitHub's official Pages documentation: buttons and limits change.

## Practice

1. Publish the "Hello, world" page at username.github.io (Level 2).
2. Add style.css, a photo with alt text and an About page (Level 4).
3. Make a project site for one topic (for example a Bible study or a service) and send someone the link.
4. Stretch: clone your site with GitHub Desktop, change one line, commit and push (Level 5).

## Quiz

1. What does GitHub Pages do, in one sentence?
2. What must the home page file be named?
3. What repo name gives you a site at username.github.io?
4. A repo named recipes under the user anna publishes where?
5. What is the difference between a commit and a push?
6. Which DNS record points www to GitHub?

Answer key: 1. It turns the files in a GitHub repository into a free website. 2. index.html 3. Exactly username.github.io, with your own username in lowercase. 4. https://anna.github.io/recipes 5. A commit saves a snapshot on your computer; a push uploads your commits to GitHub. 6. A CNAME record pointing to username.github.io.

## Notes for Thomas

- Built from your live guide (https://my-blue-ocean.github.io/github.pages/, master copy my.docs/5.website/github.pages.html). The guide's full code samples, the cheat sheet and the glossary stay on the site; the lesson links to it.
- Added: how the guide was made with your prompt method, Section 2 audiences for all tracks, AI-help prompts, practice, and a quiz in the app's format.
- GitHub's IP addresses and button names are from the guide; recheck them in GitHub's docs before teaching.

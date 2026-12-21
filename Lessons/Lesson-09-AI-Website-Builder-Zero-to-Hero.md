# Wise AI Lesson 9: AI Website Builder, Zero to Hero (One File, Dark Blue Gradient)

Built 2026-12-19 from Thomas's guide "AI Website Builder: Zero to Hero", made with his two-step prompt method. Live guide: https://my-blue-ocean.github.io/ai.website/. Follows [../Lesson-Plan.md](../Lesson-Plan.md).

Track: A, Personal; C, Small Business; D, Christian (ministry and Bible study sites). Level: 4 to 6. Time: 60 to 120 minutes. Comes after [Lesson 8](Lesson-08-GitHub-Pages-Zero-to-Hero.md), which shows how to publish the page you make here.

## Main idea

You bring the ideas and the judgment; the AI writes the code. With clear prompts, an AI assistant (Gemini, Claude or ChatGPT) can build a polished one-page website in a single index.html file: HTML, CSS and JavaScript together. Every level improves the same page. The example is a landing page for "Bright Path Coaching"; use your own business or ministry instead.

How the guide was made (Thomas's method):
1. His prompt: "Create a beautiful website with one HTML file containing HTML/JS/CSS with the following content: Create a zero to hero guide on how to create a beautiful website using an LLM with one HTML file containing HTML/JS/CSS and with a dark blue gradient theme."
2. "You are the best prompt engineer. Validate, optimize, improve the following prompt:" then his prompt.
3. He ran the improved prompt and published the result on GitHub Pages.

## Section 1. What Tools Are Available

- **An AI chat assistant:** Gemini (gemini.google.com), Claude or ChatGPT. Free plans work.
- **A plain-text code editor:** VS Code (code.visualstudio.com). Not Word.
- **A web browser** with **Inspect** (right-click) to see errors and test phone sizes.
- **Free publishing:** GitHub Pages ([Lesson 8](Lesson-08-GitHub-Pages-Zero-to-Hero.md)) or Netlify Drop (app.netlify.com/drop).

## Section 2. Who Is the Audience

No coding experience needed.
- **Personal:** a personal or family page.
- **Small business:** a landing page with services and a contact button.
- **Christian:** a church event page, a ministry page, a Bible study page (paste every verse from your own KJV Bible).

## Section 3. What Does the Audience Want to Learn

### Level 0. What an AI can and can't do

- An **LLM** is the technology behind chat assistants. You type a **prompt**; it writes back, including website code.
- It writes three languages: **HTML** (walls and rooms), **CSS** (paint and furniture, including gradients), **JavaScript** (light switches).
- Honest limits: it makes mistakes, it can **invent facts, prices, links or testimonials**, and the same prompt gives a different page each time.

### Level 1. Your first AI-made page

1. New chat. Send the starter prompt:
   > Create a simple one-page website in a single HTML file, with all CSS inside a style tag. It's for "Bright Path Coaching", a coaching business that helps small business owners grow. Include a heading, one short welcome paragraph and a button that says "Book a free call". Give me the complete file in one code block.
2. Copy the code block. In VS Code, New File, paste, save as **index.html** in a folder named my-website.
3. Double-click index.html to open it in your browser.

Common mistake: the file is secretly index.html.txt. Turn on file extensions and rename it.

### Level 2. Writing great website prompts: the eight parts

| Part | Example |
|---|---|
| 1. Role | "You are an expert web designer." |
| 2. Goal | "Create a landing page for my coaching business." |
| 3. Audience | "Small business owners, not tech-savvy." |
| 4. Sections | "Header, hero, About, Services, Contact, footer." |
| 5. Content | Your real words, names and facts. |
| 6. Style | "Dark blue gradient, modern, friendly." |
| 7. Technical rules | "One HTML file, all CSS and JS inline, no external libraries, works on phones." |
| 8. Output format | "Give me the complete file in one code block." |

Use the fill-in template from the live guide. Add: "Use only the content I gave you, and do not invent testimonials, prices or facts." Search your prompt for "[" before sending so no placeholder is left.

### Level 3. The dark blue gradient design

Give exact color codes, not vague words: navy #0a1630, deep blue #0f2a5c, royal #1d4ed8, bright #2563eb, sky accent #38bdf8, text #e8eefc.

Design words that work: **linear gradient**, **radial gradient** (a soft glow from one corner), **glass cards**, **glowing pill buttons**, **gradient text**. The design prompt in the guide restyles the page and ends with "Keep all my content exactly the same. Give me the complete updated file."

If text is hard to read: "Increase text contrast so all text meets WCAG AA on the dark background."

### Level 4. Improve by conversation

Golden rules:
- One change per message.
- Say what to keep: "Keep everything else the same."
- Always ask for "the complete updated file."
- Save a copy before each big change (index-v1.html, index-v2.html).

Send one at a time: a services grid of three glass cards; a phone-friendly layout with a "☰ Menu" button; JavaScript for the menu, smooth scrolling, a back-to-top button and gentle fade-in, respecting reduced motion.

### Level 5. Check and fix the AI's work

You are the editor. Checklist: every word true and in your voice; every link and button works; it looks right on a phone; text is readable; Tab reaches every link; the browser console (right-click, Inspect, Console) shows no red errors.

A good bug report to the AI has four parts: what you did, what happened, what you expected, and the error message. Use the guide's fix prompt, which ends "Keep everything else the same. Give me the complete updated file."

### Level 6. Make it yours, keep it safe

- **Your voice:** paste 3 to 5 sentences you wrote and ask the AI to match the tone without adding claims.
- **Your images:** photo.jpg in the same folder, with alt text.
- **Never paste** passwords, API keys, bank details, or private customer or student information into an AI chat.
- Check every fact. Use images you have the right to use. Don't copy another site's design or text.

### Level 7. Hero level

- One **polish prompt** for accessibility, SEO (title and description, Open Graph tags) and speed, asking the AI to list what it changed in 5 bullets.
- **Keep versions;** the newest good one is always index.html.
- **Publish free:** drag the folder onto Netlify Drop, or follow [Lesson 8](Lesson-08-GitHub-Pages-Zero-to-Hero.md) for GitHub Pages. Run the Level 5 checklist before every publish.

### Prompt library (from the guide)

Ten ready prompts on the live guide: add a section, change theme colors, rewrite the text (3 options first), add a FAQ, add events, fix the phone layout, explain the code, add a dark/light toggle, start a new page from this one, and a final review before publishing.

### Let AI tutor you

Use the AI as a tutor while you build: "Explain this page's code to me like I'm a complete beginner. Go section by section, and tell me which lines to change to edit the headline, the colors and the email address."

## Practice

1. Make the Level 1 page and open it in your browser.
2. Fill in the eight-part template with your own business, ministry or personal details and build the full page.
3. Apply the dark blue design, then make three follow-up changes, one per message, saving versions.
4. Run the Level 5 checklist, then publish with Lesson 8.

## Quiz

1. What is a prompt?
2. Which language controls the dark blue gradient?
3. Name three of the eight parts of a strong website prompt.
4. Which phrase protects your content when you ask for changes?
5. What four things make a good bug report to the AI?
6. Name two things you should never paste into an AI chat.

Answer key: 1. The request or instructions you type to the AI. 2. CSS. 3. Any three of: role, goal, audience, sections, content, style, technical rules, output format. 4. "Keep everything else the same" (and "Keep all my content exactly the same"). 5. What you did, what happened, what you expected, and the error message. 6. Any two of: passwords, API keys, bank details, private customer or student information.

## Notes for Thomas

- Built from your live guide (https://my-blue-ocean.github.io/ai.website/, master copy my.docs/5.website/ai.website.html). The full prompts, gradient previews, the example finished page and the glossary stay on the site; the lesson points to them.
- Added: how the guide was made with your prompt method, audiences for all tracks, practice, and a quiz in the app's format.

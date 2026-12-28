# Build Your First Website with Microsoft Copilot

*Professional beginner training aid | Guided hands-on exercise | 45–60 minutes*

**Outcome:** Create a simple, mobile-friendly one-page website, test it in your browser, and optionally publish it with GitHub Pages.

**Example project:** Sunny Bakery. All sample products and business information are fictional and must be replaced before publishing.

**What you need:** A browser, Microsoft Copilot, a plain-text editor (such as Notepad), and an optional GitHub account for publishing.

**Training route:** Copilot helps write the HTML/CSS/JavaScript; you review, save and publish it. Copilot Chat is not itself a website hosting service.

## 1 | Plan the website (5 minutes)

Before generating code, decide who the website serves and what visitors should do. For this exercise, the audience is local bakery customers and the goal is to view products and contact the shop.

- **Website sections:** Home, Menu, About, Contact.
- **Style:** warm cream, coral accent, readable dark text.
- **Success:** all links work and the layout fits a phone.

## 2 | Ask Copilot to plan it (5 minutes)

> Act as a beginner-friendly web designer. I want a one-page website for a fictional neighborhood bakery called Sunny Bakery. Suggest the sections, a simple color palette, and the content for each section. Keep the language friendly and clear. Mark all business details as sample content.

**Check the result:** Are the sections appropriate? Is the copy clear? Remove anything inaccurate before moving on.

## 3 | Ask Copilot to build it (10 minutes)

> Create a complete one-page website for Sunny Bakery. Return ONE self-contained index.html file containing HTML, CSS and minimal JavaScript. Include Home, Menu, About and Contact sections, sample menu cards, working navigation links, responsive mobile layout, accessible headings, keyboard-friendly controls and a visible focus style. Use no external libraries or image URLs. Make the site attractive with CSS shapes and gradients. Add comments explaining the main sections.

**What the code means:** HTML is the content and structure; CSS controls appearance; JavaScript handles interactive behavior. Ask Copilot to explain any unfamiliar part.

## 4 | Save and preview (5 minutes)

- Copy the complete code, including the opening `<!DOCTYPE html>` and closing `</html>`.
- Open Notepad or another plain-text editor and paste the code.
- Save the file as `index.html`. In Notepad, choose **All Files** as the file type if necessary.
- Double-click `index.html` to open it in your browser.

## 5 | Improve the website with Copilot (10 minutes)

Make one change at a time. Save a backup copy before replacing the entire file. After each update, preview and test again.

**Example A: Better writing**

> Rewrite the Home and About sections to sound welcoming and professional. Keep all facts clearly fictional. Return the complete updated index.html file.

**Example B: Better mobile layout**

> Review this HTML for narrow phone screens. Prevent horizontal scrolling, make cards stack neatly, and ensure buttons are easy to tap. Return the complete corrected file. [Paste code]

**Example C: Subtle animation**

> Add subtle hover and fade-in effects without distracting visitors. Respect prefers-reduced-motion. Return the full updated index.html.

**Example D: Fix a broken button**

> The Contact navigation link does not scroll to the Contact section. Find the cause, explain it in plain English, and return corrected code. [Paste code]

## 6 | Test like a website owner (5 minutes)

- **Navigation:** each link takes you to the correct section.
- **Mobile:** resize the browser narrow; no sideways scrolling or cut-off text.
- **Accessibility:** headings are in order, links are descriptive, keyboard Tab reaches controls, focus is visible.
- **Content:** sample prices, address, opening hours and claims are replaced or removed.
- **Images:** you own or have permission to use every published visual.

**Trainer tip:** Ask learners to find and fix one intentional error, such as a broken section link or a card that overflows on mobile.

## 7 | Publish with GitHub Pages (10 minutes, optional)

GitHub Pages can publish a simple static website from a repository. These steps follow GitHub documentation. Your published website is public, so remove passwords and private data first.

- Sign in to GitHub and create a new public repository, such as `sunny-bakery-demo`.
- Upload your finished `index.html` into the repository root and commit the change.
- Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
- Select your source branch (often `main`) and the `/(root)` folder, then save.
- Wait for publishing, open the site link from Pages settings, and repeat your checks.

**Important:** A contact form that merely looks like a form does not automatically send messages. A static site needs an appropriate backend or form service to process submissions.

## 8 | Final learner checklist

- [ ] I can explain what HTML, CSS and JavaScript do.
- [ ] I used Copilot prompts to create and revise a website.
- [ ] I saved and opened index.html successfully.
- [ ] I tested navigation, mobile layout and keyboard access.
- [ ] I checked every factual claim and removed placeholder information.
- [ ] I can explain how to publish a static website safely.

## Practice challenge

Create a second one-page site for a personal portfolio, local club or hobby. Change the audience, tone, sections and colors. Keep the same build-test-improve workflow.

## Trainer notes and reference links

**Suggested delivery:** Demonstrate each step first, then let learners repeat it. Pause after code generation and again after publishing. Keep a backup of the last working index.html.

**Common issues:** If the browser displays code as text, check the file extension. If the page looks broken, ask Copilot to check missing closing tags or CSS. If Pages returns a 404, verify the source branch and the location of index.html.

### Official sources

- Microsoft Copilot: How to use AI to create a website
- Microsoft Learn: HTML and CSS for beginners
- GitHub Docs: Create a GitHub Pages site
- GitHub Docs: Configure a publishing source

*Visual in this file was generated with Microsoft Copilot.*

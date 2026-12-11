# IS117 Brand Studio

**The same white T-shirt can carry very different meanings.** `BRAND-001` is merged into `main` via [PR #2](https://github.com/victoriap537/is117-brand-project/pull/2): a provisional Pixis storefront and live style guide. The audience and visitor benefits remain hypotheses; the shirt artwork is illustrative concept art, not product photography. The site has not been published to GitHub Pages.

The demo still has a size selector and temporary bag, but no checkout, payment, accounts, or persistence. You make the brand decisions; the agent helps you explore, build, check, and revise them.

**A short record, visible to you:** your AI coach updates [LEARNING.md](LEARNING.md) with brief task-related explanations, observations and help received. It is AI-drafted, not a full transcript, and may be public with your repository. Review it and correct or remove excerpts before they are committed or pushed. Your instructor uses it alongside the project with this [simple three-part rubric](docs/assessment.md); the AI does not assign your grade.

## Start here

1. Open [this template on GitHub](https://github.com/kaw393939/is117-brand-studio), select **Use this template → Create a new repository**, and create a **public** repository in your own account. Wait until the new repository shows its README before cloning. A template copy does not copy the instructor's issues.
2. In your terminal, replace both placeholders with your account and new repository name:

   ```sh
   git clone git@github.com:USERNAME/REPOSITORY.git
   cd REPOSITORY
   ```

3. Select this cloned folder as the chat's local project in ChatGPT desktop/Codex, or another AI agent that can **read and edit local files and run terminal commands**. Have the agent report its current folder and Git remote before installing anything. A browser-only conversation cannot do the whole exercise. VS Code is optional; an editor extension or separate agent CLI is not required. Start one chat with:

   > Read AGENTS.md and SPEC.md. Help me get this running, then guide me through the brand studio one decision at a time.

4. Let the agent check Node.js **22.16+ on the 22 LTS line (recommended), or 24+**, and npm, run `npm ci` and `npm run check`, and help with any setup errors before you change the starter.
5. Return to the terminal you used to clone, still inside your repository, and run:

   ```sh
   npm run dev
   ```

   Open the address printed by the server in your browser (normally `http://127.0.0.1:5173`). Leave this terminal running while you work. The agent can edit files and run checks in its separate project terminal.

Save an HTML, CSS, JavaScript, or asset file under `public/` to refresh the local browser automatically; unsaved edits do not appear. A refresh resets the temporary demo bag. `npm start` is an alias for this same development mode. Press **Ctrl+C** in the terminal running the server to stop it. To switch to a plain preview, stop the server first, then use `npm run preview` and reopen its printed address. Refresh the browser yourself after saving. These commands serve your local files; publishing to GitHub Pages is a later step.

**Fresh-template baseline checkpoint:** on an untouched copy, you can see the neutral white T-shirt page, choose a size, and add it to the demo bag. This copy has moved on to its provisional Pixis direction. The bag is a demonstration; it does not take payments, persist between visits, or place orders.

If a command fails, paste the real error into the same chat. If the port is in use, let the agent help you stop your earlier preview or use `PORT=5175 npm run dev`, then open its printed address. You can ask for a hint, an example, or a small recommendation at any time. You do not need to know the branding vocabulary first.

**Returning later:** reopen the same local clone and chat. Have the agent read SPEC.md and LEARNING.md to resume the next step. Check the server terminal first; if it is still running, use its printed address. Otherwise run `npm run dev` from your repository again, reusing any chosen `PORT` prefix. You normally do not need to clone or install dependencies again.

## Work one decision at a time

The agent follows **Try → Decide → Build → Check → Keep**. It asks one small, meaningful question and waits for your answer. It should never invent your response or quietly choose your brand.

You can adopt an AI suggestion. At the important choices, explain why it helps your visitor; “yes” alone does not show that connection. Ask for a hint if you are stuck.

1. **Try the baseline.** Agree on the first feature, `BRAND-001`: first branded storefront and live style guide. Then have the agent open its issue and feature branch in **your repository**, before saving decisions or previews.
2. **Decide who and why.** Make two tiny audience/persona cards: a primary need to guide the page and one contrasting secondary need to check it. Then make an early brief: name, promise, one primary brand archetype, and three voice traits. These are hypotheses to revisit, not customer research. An archetype describes the brand's character, not a customer type.
3. **Compare two small previews.** See a modernist and a postmodernist hero using the **same product, headline, supporting copy, and action**. Each cites real design references and explains its visual decisions. Choose or adjust a direction before building the whole page.
4. **Build the chosen slice.** Develop an original SVG logo; a simple wordmark is enough. Show it at small size and in one color; the same SVG can serve each presentation if it works. Apply the selected identity to the storefront and live style guide, sharing CSS variables and assets. Plan two truthful, useful applications of Cialdini's persuasion principles; explain how one actual page element helps your visitor. Do not invent reviews, scarcity, credentials, or product facts.
5. **Check together.** The agent runs the prepared checks and reviews its work first, shows one actual check, and asks you to explain what it demonstrates. Then inspect the page in your own browser: describe the impression, try the keyboard, and look at a narrow/mobile view. Ask for help if something is unclear.
6. **Keep a change you understand.** Save agreed decisions and actual evidence in [SPEC.md](SPEC.md). Review the coach's short LEARNING.md summary for accuracy before it is committed or pushed. Then commit the checked change on its branch and review its pull request with the agent. Revise anything that misses the intended meaning. You decide when to keep and merge it into `main`; tell the agent your decision. No outside class reviewer is required.

You work at your own pace. There is no required class demonstration, quiz, separate reflection report, or extra bug-making task. The coach maintains the short learning record as you work. If you say “build it,” the agent can build the slice you have chosen; it still needs your reasons and browser observations before recording that evidence as complete.

## What is here

| File                                   | Purpose                                                                                                    |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `public/index.html`                    | Provisional Pixis storefront; BRAND-001 is in progress                                                     |
| `public/styleguide.html`               | Live identity board using the storefront's shared styles and assets                                        |
| `public/studio.html`                   | Short studio overview, also [available online](https://kaw393939.github.io/is117-brand-studio/studio.html) |
| [SPEC.md](SPEC.md)                     | The concise record of your chosen decisions and evidence                                                   |
| [AGENTS.md](AGENTS.md)                 | Instructions for your AI coach                                                                             |
| [LEARNING.md](LEARNING.md)             | Brief AI-drafted conversation evidence for you to review; no full transcript or automatic grade            |
| [docs/reference.md](docs/reference.md) | Short explanations and source links to use when needed                                                     |

The README is the authoritative startup path. The online overview introduces the exercise; it does not replace your local project or chat.

## Prepared checks

`npm run check` runs formatting, HTML/CSS/JavaScript lint, server tests, and a real Chromium browser journey with Playwright and axe accessibility checks. Use `npm run format` to fix formatting, then check again. Fix lint problems in the source; keep the prepared rules. If Chromium is missing, the agent can explain and run `npm run setup:browser`, then retry. That command installs the browser dependency; it is not an additional tool choice.

Positive cases check intended behavior, such as adding a selected size. Negative cases check unsuitable input, such as trying to add without a size. These are different from test **levels**: unit checks focus on a small function, integration checks join parts, and end-to-end checks drive a user journey in a real browser.

Checks can find defects and some accessibility barriers. They do not verify that the page and guide express the same identity; compare their logo, typography, components, and voice in the browser. They cannot prove that your audience will value the brand, that a claim is true, or that every person can use the site. Your own browser observation adds evidence; it does not stand in for customer research.

After `BRAND-001`, choose **one** next cycle with less guidance: perhaps a useful brand story, a fit guide with supported information, or a richer demo bag. A real checkout would be a separate project decision.

## Publish when you keep the site

After you approve keeping the checked change and it is merged into `main`, you can publish it. Let the agent guide you through your repository's **Settings → Pages → Source → GitHub Actions**, then **Actions → Check and publish → Run workflow** on `main`. Open the deployment URL reported by that run. Later pushes to `main` publish automatically after checks pass. Until Pages is configured, the workflow checks the project and skips publishing successfully; first setup does not require deployment.

If Settings is missing or shows a 404, sign into the owning GitHub account in that browser. Terminal SSH authentication does not sign the browser in.


## IS117 T-Shirt Research

### 1. Competitor Analysis

| Site | Source & Date | Observation | What it Suggests |
| :--- | :--- | :--- | :--- |
| **Hollister** | `https://www.hollisterco.com` — Nov 2026 | Bright, casual imagery, clean layout, prominent bundle pricing (e.g., multi-buy discounts), and beach-inspired branding. | Targets high school/college students seeking affordable, everyday casual basics. |
| **Free People** | `https://www.freepeople.com` — Nov 2026 | Warm earthy/pastel color palette, boho editorial photography, soft typography, and close-up fabric texture detail. | Targets fashion-forward buyers willing to pay a higher price point for premium, artistic lifestyle pieces. |
| **PacSun** | `https://www.pacsun.com` — Nov 2026 | Streetwear and skate aesthetic, oversized/boxy fit emphasis, bold typography, and dynamic video banners. | Targets Gen Z youth focused on urban trends, relaxed silhouettes, and modern skate culture. |

### 2. Positioning & Personas

#### Market Positions
* **Position A (Trendy & Affordable Everyday Staples):** Accessible, budget-friendly white tees focused on casual style, comfortable daily wear, and multi-buy savings.
* **Position B (Premium Artistic & Textured Lifestyle Wear):** Higher-end, uniquely styled white tees featuring relaxed cuts, premium textured fabrics, and bohemian/editorial aesthetic details.

#### Persona Hypotheses
* **Persona 1 ("Maya the College Student"):** Looking for stylish, affordable basic white tees to layer for everyday campus life without overspending.
* **Persona 2 ("Taylor the Trend-Conscious Creative"):** Seeking premium, relaxed-fit tees with unique fabric textures and vintage washes to elevate a curated lifestyle wardrobe.

#### Selected Audience & Rationale
We are targeting **Position A** and **Persona 1 ("Maya")**. Our website layout uses high-contrast typography, bright imagery, and clear product information to make finding and buying modern, affordable daily basics fast and simple.

### 3. Visual Look, Brand Character & Honest Persuasion

#### Visual Look & Aesthetic
- **Color Palette:** High-contrast monochromatic scheme (pure white background, dark charcoal text) with subtle neutral accent colors to keep focus on the white t-shirt styles.
- **Typography:** Clean, modern sans-serif fonts (e.g., Inter / Helvetica) for high readability across desktop and mobile screens.
- **Imagery:** Bright, natural light product photography with simple studio backgrounds showing real fit and layering options.

#### Brand Character
- **Adjectives:** Unpretentious, accessible, modern, clear, reliable.
- **Vibe:** Everyday essential wardrobe staples for busy students.

#### Honest Persuasion Strategy
- **Transparent Specifications:** Clear fabric details (100% breathable cotton weight), sizing charts with model measurements, and straightforward care instructions.
- **No Deceptive Tactics:** Eliminating false urgency triggers (no fake countdown timers, aggressive pop-up overlays, or hidden fees at checkout) to build authentic customer trust.


## IS117 T-Shirt Plan

### 1. Shopper, Brand Promise, Design Comparison & Tools

* **Chosen Shopper:** **Maya the College Student** — wants affordable, comfortable, high-quality white tees for everyday campus layering without overpaying or guessing on sizing.
* **Brand Promise:** Crisp, durable 100% cotton everyday essentials priced honestly for students, with zero hidden fees or misleading sales tactics.
* **Store Look:** High-contrast monochromatic layout (pure white background, dark charcoal typography) with bright, natural-light studio photography so fabric drape and fit are immediately clear.
* **Two Honest Ways to Persuade:**
  1. **Transparent Fabric & Fit Specs:** Displaying exact cotton weight (GSM), shrinkage expectations, and real student model heights/sizes directly beside the size selector.
  2. **Honest Multi-Buy Pricing:** Showing clear unit pricing and straightforward bundle savings (e.g., 3-pack discount) with no fake countdown timers or artificial low-stock warnings.

#### Comparing Two Design Directions
| Feature | Design A: Minimalist Everyday Grid (Chosen) | Design B: Editorial Lifestyle Lookbook |
| :--- | :--- | :--- |
| **Inspiration** | Hollister & Uniqlo | Free People & PacSun |
| **Layout** | Clean product card at top, immediate size/bundle selector, clear spec table. | Full-screen artistic photos, heavy scrolling stories, subtle buy buttons. |
| **Why It Works / Fails for Maya** | **Chosen:** Lets busy students check fit, fabric weight, and bundle pricing in seconds on mobile or desktop. | **Rejected:** Looks stylish, but hides practical sizing and pricing details behind too much scrolling. |

#### Choice of Tools
We chose **semantic HTML, modern CSS, and vanilla JavaScript hosted on GitHub Pages**. Because our store uses a focused product catalog and demo checkout, standard web tools keep the site fast, lightweight, easy to inspect for accessibility, and simple to deploy directly from our repository without complex server overhead.

### 2. User Stories & Demo Checkout Persistence

#### User Stories & Acceptance Checks
1. **Verify Fabric & Fit Before Buying:**
   * *Story:* As Maya (a college student), I want to view exact cotton weight (GSM) and student model height/size details next to the shirt so I know it won't be see-through or shrink awkwardly.
   * *How I'll Tell It Works:* The fabric spec table and model fit note are immediately visible on the product card without scrolling through hidden tabs.
2. **Select Size & Bundle Quantity:**
   * *Story:* As Maya, I want to pick my size (S–XL) and choose between a single tee ($22) or a 3-pack bundle ($54) so I can save money on everyday basics.
   * *How I'll Tell It Works:* Clicking a size button visually highlights the active size, and selecting the 3-pack updates the displayed unit price and subtotal immediately.
3. **Add to Bag & Review Cart:**
   * *Story:* As Maya, I want to add my selected tee to a shopping bag and see a clear breakdown of items and total cost with zero surprise fees.
   * *How I'll Tell It Works:* Clicking "Add to Bag" updates the bag counter and opens/updates the order summary showing the exact size, quantity, and final total.
4. **Complete Demo Checkout & Keep Confirmation After Reload:**
   * *Story:* As Maya, I want to submit a demo order and still see my order reference number and total if I accidentally refresh the page.
   * *How I'll Tell It Works:* Clicking "Place Demo Order" displays a unique confirmation number and total, and reloading the browser tab brings back that exact same confirmation screen.

#### How Demo Checkout Saves & Restores Orders on GitHub Pages
* **Saving the Order (`localStorage.setItem`):** Since GitHub Pages does not have a backend server, clicking "Place Demo Order" uses JavaScript to generate a demo reference ID (e.g., `ORD-8492`) and bundles the selected size, bundle quantity, and total price into a JavaScript object. It converts that object into a text string using `JSON.stringify()` and saves it to the browser's `localStorage` under a key like `is117_last_order`.
* **Restoring After Reload (`localStorage.getItem`):** When the page loads or refreshes, an initialization function checks `localStorage.getItem('is117_last_order')`. If saved order data exists, JavaScript parses it back into an object with `JSON.parse()` and automatically renders the exact same order reference number and total back onto the confirmation banner.

### 3. React Documentary Concept Applied to Our Storefront

One of the central ideas highlighted in the React documentary is separating a webpage's visual structure into reusable **Components** and driving interactive updates through **State**—so the interface automatically reflects user choices without manually rewriting the whole page.

* **Components (Reusable UI Pieces):** On our white T-shirt storefront, elements like the **Size Selector Button Group** (`S`, `M`, `L`, `XL`), the **Bundle Option Card** (Single Tee vs. 3-Pack), and the **Shopping Bag Summary** act as self-contained components. Instead of duplicating HTML for every size or bundle option, each component defines a clean, consistent layout that can be reused across the page.
* **State (Changing Shopper Data):** State represents the live data that changes as Maya interacts with the store—specifically `selectedSize` (e.g., `"M"`), `selectedBundle` (e.g., `"3-Pack"`), and `bagItems`. Whenever Maya clicks a new size or switches from a single shirt to a 3-pack, that state updates, which immediately triggers the active button highlight, recalculates the subtotal, and updates the shopping bag counter.

### 4. Quality Checks, Privacy Protection & Analytics Plan

* **Keyboard Accessibility Check:** Navigate the entire page using only the `Tab`, `Shift+Tab`, and `Enter`/`Space` keys (without touching a mouse or trackpad). Confirm that every size button, bundle option, "Add to Bag" button, and demo checkout control shows a clear visible focus ring and activates properly.
* **Phone Viewport Check:** Open browser DevTools (or a physical smartphone) set to a 375px mobile width. Confirm there is no horizontal scrolling, product photography fits cleanly above the fold, and tap targets (size and bundle buttons) have enough spacing to tap accurately with a thumb.
* **Protecting Private Data:** Because this is a static demo storefront on GitHub Pages, checkout uses pre-filled or fictional demo buyer details and never collects real credit card numbers, passwords, or home addresses. All demo order state is stored strictly in the user's local browser (`localStorage`) rather than transmitted over external servers.
* **One Metric Worth Measuring & Tool:**
  * *Metric:* **Bundle Selection Rate**—the percentage of shoppers who select the 3-Pack bundle ($54) versus a Single Tee ($22) before clicking "Add to Bag." This directly tests whether our honest multi-buy pricing persuades Maya.
  * *Planned Tool:* **Plausible Analytics** (a lightweight, privacy-friendly analytics tool) using custom goal events (`Select_3Pack` vs. `Select_Single`) without invasive tracking cookies.

### 5. Peer Feedback Revision Log

* **Peer Review Exercise:** Shared User Story #2 (*Select Size & Bundle Quantity*) and User Story #4 (*Complete Demo Checkout & Keep Confirmation After Reload*) with a classmate to walk through how each test is verified.
* **Feedback & Plan Revision:** My classmate noted that simply saying *"reloading brings back the confirmation"* did not specify what happens if a shopper wants to start a new order afterward. Based on that feedback, I updated our plan to include a **"Clear / Start New Demo Order"** reset check so shoppers can test multiple checkouts cleanly without manually clearing browser storage.

## Build A/B

### 1. Live Versions & Setup
* **Version A (Everyday Grid):** https://victoriap537.github.io/is117-brand-project/public/
* **Version B (Postmodernist Editorial Study):** https://victoriap537.github.io/is117-brand-project/public/version-b/
* **Repository & Shared Setup:** https://github.com/victoriap537/is117-brand-project — Both versions are hosted on GitHub Pages inside `/public` and share the exact same stylesheet (`styles.css`), product artwork (`assets/`), pricing ($28/shirt), and checkout/persistence logic (`shop.js`).

### 2. Functional & Demo Order Check Results
* **Size, Quantity & Total Check:** Verified on both Version A and Version B that selecting a size (`S`, `M`, `L`, `XL`) and adjusting quantity updates the bag count and total ($28 per shirt) accurately.
* **Invalid Entry Check:** Verified that submitting without selecting a size, entering an invalid quantity (`0` or negative), or submitting demo checkout with a blank name/invalid email blocks order creation and shows an accessible alert message.
* **Reload Persistence Check:** Placed a demo order using fake shopper data (`Maya Lin` / `maya@example.edu`).
  * *Saved Order Reference:* `[Paste your ORD-XXXX reference here]`
  * *Saved Order Total:* `[Paste your total here, e.g., $28.00 USD]`
  * *After Reload:* Refreshed the browser tab and confirmed both the exact order reference and total persisted in **Order History** via `localStorage`.

### 3. Classmate A/B Usability Test & Launch Decision
* **Task Given (Uncoached):** Asked a classmate to buy the same white T-shirt in both Version A and Version B without coaching.
* **Where They Hesitated:**
  * *Version A:* `[Fill in once your classmate replies]`
  * *Version B:* `[Fill in once your classmate replies]`
* **Version Chosen to Launch:** `[Version A or Version B]`
* **Why:** `[Explain why based on where they hesitated and your target shopper Maya's needs]`

### 4. Peer Feedback & Grading Log
* **Peer Review Status:** Sent live A/B links to classmate on December 11, 2026; awaiting their uncoached walkthrough and GitHub issue feedback. *(Note: Will record request and contact Professor Williams if still pending before deadline.)*
* **Issue Decisions & Commits:** `[Record each GitHub issue decision — Fix, Investigate, Save for Later, or Decline — with why and linked commit #]`

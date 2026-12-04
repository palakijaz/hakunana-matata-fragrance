## Links
- **Repository:** https://github.com/palakijaz/hakunana-matata-fragrance
- **Live Demo (GitHub Pages):** https://palakijaz.github.io/hakunana-matata-fragrance/
```[cite: 4]

### 2. Adding a License
For a standard open-source or portfolio project, the **MIT License** is the simplest choice because it lets others view or reuse the code with attribution. If this is a strict university submission, check your course guidelines first—some instructors prefer no open license or a course-specific policy.

<Steps>
  <Step subtitle="GitHub repository" title="Create a LICENSE File">
    On `[https://github.com/palakijaz/hakunana-matata-fragrance](https://github.com/palakijaz/hakunana-matata-fragrance)`, click **`+` > Create new file** in the root folder[cite: 4, 13].
    *Verification:* The file editor opens on the `main` branch[cite: 13].
  </Step>
  <Step subtitle="GitHub editor" title="Name It LICENSE and Choose a Template">
    Type `LICENSE` as the file name, then click the **Choose a license template** button that appears on the right side of the editor bar and select **MIT License**.
    *Verification:* The MIT License text fills the editor with your name and the current year.
  </Step>
  <Step subtitle="GitHub & VS Code" title="Commit and Sync Locally">
    Click **Commit changes... > Commit changes**, then run `git pull origin main` in your VS Code PowerShell terminal so your local folder gets `LICENSE`[cite: 10, 13].
    *Verification:* `LICENSE` appears in both your GitHub repository file list and your VS Code Explorer sidebar[cite: 2, 13].
  </Step>
</Steps>

### Updated `README.md` With Links and License
```markdown
# Hakunana Matata Fragrance

Multi-page HTML and CSS fragrance storefront website built for a university project.

## Links
- **Repository:** https://github.com/palakijaz/hakunana-matata-fragrance
- **Live Preview:** https://palakijaz.github.io/hakunana-matata-fragrance/

## Entry Flow
- `index.html` redirects visitors to `WebPages/login.html` (with a fallback link if automatic redirection is blocked)[cite: 14].

## Folder & File Structure
- `index.html` — Root entry page that redirects to `WebPages/login.html`[cite: 14]
- `WebPages/` — Storefront pages (`home.html`, `productinfo.html`, `productsection.html`, `wishlist.html`, `cart.html`, `checkout.html`, `receipt.html`, `quiz.html`, `login.html`), stylesheets (`css/`), `images/`, and `theme.js`[cite: 2, 13]
- `Design/` — UI design mockups and reference screenshots (`cart.jpg`, `Home.jpg`, `Login.jpg`, `Product info.jpg`, `wishlist.jpg`, and related screens)[cite: 7]

## Running Locally
1. Open the `Hakunana Matata Fragrance` folder in **VS Code**[cite: 2, 10].
2. Open `index.html` (or any page inside `WebPages/`) using **Live Server** or a web browser[cite: 2, 9].

## License
This project is licensed under the MIT License — see the `LICENSE` file for details.

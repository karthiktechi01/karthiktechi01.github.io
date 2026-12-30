# Koppolu Karthik | HR Portfolio

A lightweight static portfolio for free GitHub Pages hosting. No framework, paid server, database, dependency installation, or build command is required.

## Publish to GitHub Pages

1. Extract the ZIP file, then open the included folder.
2. Open https://github.com/karthiktechi01/karthiktechi01.github.io
3. Click **Add file → Upload files**.
4. Upload all eight files inside the extracted folder (not the ZIP and not the outer folder).
5. Select **Commit directly to the main branch** and click **Commit changes**.
6. Wait a few minutes and visit https://karthiktechi01.github.io. If your old page is cached, press Ctrl+F5.

The Pages publishing source should be main / (root). The index.html file needs to be at the top level of the repository.

## Edit your portfolio later

Open profile.js in the GitHub repository, click the pencil icon, update the relevant text inside quotation marks, and click Commit changes. Keep the quotation marks, brackets and commas. The site will update after GitHub Pages republishes. Do not include employee personal records, IDs or private company information. Update the downloadable resume separately if your profile changes.

- profile.js: career information, certifications, contact details.
- style.css: visual layout, colors and typography.
- index.html: website structure and section headings.
- script.js: displays your profile data and controls the mobile menu.
- Koppolu_Karthik_Public_Resume.pdf: public-facing resume.

To preview offline, double-click index.html in the extracted folder. All files are self-contained. The website intentionally uses initials rather than a stock portrait, and your LinkedIn profile is linked from the home and contact sections.

Your personal email is included as the public contact address; your home address and mobile number from the original resume are excluded. Review all content before uploading.

- Keka_POSH_Certificate.pdf: the original supplied Keka Academy POSH certification dated 18 August 2026, linked from the certifications section. Review before public upload; if you prefer to keep the original certificate private, remove the file and certificate field in profile.js and remove the static certificate link from index.html.

The animated HR graphic and icons are self-contained. The Keka logo is cropped from your supplied certificate; clicking it opens a certificate collection. Add later Keka credentials in profile.js with provider: "keka", a name, issuer, detail, and certificate PDF filename (upload each PDF too). The original certificate link and LinkedIn profile are public once published.

Career calculator: each job in profile.js has start and end in YYYY-MM format. Use end: null for a current job. The site counts both joining and ending/current months (inclusive), merging overlapping or adjacent employment ranges and counting each calendar month only once in the total. This matches the month-counting convention shown in LinkedIn. It updates automatically; since day-level dates are not supplied, these are month-based estimates. The footer uses the earliest listed career year. The company url field sets its employer website link.

The HR solar-system background and orbiting icons run automatically, automatically on page load, without any visible motion control. The orbit itself stays running; other page transitions respect reduced-motion settings. AI-assisted workflow improvement is described as practical tool usage, not a formal qualification.

Fix for mismatched assets: index.html now embeds the matching CSS and interface script; profile.js stays separately editable, and loads with a versioned URL. Keep style.css and script.js as reference sources: for design or interface-code edits, update the embedded copies in index.html too. Upload the new index.html and all other files together. Press Ctrl+F5 after GitHub deployment.

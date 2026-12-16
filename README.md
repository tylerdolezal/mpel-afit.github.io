# MPEL website v0.1

Materials Physics and Engineering Laboratory | Static website draft

## Preview locally

Unzip the package, open a terminal in the extracted `mpel_v01` directory,
and run:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000/ in your browser. Use HTTP rather than double-clicking
HTML files because careers loads a JSON file and SimsForge fetches input templates.

## Deploy to a static web host

Copy the contents of `mpel_v01/` into the publishing directory of your static
website (for example, the root of a dedicated GitHub Pages repository or a
subdirectory of an existing website). All internal page and asset links are
relative. No server-side Python, databases, dependencies, or build step are
required; Python is only an optional local preview server. A `.nojekyll` file
is included for GitHub Pages. Use HTTPS on the public site.

This is a proposed group website for review, not an official AFIT website.
Confirm branding/affiliation, official contact information, recruitment
processes and page content before making it public.

## Structure

- `index.html`: MPEL landing page.
- `research/index.html`: proposed research directions.
- `people/index.html`: founding researcher and future team directory.
- `publications/index.html`: publication directory starter.
- `software/index.html`: MPEL software landing page.
- `software/simsforge/`: integrated SimsForge platform v0.10.1; the platform
  was copied from the supplied release, with only its homepage back-link label
  and footer attribution changed. The simulation generation logic is unchanged.
- `education/index.html`: teaching/resource starter.
- `careers/index.html`: opportunities and applicant draft workflow.
- `careers/positions.json`: editable postings.
- `contact/index.html`: contact page.
- `src/styles.css`: site-wide color palette, typography and responsive layout.
- `src/navigation.js`: responsive navigation.
- `src/config.js`: recruitment and contact mailbox settings.
- `src/careers.js`: filtering, role details and browser-side application drafts.
- `src/contact.js`: display approved public mailbox.
- `assets/`: supplied MPEL logo/emblem derived images and original illustrative
  crystal rendering (not calculated simulation data).

## Recruitments

By default both sample listings are explicitly marked `example`. They are not
real openings. The applicationEmail value is a placeholder and
applicationsEnabled is false. No email is sent, and no applicant data is posted
to a web server or saved in browser storage. Leave these settings in draft mode
until authorized to recruit.

1. Edit `src/config.js` and replace `placeholder@us.af.mil` with the approved
   recruitment mailbox. Set `applicationsEnabled: true` only after approval.
   Optionally set `contactEmail` to the approved public contact.
2. Edit `careers/positions.json`. Replace example entries with authorized
   listings. Include a unique ID, title, category, summary, description, focus,
   qualifications, funding, deadline, and official application URL where relevant.
   Valid statuses are `example`, `planned`, `open`, and `closed`. Only
   `open` entries can prepare a sendable email; only when the mailbox is enabled.
   The category filters are Graduate students and Postdoctoral researchers;
   change their labels in careers/index.html if you add other categories.
3. Review the site's draft status and AFIT affiliation text in each HTML file;
   confirm that public branding and the underlying recruiting workflow are
   approved. The footer deliberately marks all pages as draft in this version.
4. Applicants enter name, email and a mission statement, limited to 500
   whitespace-delimited words. The site prepares a preview and offers copy and
   download. For authorized postings with an enabled mailbox, it also offers
   an email-app link for sufficiently short drafts. Longer drafts must be copied
   into an email manually; the preview identifies the approved mailbox.
   Applicants must attach their own PDF/DOC/DOCX in their email client. No
   website file uploads, automated submission or tracking are implemented.

Add only verified information to the publication and team directories.
Do not include personal, sensitive or controlled content in a public repository.

## SimsForge

See software/simsforge/README.txt for the simulation platform notes.
The integrated copy retains the same relative paths and existing browser storage
keys. Data stored under another web origin is not automatically transferred.
The mechanical loading capabilities remain provisional and require live
LAMMPS validation; this website release does not modify or validate the physics.

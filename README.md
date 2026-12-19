# My-protfolio

Personal portfolio: plain HTML, CSS and JavaScript, in English and French.

## Editing content without touching code

Everything that changes often lives in `content/*.json`:

| File | What it holds |
|---|---|
| `content/settings.json` | Email, LinkedIn, GitHub, CV file, Web3Forms key, About numbers, availability |
| `content/experience.json` | Jobs and education |
| `content/courses.json` | Training courses |
| `content/projects.json` | Portfolio projects |
| `content/testimonials.json` | Testimonials |
| `content/blog.json` | Blog posts |

### Admin page

Open `/admin/` on the live site. It runs [Sveltia CMS](https://sveltiacms.app/) and saves each change as a commit on `main`.

To sign in, create a GitHub fine-grained personal access token:

1. GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token.
2. Repository access: only `jeremie00/My-protfolio`.
3. Permissions: Contents → Read and write.
4. Paste the token on the admin sign-in screen. It stays in your browser.

Uploaded files (CV, images) go to `assets/uploads/`.

### Running locally

The pages load `content/*.json` with `fetch`, so open them through a web server, not as files:

```bash
python3 -m http.server 8000
```

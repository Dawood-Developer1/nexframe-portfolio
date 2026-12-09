# Nexframe on GitHub Pages

This copy is prepared for GitHub Pages. The included workflow at `.github/workflows/deploy-pages.yml` installs dependencies, runs the TypeScript check, builds the static React site, and deploys `dist/public` whenever `main` changes.

## Upload steps

1. Create a new GitHub repository.
2. Upload all files from this ZIP to the repository root, or extract the ZIP locally and run `git init`, `git add .`, `git commit`, and `git push`.
3. Open **Settings → Pages** in GitHub.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. Push to `main` or run the **Deploy Nexframe to GitHub Pages** workflow manually.

This page is a static React experience. The current Nexframe implementation does not require an Express server, tRPC API, Drizzle database, authentication, payments, or other backend runtime. The unused backend starter files are retained in the source tree for reference, but the Pages workflow never starts them.

## Image assets

The original template stores its eight camera images in Manus managed storage and the source currently references those public storage paths in `client/src/lib/assets.ts`. GitHub Pages cannot host Manus managed-storage objects inside the repository. Before publishing the final portfolio, replace those paths with your own public image URLs or repository-local files under `client/public/assets/`, then update `client/src/lib/assets.ts`.

The live Manus preview remains unchanged by this GitHub Pages copy.

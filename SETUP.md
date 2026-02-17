# GitHub Pages Setup Instructions

## Enabling GitHub Pages for Your Repository

To make your yoga centers map accessible via a public URL, you need to enable GitHub Pages in your repository settings. Follow these steps:

### Step 1: Go to Repository Settings
1. Navigate to your repository: https://github.com/ananthulasrikar/yoga-centers-india
2. Click on **Settings** (the gear icon in the top menu)

### Step 2: Enable GitHub Pages
1. In the left sidebar, scroll down and click on **Pages** (under "Code and automation")
2. Under **Source**, select **GitHub Actions** from the dropdown menu
3. Click **Save**

### Step 3: Trigger Deployment
After enabling GitHub Pages with GitHub Actions as the source:
1. Go to the **Actions** tab in your repository
2. Find the "Deploy to GitHub Pages" workflow
3. Click on it, then click **Run workflow** > **Run workflow** button
   - Or simply merge your pull request to the main branch, which will automatically trigger the deployment

### Step 4: Access Your Website
Once the workflow completes successfully (you'll see a green checkmark):
1. Go back to **Settings** > **Pages**
2. You'll see a message: "Your site is live at https://ananthulasrikar.github.io/yoga-centers-india/"
3. Click on the URL or visit it directly in your browser

### Expected URL
Your yoga centers map will be available at:
**https://ananthulasrikar.github.io/yoga-centers-india/**

## Troubleshooting

### If the workflow fails with "action_required"
This means GitHub Pages hasn't been enabled yet. Follow Step 2 above to enable it.

### If you see a 404 error
- Wait a few minutes for the deployment to complete
- Check the Actions tab to ensure the deployment workflow succeeded
- Verify that GitHub Pages is enabled in Settings > Pages

### Updating the Map
Whenever you:
- Add new yoga centers to `data.js`
- Update the styling in `styles.css`
- Modify the functionality in `app.js`
- Change the HTML in `index.html`

Simply commit and push your changes to the main branch (or merge a pull request), and GitHub Actions will automatically redeploy your site within a few minutes.

## Next Steps
Once your site is live, you can:
- Share the URL with anyone
- Add more yoga centers to the map
- Customize the design and features
- Add the URL to your README for easy access

Happy sharing! 🧘

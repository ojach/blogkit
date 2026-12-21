<div class="bkguide">
  <section class="bkguide-hero"><div class="bkguide-wrap">
    <p class="bkguide-eyebrow">OJAPP BLOG KIT · GETTING STARTED</p>
    <h1>Launch your own blog.<br><em>Start writing.</em></h1>
    <p class="bkguide-lead">Deploy Blog Kit with Cloudflare Workers and GitHub. No local Node.js or npm installation is required for this workflow. You can update your blog from a phone or PC.</p>
    <div class="bkguide-actions"><a class="bkguide-btn bkguide-primary" href="https://deploy.workers.cloudflare.com/?url=https://github.com/ojach/blogkit-template">Deploy to Cloudflare</a><a class="bkguide-btn bkguide-outline" href="#choose">Choose your workflow ↓</a></div>
  </div></section>

  <section class="bkguide-section bkguide-soft" id="setup"><div class="bkguide-wrap">
    <p class="bkguide-kicker">FIRST SETUP · RECOMMENDED</p><h2>Launch with Cloudflare Workers</h2>
    <p class="bkguide-intro">Recommended setup. You need a GitHub account and a Cloudflare account. Builds run on Cloudflare, not on your device.</p>
    <div class="bkguide-steps">
      <div class="bkguide-step"><span>01</span><div><h3>Open Deploy to Cloudflare</h3><p>Sign in to Cloudflare and connect your GitHub account. Authorize access when prompted.</p><div class="bkguide-actions"><a class="bkguide-btn bkguide-primary" href="https://deploy.workers.cloudflare.com/?url=https://github.com/ojach/blogkit-template">Deploy to Cloudflare</a></div></div></div>
      <div class="bkguide-step"><span>02</span><div><h3>Create your blog project</h3><p>Select your GitHub account and choose a project name. Cloudflare creates your repository and configures the build and deployment. Keep the detected build command <code>npm run build</code> and deploy command <code>npm run deploy</code>, then start deployment.</p></div></div>
      <div class="bkguide-step"><span>03</span><div><h3>Check your public URL</h3><p>Once deployment succeeds, open the assigned <code>workers.dev</code> URL. You can also connect a custom domain in the Worker settings.</p></div></div>
      <div class="bkguide-step"><span>04</span><div><h3>Configure <code>site.json</code></h3><p>Open <code>site.json</code> in your newly created GitHub repository. Set your blog name, actual public URL and language. Replace the example URL before sharing your blog; it is used for canonical URLs, sitemap and Open Graph metadata.</p><div class="bkguide-code"><div class="bkguide-code-label">site.json (example)</div><pre><code>{
  "title": "My Blog",
  "url": "https://my-blog.example.com/",
  "language": "en"
}</code></pre></div><p class="bkguide-fine">Edit these fields in the existing file rather than replacing the entire file. Commit your changes to trigger another deployment.</p></div></div>
      <div class="bkguide-step"><span>05</span><div><h3>Write and publish your first article</h3><p>Add a Markdown file under <code>content/</code> and register its metadata in <code>articles.json</code> using the same article key. Commit both changes. Cloudflare builds and deploys automatically; check the published page when deployment completes.</p></div></div>
    </div>
  </div></section>

  <section class="bkguide-section" id="choose"><div class="bkguide-wrap">
    <p class="bkguide-kicker">CHOOSE YOUR STYLE</p><h2>How would you like to write?</h2>
    <p class="bkguide-intro">There is no single right answer. Choose the workflow you can keep using.</p>
    <div class="bkguide-cards">
      <article class="bkguide-card"><div class="bkguide-emoji">📱</div><span class="bkguide-tag">SMARTPHONE</span><h3>Update easily from your phone</h3><p>Edit article files in GitHub’s web interface. Saving changes triggers publishing if automation is already configured.</p><a href="#phone">How to update from your phone →</a></article>
      <article class="bkguide-card"><div class="bkguide-emoji">💻</div><span class="bkguide-tag">PC / VS CODE</span><h3>Edit comfortably on a PC</h3><p>With VS Code, edit articles and CSS together. Search and replace across files, and preview builds locally.</p><a href="#pc">How to update from a PC →</a></article>
      <article class="bkguide-card"><div class="bkguide-emoji">📁</div><span class="bkguide-tag">NO GIT REQUIRED</span><h3>Publish without GitHub</h3><p>Write articles on your PC, build them, and upload the resulting <code>dist/</code> folder to Cloudflare Pages.</p><a href="#local">How to publish locally →</a></article>
    </div>
    <div class="bkguide-note"><strong>You can choose your editor and hosting separately.</strong> For example: write in VS Code → push to GitHub → automatically publish on Cloudflare Workers. Or edit on GitHub from your phone → publish on GitHub Pages. The latter requires GitHub Actions or equivalent deployment configuration.</div>
  </div></section>

<section class="bkguide-section" id="phone"><div class="bkguide-wrap bkguide-narrow">
    <p class="bkguide-kicker">WORKFLOW 01 · SMARTPHONE</p><h2>On mobile, edit with GitHub.</h2>
    <p class="bkguide-intro">If your GitHub repository and automatic deployment are already configured, you can update articles using only your phone.</p>
    <ol class="bkguide-list"><li>Open your Blog Kit repository on GitHub.</li><li><code>content/</code> Open an article and edit its Markdown, or add a new file for a new article.</li><li>Update the metadata in <code>articles.json</code> if needed.</li><li>Commit your changes. Cloudflare Workers automatically builds and deploys changes when Git integration is configured.</li><li>Check the published site.</li></ol>
    <div class="bkguide-note"><strong>Important:</strong> Editing files on GitHub alone does not enable automatic publishing. Deploy to Cloudflare configures this integration during setup. For other hosting methods, configure automatic publishing separately. GitHub also keeps a change history, making it easy to review earlier versions.</div>
  </div></section>

  <section class="bkguide-section bkguide-soft" id="pc"><div class="bkguide-wrap bkguide-narrow">
    <p class="bkguide-kicker">WORKFLOW 02 · PC / VS CODE</p><h2>On PC, edit everything in VS Code.</h2>
    <p class="bkguide-intro">Recommended if you want to edit CSS and static pages as well as articles. File search and bulk replacement are handy.</p>
    <ol class="bkguide-list"><li>Open the Blog Kit folder in VS Code. If using GitHub, clone your repository first.</li><li><code>content/</code> and <code>pages/</code> files, then update the relevant JSON settings.</li><li><code>npm run build</code> Check the generated output with a local build.</li><li>If using GitHub integration, commit and push your changes using VS Code Source Control or the terminal.</li><li>Check the published site.</li></ol>
    <div class="bkguide-code"><div class="bkguide-code-label">Terminal (Git example)</div><pre><code>git add .
git commit -m "Update articles"
git push</code></pre></div>
    <p class="bkguide-fine">Note: These Git commands are unnecessary if you are not using a repository. You can also build and upload manually.</p>
  </div></section>

  <section class="bkguide-section" id="local"><div class="bkguide-wrap bkguide-narrow">
    <p class="bkguide-kicker">WORKFLOW 03 · LOCAL UPLOAD</p><h2>Publish files without GitHub.</h2>
    <p class="bkguide-intro">For anyone trying Blog Kit for the first time or preferring to manage local files only.</p>
    <ol class="bkguide-list"><li>Download the source ZIP from <a href="https://github.com/ojach/blogkit-template">GitHub</a> using Code → Download ZIP, extract it, and install Node.js 20 or later on your PC.</li><li><code>site.json</code> and the article files.</li><li><code>npm install</code>(first time), then <code>npm run build</code> .</li><li>Create a Cloudflare Pages project using Direct Upload and upload the generated <code>dist/</code> folder.</li><li>After editing articles, rebuild and upload the new <code>dist/</code> folder again.</li></ol>
    <div class="bkguide-note"><strong>Note:</strong> Cloudflare Pages may not let you convert a Direct Upload project to Git integration in place. If you plan to automate publishing long-term, consider choosing Git integration from the start.</div>
  </div></section>

  <section class="bkguide-section bkguide-soft" id="publish"><div class="bkguide-wrap">
    <p class="bkguide-kicker">PUBLISHING</p><h2>Choose hosting to suit your goals.</h2>
    <div class="bkguide-compare">
      <article><h3>Cloudflare Workers · Recommended</h3><p>Deploy to Cloudflare creates the GitHub repository and configures automatic builds and deployment. No local Node.js installation is needed.</p><span>Recommended for new blogs</span></article>
      <article><h3>Cloudflare Pages · Direct Upload</h3><p>Upload the built <code>npm run build</code> → <code>dist/</code> folder from your PC. No GitHub required.</p><span>For manual publishing</span></article>
      <article><h3>Cloudflare Pages · Git integration</h3><p>Connect a GitHub repository, set the build command to <code>npm run build</code>and the output directory to <code>dist</code> . Each push automatically builds and publishes.</p><span>For updating from both PC and phone</span></article>
      <article><h3>GitHub Pages · Actions</h3><p>Use GitHub Actions to build Blog Kit and deploy to Pages. If the template includes a workflow, check its configuration.</p><span>For an entirely GitHub-based workflow</span></article>
    </div>
    <p class="bkguide-fine">Note: Cloudflare and GitHub dashboards and menu names can change. If you change your public URL, review the <code>site.json</code> value in <code>url</code> too.</p>
  </div></section>

  <section class="bkguide-section" id="tips"><div class="bkguide-wrap">
    <p class="bkguide-kicker">GOOD TO KNOW</p><h2>What Blog Kit manages.</h2>
    <div class="bkguide-mini-grid"><div><code>content/*.md</code><p>Article bodies. HTML can also be used alongside Markdown.</p></div><div><code>articles.json</code><p>Article titles, publication dates, URLs, languages, and more.</p></div><div><code>pages/*.md</code><p>Static pages such as About and landing pages.</p></div><div><code>pages.json</code><p>Static page titles, public URLs, and more.</p></div><div><code>site.json</code><p>Site-wide blog settings.</p></div><div><code>dist/</code><p>Generated files ready to publish.</p></div></div>
  </div></section>

  <section class="bkguide-bottom"><div class="bkguide-wrap"><p class="bkguide-kicker">YOUR BLOG, YOUR WAY</p><h2>Write in the way that suits you,<br>and keep going.</h2><p>Choose the device, editor, and hosting that work for you.</p><div class="bkguide-actions"><a class="bkguide-btn bkguide-primary" href="https://deploy.workers.cloudflare.com/?url=https://github.com/ojach/blogkit-template">Deploy to Cloudflare</a><a class="bkguide-btn bkguide-outline" href="https://github.com/ojach/blogkit-template">View GitHub</a></div></div></section>
</div>

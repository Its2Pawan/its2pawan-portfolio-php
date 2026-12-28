# Its2Pawan Portfolio — PHP 8.3 + 3dnativWeb

Pawan Kumar (Its2Pawan) — Vibe Coder. Multi-file PHP 8.3 portfolio with cinematic
Three.js background with automatic scroll morph, scroll camera,
project cards from PHP data, health endpoint.

## Run
PHP 8.3: `php -S localhost:8080` then open http://localhost:8080
Health: `/api/health.php`

## Structure
- `index.php` page · `data/site.php` content · `includes/bootstrap.php`
- `assets/css/style.css` · `assets/js/scene.js` (Three.js + GLSL)
- `api/health.php` · `.htaccess` · `composer.json` (php ^8.3)

## Host (Agni)
Agni Hosting PHP website template, PHP 8.3 recommended. Deploy from GitHub repo,
document root = repo root. Verify live URL + /api/health.php after deploy.

## Texture assets
Realistic PBR textures from ambientCG (CC0 1.0, credit optional), downloaded 2026-12-28 as 1K JPG, resized/optimized and embedded base64 in `assets/js/textures.js` (no hotlink): Grass001, Rock030, Bark012, Foliage001 (color + NormalGL maps).

## Background world (3d-game-libraries skill)
Fixed full-page Three.js WebGL2 canvas behind Apple-style overlay sections.
Used: GLSL sky/water shaders, clean-room simplex FBM terrain, InstancedMesh
trees/rocks/grass, ambientCG CC0 PBR textures, PMREM procedural environment
(HDRI-look), ACES + sprite glow (bloom-look), VSM soft shadows, LOD detail
group, GSAP-look easing (own code), adaptive pixelRatio.
Not used: Babylon/PlayCanvas/Rapier/Blender/Mixamo/Substance/WebGPU/
postprocessing passes — one page par sab load karna performance trash hoga.
Skill reference: ~/workspace/custom-skills/3d-game-libraries/SKILL.md

## Audit fix 2026-12-28
Mobile menu toggle (aria-expanded/Escape/tap-outside, no hidden links), balanced
bento/work grids, destination link labels, GitHub SVG nav icon, dark-section
glass nav, WebGL fallback (CSS aurora + static-preview tag, context-lost
handling, deferred scene init), faster reveals, external links target/rel,
fonts split to assets/css/fonts.css, favicon/OG/Twitter/canonical, sitemap.xml,
robots.txt, custom 404.php, clean footer.

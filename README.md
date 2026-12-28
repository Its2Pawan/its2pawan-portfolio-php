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

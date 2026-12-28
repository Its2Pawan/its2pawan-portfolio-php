<?php declare(strict_types=1); $path=parse_url($_SERVER['REQUEST_URI']??'/',PHP_URL_PATH)?:'/'; if($path==='/agents.md'){header('Content-Type: text/markdown; charset=utf-8');readfile(__DIR__.'/agents.md');exit;} if(!in_array($path,['/','/index.php'],true)){http_response_code(404);require __DIR__.'/404.php';exit;} $s=require __DIR__.'/data/site.php'; $v='20261228-audit1'; ?>
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title><?=htmlspecialchars($s['title'])?></title><meta name="description" content="<?=htmlspecialchars($s['tagline'])?>">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="canonical" href="https://its2pawan.agnibot.in/">
<link rel="alternate" type="text/markdown" href="/agents.md" title="agents.md — guidance for AI agents">
<meta property="og:title" content="<?=htmlspecialchars($s['title'])?>">
<meta property="og:description" content="<?=htmlspecialchars($s['tagline'])?>">
<meta property="og:type" content="website">
<meta property="og:url" content="https://its2pawan.agnibot.in/">
<meta property="og:image" content="https://its2pawan.agnibot.in/assets/og.svg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="<?=htmlspecialchars($s['title'])?>">
<meta name="twitter:description" content="<?=htmlspecialchars($s['tagline'])?>">
<meta name="twitter:image" content="https://its2pawan.agnibot.in/assets/og.svg">
<link rel="stylesheet" href="assets/css/fonts.css?v=<?=$v?>">
<link rel="stylesheet" href="assets/css/style.css?v=<?=$v?>"></head><body>
<a class="skip" href="#work">Skip to work</a>
<canvas id="scene" aria-hidden="true"></canvas>
<div class="scroll-edge" aria-hidden="true"></div>
<header class="glass-nav"><a class="brand" href="#">Its2Pawan</a>
<nav aria-label="Primary"><a href="#work">Work</a><a href="#world">World</a><a href="#stack">Stack</a><a href="#contact">Contact</a></nav>
<a class="nav-cta" href="https://github.com/Its2Pawan" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>GitHub</a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Menu"><span aria-hidden="true"></span></button></header>
<div class="mobile-menu" id="mobile-menu" hidden>
<a href="#work">Work<span class="chev" aria-hidden="true"></span></a>
<a href="#world">World<span class="chev" aria-hidden="true"></span></a>
<a href="#stack">Stack<span class="chev" aria-hidden="true"></span></a>
<a href="#contact">Contact<span class="chev" aria-hidden="true"></span></a>
<a class="menu-cta" href="https://github.com/Its2Pawan" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>GitHub</a>
</div>
<main>
<section class="hero">
<p class="eyebrow hero-pill reveal"><span class="live-dot" aria-hidden="true"></span>Pawan Kumar, Delhi, India</p>
<h1 class="reveal">PAWAN KUMAR</h1>
<p class="tagline reveal">Vibe Coder. Bots, plugins, hosting<br>and cinematic 3D web.</p>
<p class="sub reveal"><?=htmlspecialchars($s['tagline'])?></p>
<div class="cta reveal"><a class="btn" href="#work">See the work<span class="chev chev-light" aria-hidden="true"></span></a><a class="learn" href="https://github.com/Its2Pawan" target="_blank" rel="noopener noreferrer">GitHub<span class="chev" aria-hidden="true"></span></a></div>
</section>
<section id="world" class="dark reveal-section">
<p class="eyebrow dark-eyebrow">The world</p>
<h2>Real light.<br><span class="grad">Real depth.</span></h2>
<p class="sub dark-sub">The world behind this whole page — GLSL aurora sky, simplex-noise terrain, real CC0 PBR textures, glass and cinematic light. Scroll, and the camera moves with you.</p>
<div class="stage" aria-hidden="true"><p class="stage-tag"><span class="live-dot" aria-hidden="true"></span>Live background world · Three.js WebGL2 · GLSL sky</p></div>
</section>
<section class="stats-sec" aria-label="Highlights">
<div class="bento">
<div class="tile wide reveal"><b>8</b><span>live projects, shipped and verified</span></div>
<div class="tile reveal"><b>25</b><span>Paper plugins</span></div>
<div class="tile reveal"><b>519</b><span>agent skills</span></div>
<div class="tile reveal"><b>2</b><span>GitHub accounts</span></div>
<div class="tile wide reveal"><b>PHP 8.3</b><span>this page, served live</span></div>
</div></section>
<section id="work" class="light">
<p class="eyebrow">Selected work</p>
<h2 class="dark-h">Things that<br>actually ship.</h2>
<div class="grid">
<?php foreach($s['projects'] as $i=>$p): $label=str_contains($p[3],'github.com')?'View on GitHub':(str_contains($p[3],'modrinth.com')?'View on Modrinth':'Visit live site'); ?><article class="card reveal"><p class="card-meta"><span><?=htmlspecialchars($p[1])?></span><em><?=htmlspecialchars($p[4])?></em></p><h3><?=htmlspecialchars($p[0])?></h3><p><?=htmlspecialchars($p[2])?></p><a href="<?=htmlspecialchars($p[3])?>" target="_blank" rel="noopener noreferrer"><?=$label?><span class="chev" aria-hidden="true"></span></a></article><?php endforeach; ?>
</div></section>
<section id="stack" class="dark">
<p class="eyebrow dark-eyebrow">Stack</p>
<h2>Tools I build with.</h2>
<p class="sub dark-sub">One stack. Every layer — from Discord bots to WebGL.</p>
<ul class="chips reveal"><?php foreach($s['skills'] as $k): ?><li><?=htmlspecialchars($k)?></li><?php endforeach; ?></ul>
</section>
<section id="contact" class="light center">
<p class="eyebrow">Contact</p>
<h2 class="dark-h">Find me online.</h2>
<ul class="links reveal"><?php foreach($s['links'] as $l): ?><li><a href="<?=htmlspecialchars($l[1])?>" target="_blank" rel="noopener noreferrer"><?=htmlspecialchars($l[0])?><span class="chev" aria-hidden="true"></span></a></li><?php endforeach; ?></ul>
</section>
</main>
<footer><p>© 2026 Pawan Kumar (Its2Pawan)</p><p>Pawan Kumar (Its2Pawan) — Vibe Coder</p></footer>
<script src="assets/js/reveal.js?v=<?=$v?>" defer></script>
<script type="module" src="assets/js/scene.js?v=<?=$v?>"></script></body></html>

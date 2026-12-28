<?php declare(strict_types=1); $s=require __DIR__.'/data/site.php'; $v='20261228-bgworld1'; ?>
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title><?=htmlspecialchars($s['title'])?></title><meta name="description" content="<?=htmlspecialchars($s['tagline'])?>">
<link rel="preload" href="assets/fonts/InstrumentSans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/style.css?v=<?=$v?>"></head><body>
<a class="skip" href="#work">Skip to work</a>
<canvas id="scene" aria-hidden="true"></canvas>
<div class="scroll-edge" aria-hidden="true"></div>
<header class="glass-nav"><a class="brand" href="#">Its2Pawan</a>
<nav aria-label="Primary"><a href="#work">Work</a><a href="#world">World</a><a href="#stack">Stack</a><a href="#contact">Contact</a></nav>
<a class="nav-cta" href="https://github.com/Its2Pawan">GitHub</a></header>
<main>
<section class="hero">
<p class="eyebrow hero-pill reveal"><span class="live-dot" aria-hidden="true"></span>Pawan Kumar, Delhi, India</p>
<h1 class="reveal">PAWAN KUMAR</h1>
<p class="tagline reveal">Vibe Coder. Bots, plugins, hosting<br>and cinematic 3D web.</p>
<p class="sub reveal"><?=htmlspecialchars($s['tagline'])?></p>
<div class="cta reveal"><a class="btn" href="#work">See the work<span class="chev chev-light" aria-hidden="true"></span></a><a class="learn" href="https://github.com/Its2Pawan">GitHub<span class="chev" aria-hidden="true"></span></a></div>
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
<?php foreach($s['projects'] as $i=>$p): ?><article class="card reveal"><p class="card-meta"><span><?=htmlspecialchars($p[1])?></span><em><?=htmlspecialchars($p[4])?></em></p><h3><?=htmlspecialchars($p[0])?></h3><p><?=htmlspecialchars($p[2])?></p><a href="<?=htmlspecialchars($p[3])?>">Open<span class="chev" aria-hidden="true"></span></a></article><?php endforeach; ?>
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
<ul class="links reveal"><?php foreach($s['links'] as $l): ?><li><a href="<?=htmlspecialchars($l[1])?>"><?=htmlspecialchars($l[0])?><span class="chev" aria-hidden="true"></span></a></li><?php endforeach; ?></ul>
</section>
</main>
<footer><p>Pawan Kumar (Its2Pawan) — Vibe Coder</p><p class="mono">PHP <?=PHP_VERSION?> · Apple-style design · local fonts · background world</p></footer>
<script src="assets/js/reveal.js?v=<?=$v?>" defer></script>
<script type="module" src="assets/js/scene.js?v=<?=$v?>"></script></body></html>

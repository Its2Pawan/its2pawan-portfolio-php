<?php require __DIR__ . '/includes/bootstrap.php'; ?>
<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title><?=e($site['title'])?></title>
<meta name="description" content="<?=e($site['tagline'])?>">
<meta property="og:title" content="<?=e($site['title'])?>">
<meta property="og:description" content="<?=e($site['tagline'])?>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
<script type="importmap">{"imports":{"three":"https://unpkg.com/three@0.160.0/build/three.module.js"}}</script>
</head><body>
<canvas id="gl" aria-hidden="true"></canvas><div class="vignette"></div>
<header class="nav">
 <a class="brand" href="#top">Its2Pawan<span>.</span></a>
 <nav><?php foreach(['Work'=>'#work','Skills'=>'#skills','About'=>'#about','Contact'=>'#contact'] as $l=>$h): ?><a href="<?=$h?>"><?=$l?></a><?php endforeach; ?></nav>
</header>
<div class="bg-picker" role="group" aria-label="Background">
 <span>BACKGROUND</span>
 <?php foreach($site['backgrounds'] as $b): ?><button data-bg="<?=$b?>" class="<?=$b==='aurora'?'active':''?>"><?=ucfirst($b)?></button><?php endforeach; ?>
</div>
<main id="top">
 <section class="hero act">
  <p class="mono"><?=e($site['location'])?> · PHP 8.3 · 3dnativWeb</p>
  <h1>PAWAN<br><span class="outline">KUMAR</span></h1>
  <p class="sub"><strong>Its2Pawan — Vibe Coder.</strong> <?=e($site['tagline'])?></p>
  <div class="cta"><a class="btn primary" href="#work">See work</a><a class="btn" href="https://github.com/Its2Pawan">GitHub</a></div>
  <p class="mono scroll-hint">Scroll — camera moves ↓</p>
 </section>
 <section id="work" class="act">
  <h2>Selected <span class="outline">Work</span></h2>
  <div class="grid">
  <?php foreach($site['projects'] as [$name,$cat,$desc,$url,$badge]): ?>
   <article class="card"><p class="mono"><?=e($cat)?> · <?=e($badge)?></p><h3><?=e($name)?></h3><p><?=e($desc)?></p><a href="<?=e($url)?>" target="_blank" rel="noopener">Open ↗</a></article>
  <?php endforeach; ?>
  </div>
 </section>
 <section id="skills" class="act"><h2>Stack</h2>
  <div class="chips"><?php foreach($site['skills'] as $s): ?><span><?=e($s)?></span><?php endforeach; ?></div>
  <p class="sub">Background choices upar right me hain — Aurora, Stars, Rain, Grid, Sunset, Void. Try karo, scene live badlega.</p>
 </section>
 <section id="about" class="act"><h2>About</h2>
  <p class="sub">Builder from Delhi. Discord bots, Minecraft plugins, hosting panels and 3D web experiences. Rule simple hai: build full, test real, host live, phir done bolo.</p>
 </section>
 <section id="contact" class="act"><h2>Contact</h2>
  <div class="links"><?php foreach($site['links'] as [$l,$u]): ?><a href="<?=e($u)?>" target="_blank" rel="noopener"><?=e($l)?> ↗</a><?php endforeach; ?></div>
  <footer class="mono">© <?=date('Y')?> Pawan Kumar (Its2Pawan) — Vibe Coder · PHP <?=PHP_VERSION?></footer>
 </section>
</main>
<script type="module" src="assets/js/scene.js"></script>
</body></html>

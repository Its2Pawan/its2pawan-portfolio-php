<?php require __DIR__ . '/includes/bootstrap.php'; ?>
<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title><?=e($site['title'])?></title>
<meta name="description" content="<?=e($site['tagline'])?>">
<meta property="og:title" content="<?=e($site['title'])?>">
<meta property="og:description" content="<?=e($site['tagline'])?>">
<meta name="theme-color" content="#0c0f0e">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%2305070c'/%3E%3Ccircle cx='32' cy='32' r='15' fill='none' stroke='%232dd4bf' stroke-width='6'/%3E%3Ccircle cx='32' cy='32' r='4' fill='%23fff'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css?v=20261228e">
<script type="importmap">{"imports":{"three":"https://unpkg.com/three@0.160.0/build/three.module.js"}}</script>
</head><body>
<a class="skip" href="#work">Skip to work</a>
<canvas id="gl" aria-hidden="true"></canvas><div class="vignette" aria-hidden="true"></div>
<div class="progress" aria-hidden="true"><span id="progressBar"></span></div>
<header class="nav" id="topNav">
 <a class="brand" href="#top" aria-label="Its2Pawan home"><i class="ic ic-logo" aria-hidden="true"></i>Its2Pawan<span>.</span></a>
 <nav aria-label="Sections"><?php foreach(['Work'=>'#work','Skills'=>'#skills','About'=>'#about','Contact'=>'#contact'] as $l=>$h): ?><a href="<?=$h?>" data-nav="<?=$h?>"><?=$l?></a><?php endforeach; ?></nav>
 <a class="gh-pill" href="https://github.com/Its2Pawan" target="_blank" rel="noopener"><i class="ic ic-code" aria-hidden="true"></i><span>GitHub</span></a>
</header>
<div class="bg-picker" role="group" aria-label="Background scene">
 <button data-bg="auto" class="active" aria-pressed="true"><i class="dot dot-auto"></i>Auto</button>
 <?php foreach($site['backgrounds'] as $b): ?><button data-bg="<?=$b?>" aria-pressed="false"><i class="dot dot-<?=$b?>"></i><?=ucfirst($b)?></button><?php endforeach; ?>
</div>
<main id="top">
 <section class="hero act" data-act="0">
  <p class="badge reveal"><i class="pulse" aria-hidden="true"></i><?=e($site['location'])?> · PHP 8.3 · 3dnativWeb</p>
  <h1 class="kinetic" data-kinetic>PAWAN<br><span class="outline">KUMAR</span></h1>
  <p class="sub reveal"><strong>Its2Pawan — Vibe Coder.</strong> <?=e($site['tagline'])?></p>
  <div class="cta reveal"><a class="btn primary" href="#work">See work<i class="ic ic-arrow" aria-hidden="true"></i></a><a class="btn" href="https://github.com/Its2Pawan" target="_blank" rel="noopener"><i class="ic ic-code" aria-hidden="true"></i>GitHub</a></div>
  <div class="stats reveal" aria-label="Highlights">
   <div><strong>8</strong><span>live projects</span></div>
   <div><strong>25</strong><span>Paper plugins</span></div>
   <div><strong>519</strong><span>agent skills</span></div>
   <div><strong>2</strong><span>GitHub accounts</span></div>
  </div>
  <p class="scroll-hint reveal" aria-hidden="true"><span class="mouse"><i></i></span>Scroll — scene morphs</p>
 </section>
 <div class="marquee" aria-hidden="true"><div class="marquee-track"><span>Discord Bots<b>✦</b>Minecraft Plugins<b>✦</b>Cinematic 3D Web<b>✦</b>Hosting<b>✦</b>PHP 8.3<b>✦</b>Three.js<b>✦</b></span><span>Discord Bots<b>✦</b>Minecraft Plugins<b>✦</b>Cinematic 3D Web<b>✦</b>Hosting<b>✦</b>PHP 8.3<b>✦</b>Three.js<b>✦</b></span></div></div>
 <section id="work" class="act" data-act="1">
  <p class="eyebrow reveal">01 · Selected work</p>
  <h2 class="kinetic" data-kinetic>Work that<br><span class="outline">ships live</span></h2>
  <div class="grid">
  <?php $icons=['Discord'=>'bot','3D Web'=>'cube','Python'=>'terminal','Web'=>'download','Hosting'=>'server','Java'=>'blocks','Auth'=>'key','AI'=>'notebook']; ?>
  <?php foreach($site['projects'] as [$name,$cat,$desc,$url,$badge]): ?>
   <article class="card reveal">
    <div class="card-top"><span class="icon-chip"><i class="ic ic-<?=$icons[$cat]??'cube'?>" aria-hidden="true"></i></span><span class="badge-pill"><?=e($badge)?></span></div>
    <p class="mono"><?=e($cat)?></p><h3><?=e($name)?></h3><p class="desc"><?=e($desc)?></p>
    <a class="card-link" href="<?=e($url)?>" target="_blank" rel="noopener">Open project<i class="ic ic-arrow" aria-hidden="true"></i></a>
   </article>
  <?php endforeach; ?>
  </div>
 </section>
 <section id="skills" class="act act-short" data-act="2">
  <p class="eyebrow reveal">02 · Stack</p>
  <h2 class="kinetic" data-kinetic>Tools of<br><span class="outline">the build</span></h2>
  <div class="chips reveal"><?php foreach($site['skills'] as $s): ?><span><i class="chip-dot" aria-hidden="true"></i><?=e($s)?></span><?php endforeach; ?></div>
  <p class="sub reveal">Scroll karte jao — background har section ke saath flavor ki tarah morph hota hai. Neeche picker se Aurora, Stars, Rain, Grid, Sunset ya Void khud bhi chun sakte ho.</p>
 </section>
 <section id="about" class="act act-short" data-act="3">
  <p class="eyebrow reveal">03 · About</p>
  <h2 class="kinetic" data-kinetic>Build full.<br><span class="outline">Verify live.</span></h2>
  <div class="about-grid">
   <p class="sub reveal">Builder from Delhi. Discord bots, Minecraft plugins, hosting panels and cinematic 3D web experiences. Rule simple hai: build full, test real, host live — phir hi done bolo.</p>
   <div class="terminal reveal" aria-label="Profile summary">
    <div class="term-head"><i></i><i></i><i></i><span>its2pawan — profile</span></div>
    <pre><code><span class="t-key">name</span>    Pawan Kumar (Its2Pawan)
<span class="t-key">role</span>    Vibe Coder
<span class="t-key">base</span>    Delhi, India
<span class="t-key">builds</span>  bots · plugins · 3D web
<span class="t-key">status</span>  <span class="t-ok">● shipping</span><span class="cursor" aria-hidden="true"></span></code></pre>
   </div>
  </div>
 </section>
 <section id="contact" class="act act-short" data-act="4">
  <p class="eyebrow reveal">04 · Contact</p>
  <h2 class="kinetic" data-kinetic>Find me<br><span class="outline">everywhere</span></h2>
  <div class="links reveal"><?php foreach($site['links'] as [$l,$u]): ?><a href="<?=e($u)?>" target="_blank" rel="noopener"><i class="ic ic-link" aria-hidden="true"></i><?=e($l)?><i class="ic ic-arrow" aria-hidden="true"></i></a><?php endforeach; ?></div>
  <footer class="mono">© <?=date('Y')?> Pawan Kumar (Its2Pawan) — Vibe Coder · PHP <?=PHP_VERSION?> · <a href="#top">Back to top ↑</a></footer>
 </section>
</main>
<script type="module" src="assets/js/scene.js?v=20261228e"></script>
</body></html>

<?php declare(strict_types=1); $s=require __DIR__.'/data/site.php'; $v='20261228-cyber-smooth'; ?>
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title><?=htmlspecialchars($s['title'])?></title><meta name="description" content="<?=htmlspecialchars($s['tagline'])?>">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;900&family=Space+Grotesk:wght@400;700&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css?v=<?=$v?>"></head><body>
<a class="skip" href="#work">Skip to work</a>
<header><a class="brand" href="#"><span class="mark"></span>Its2Pawan</a><nav><a href="#work">Work</a><a href="#stack">Stack</a><a href="#contact">Contact</a></nav><a class="gh" href="https://github.com/Its2Pawan">GitHub ↗</a></header>
<main>
<section class="hero"><div class="hero-copy"><p class="kicker">Delhi, India — builder of bots, plugins &amp; 3D web</p>
<h1>PAWAN<br><span>KUMAR</span></h1><p class="lede"><strong>Its2Pawan — Vibe Coder.</strong> <?=htmlspecialchars($s['tagline'])?></p>
<div class="cta"><a class="btn red" href="#work">See the work ↓</a><a class="btn" href="https://github.com/Its2Pawan">GitHub ↗</a></div>
<ul class="stats"><li><b>8</b>live projects</li><li><b>25</b>Paper plugins</li><li><b>519</b>agent skills</li><li><b>2</b>GitHub accounts</li></ul></div>
<div class="stage" aria-hidden="true"><canvas id="scene"></canvas><p class="stage-tag">scroll — the world moves</p></div></section>
<section id="work" class="block"><div class="head"><p>Selected work</p><h2>Things that<br>actually ship.</h2></div><div class="grid">
<?php foreach($s['projects'] as $i=>$p): ?><article class="card"><div class="card-top"><span><?=str_pad((string)($i+1),2,'0',STR_PAD_LEFT)?></span><em><?=htmlspecialchars($p[4])?></em></div><h3><?=htmlspecialchars($p[0])?></h3><p class="cat"><?=htmlspecialchars($p[1])?></p><p><?=htmlspecialchars($p[2])?></p><a href="<?=htmlspecialchars($p[3])?>">Open ↗</a></article><?php endforeach; ?>
</div></section>
<section id="stack" class="block dark"><div class="head"><p>Stack</p><h2>Tools I<br>build with.</h2></div><ul class="chips"><?php foreach($s['skills'] as $k): ?><li><?=htmlspecialchars($k)?></li><?php endforeach; ?></ul>
<p class="note">Every section shifts the 3D scene — camera, light and colour move with your scroll. </p></section>
<section id="contact" class="block"><div class="head"><p>Contact</p><h2>Find me<br>online.</h2></div><ul class="links"><?php foreach($s['links'] as $l): ?><li><a href="<?=htmlspecialchars($l[1])?>"><?=htmlspecialchars($l[0])?> ↗</a></li><?php endforeach; ?></ul></section>
</main><footer><span>Pawan Kumar (Its2Pawan) — Vibe Coder</span><span>PHP <?=PHP_VERSION?> · original design</span></footer>
<script type="module" src="assets/js/scene.js?v=<?=$v?>"></script></body></html>

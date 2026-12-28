<?php require __DIR__ . '/includes/bootstrap.php'; ?>
<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title><?=e($site['title'])?>, Delhi</title><meta name="description" content="<?=e($site['tagline'])?>">
<meta name="theme-color" content="#05070a">
<link rel="icon" href="https://i.ibb.co/jvQ23HVv/github-profile-icon.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css?v=20261228h">
<script type="importmap">{"imports":{"three":"./assets/js/vendor/three.module.min.js"}}</script>
</head><body>
<canvas id="gl" aria-hidden="true"></canvas>
<header class="nav"><a class="brand" href="#top">its2pawan<span>_</span></a>
<nav><a href="#profile">Profile</a><a href="#skills">Skills</a><a href="#work">Work</a><a href="#contact">Contact</a></nav>
<a class="gh" href="https://github.com/Its2Pawan" target="_blank" rel="noopener">GitHub ↗</a></header>
<main id="top">
<section class="hero">
 <div>
  <p class="pill">❄ Winter Edition · Delhi, India</p>
  <p class="eyebrow">Independent Developer · Software &amp; Infrastructure</p>
  <h1>Building software.<br><span>Engineering possibilities.</span></h1>
  <p class="sub">I'm <strong>Pawan Kumar (Its2Pawan)</strong>, a Vibe Coder from Delhi, focused on Discord bots, Minecraft plugins, hosting and cinematic 3D web.</p>
  <p class="sub">Node.js, Java, Python, TypeScript and PHP 8.3 — practical tools, shipped and verified live.</p>
  <div class="cta"><a class="btn white" href="#work">See work →</a><a class="btn" href="https://its2pawan.us.ci/" target="_blank" rel="noopener">its2pawan.us.ci ↗</a></div>
 </div>
 <div class="terminal" aria-label="Terminal profile">
  <div class="term-head"><i></i><i></i><i></i><span>its2pawan@dev:~/infrastructure</span></div>
  <pre><code><span class="dim">$</span> its2pawan --inspect-target

<span class="k">name:</span>    Its2Pawan (@ALLAY-XD-20)
<span class="k">runtime:</span> Node.js 22 · PHP 8.3 · Python
<span class="k">focus:</span>   Vibe Coding, Plugins &amp; Bots
<span class="k">eco:</span>     Deadline, Noor, Modrinth, RozHost
<span class="k">db:</span>      SQLite WAL, MongoDB, MySQL, Redis
<span class="k">status:</span>  <span class="ok">● shipping</span><span class="cursor"></span></code></pre>
 </div>
 <div class="stats">
  <div><strong>PHP 8.3</strong><span>This site, live on Agni</span></div>
  <div><strong>25</strong><span>Paper plugins compile-verified</span></div>
  <div><strong>519</strong><span>Agent skills installed</span></div>
  <div><strong>2</strong><span>GitHub accounts, both linked</span></div>
 </div>
</section>

<section id="profile"><p class="eyebrow">01. Profile &amp; Background</p><h2>A little about me.</h2>
<p class="sub wide">Vibe Coder and open-source builder. Discord audio systems, Minecraft server plugins, hosting panels and infrastructure automation — systems that connect, run, and stay up.</p></section>

<section id="skills"><p class="eyebrow">02. Technical Capabilities</p><h2>Skills &amp; Technologies</h2>
<p class="sub">Languages, databases and runtime infrastructure used across shipped projects.</p>
<div class="grid skills">
<?php $sk=[['Programming Language','Java','Paper & Spigot plugins, TPS optimization, Lavalink extensions.','Modrinth Plugins'],['Programming Language','JavaScript / TypeScript','ES6+, async event loops, full-stack app logic.','Noor · Web APIs'],['Programming Language','Python','Automation, backend services, CLI tools.','GlowGem · Tools'],['Programming Language','PHP 8.3','Billing gateways, webhooks, panel extensions.','Paymenter · This site'],['Runtime','Node.js 22 LTS','High-throughput I/O, bot sharding, REST cores.','Deadline · Noor'],['3D Web','Three.js / WebGL','Cinematic scroll scenes, GLSL shaders, snow.','3dnativWeb'],['Database','SQLite WAL · Redis','Low-latency state, caching, pub/sub.','Bot systems'],['Infrastructure','Pterodactyl · Vercel','Hosting panels, deploys, GitHub Actions.','RozHost']]; foreach($sk as [$c,$n,$d,$u]): ?>
<article class="card"><p class="mono dim"><?=e($c)?></p><h3><?=e($n)?></h3><p><?=e($d)?></p><footer>Usage <span><?=e($u)?></span></footer></article>
<?php endforeach; ?></div></section>

<section id="work"><p class="eyebrow">03. Featured Projects</p><h2>Work that ships live</h2>
<div class="grid">
<?php foreach($site['projects'] as $i=>[$name,$cat,$desc,$url,$badge]): ?>
<article class="card"><p class="mono dim">Project <?=str_pad((string)($i+1),2,'0',STR_PAD_LEFT)?> · <?=e($cat)?></p><h3><?=e($name)?></h3><p><?=e($desc)?></p><footer><span><?=e($badge)?></span><a href="<?=e($url)?>" target="_blank" rel="noopener">Open ↗</a></footer></article>
<?php endforeach; ?></div></section>

<section id="contact"><p class="eyebrow">04. Contact</p><h2>Find me everywhere</h2>
<div class="links"><?php foreach($site['links'] as [$l,$u]): ?><a href="<?=e($u)?>" target="_blank" rel="noopener"><?=e($l)?> ↗</a><?php endforeach; ?></div>
<footer class="foot mono">© <?=date('Y')?> Pawan Kumar (Its2Pawan) — Vibe Coder · PHP <?=PHP_VERSION?> · Winter Edition · <a href="#top">Back to top ↑</a></footer>
</section>
</main>
<script type="module" src="assets/js/scene.js?v=20261228h"></script>
</body></html>

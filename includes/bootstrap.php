<?php
declare(strict_types=1);
$site = require __DIR__ . '/../data/site.php';
function e(string $v): string { return htmlspecialchars($v, ENT_QUOTES, 'UTF-8'); }

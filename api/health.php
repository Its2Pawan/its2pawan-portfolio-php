<?php
declare(strict_types=1);
header('Content-Type: application/json');
echo json_encode(['ok'=>true,'app'=>'its2pawan-portfolio','php'=>PHP_VERSION,'time'=>gmdate('c')]);

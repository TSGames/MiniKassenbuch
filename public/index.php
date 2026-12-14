<?php
if (PHP_SAPI == 'cli-server') {
    $url  = parse_url($_SERVER['REQUEST_URI']);
    $file = __DIR__ . $url['path'];
    if (is_file($file)) {
        return false;
    }
}

require __DIR__ . '/../vendor/autoload.php';
require __DIR__ . '/../src/db.php';
require __DIR__ . '/../src/csv.php';

// Long-lived sessions (so the installed PWA stays logged in).
// Lifetime in days via SESSION_LIFETIME_DAYS, default 30.
$sessionDays = getenv('SESSION_LIFETIME_DAYS');
$sessionLifetime = (is_numeric($sessionDays) && $sessionDays > 0 ? (int)$sessionDays : 30) * 86400;
$sessionDir = __DIR__ . '/../data/sessions';
if (!is_dir($sessionDir)) {
    @mkdir($sessionDir, 0700, true);
}
if (is_dir($sessionDir) && is_writable($sessionDir)) {
    session_save_path($sessionDir);
}
ini_set('session.gc_maxlifetime', (string)$sessionLifetime);
session_set_cookie_params([
    'lifetime' => $sessionLifetime,
    'path' => '/',
    'secure' => !empty($_SERVER['HTTPS']) || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https',
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();
if(!isset($_SESSION["account"]))
    $_SESSION["account"]=1;

$settings = require __DIR__ . '/../src/settings.php';
$app = new \Slim\App($settings);

require __DIR__ . '/../src/api_routes.php';
require __DIR__ . '/../src/middleware.php';

$app->run();

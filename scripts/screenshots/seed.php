<?php
/**
 * Creates a throw-away SQLite database with mock data (via the real DB class)
 * and writes the API responses the frontend needs to fixtures.json.
 *
 * Usage: php seed.php <output.json> [year]
 */
require __DIR__ . '/../../src/db.php';

$out = $argv[1] ?? __DIR__ . '/fixtures.json';
$year = (int)($argv[2] ?? date('Y'));

$tmp = sys_get_temp_dir() . '/mkb-mock-' . getmypid();
@mkdir($tmp . '/documents', 0755, true);
DB::$FILE = $tmp . '/storage.sqlite';
DB::$DOCUMENTS = $tmp . '/documents/';

$_SESSION = ['account' => 1, 'filter' => ['year' => $year, 'month' => 0]];
$db = new DB();
$pdo = new PDO('sqlite:' . DB::$FILE);

// only keep three accounts, give them meaningful names
$pdo->exec("DELETE FROM ACCOUNT WHERE id > 3");
$pdo->exec("UPDATE ACCOUNT SET label='Vereinskasse' WHERE id=1");
$pdo->exec("UPDATE ACCOUNT SET label='Girokonto' WHERE id=2");
$pdo->exec("UPDATE ACCOUNT SET label='Festgeld' WHERE id=3");

$categories = [];
foreach (['Mitgliedsbeiträge', 'Spenden', 'Veranstaltungen', 'Verpflegung', 'Material', 'Raummiete', 'Versicherung', 'Porto & Büro'] as $label) {
    $categories[$label] = (int)$db->addCategory($label);
}
$pdo->exec("UPDATE CATEGORY SET keywords='Beitrag,Mitglied' WHERE id=" . $categories['Mitgliedsbeiträge']);
$pdo->exec("UPDATE CATEGORY SET keywords='Spende' WHERE id=" . $categories['Spenden']);
$pdo->exec("UPDATE CATEGORY SET keywords='Miete,Saalmiete' WHERE id=" . $categories['Raummiete']);

// type 0 = income, 1 = expense
$mock = [
    // account, label, month-day, amount, type, category
    [1, 'Mitgliedsbeiträge Q1', '01-15', 1260.00, 0, 'Mitgliedsbeiträge'],
    [1, 'Spende Familie Berger', '01-28', 150.00, 0, 'Spenden'],
    [1, 'Saalmiete Januar', '02-01', 220.00, 1, 'Raummiete'],
    [1, 'Notenmaterial Frühjahrskonzert', '02-12', 184.50, 1, 'Material'],
    [1, 'Kuchenverkauf Basar', '03-09', 312.40, 0, 'Veranstaltungen'],
    [1, 'Getränke Probenwochenende', '03-21', 96.80, 1, 'Verpflegung'],
    [1, 'Saalmiete März', '03-30', 220.00, 1, 'Raummiete'],
    [1, 'Eintritt Frühjahrskonzert', '04-13', 845.00, 0, 'Veranstaltungen'],
    [1, 'Porto Einladungen', '04-18', 38.40, 1, 'Porto & Büro'],
    [1, 'Mitgliedsbeiträge Q2', '04-25', 1260.00, 0, 'Mitgliedsbeiträge'],
    [1, 'Haftpflichtversicherung', '05-03', 142.90, 1, 'Versicherung'],
    [1, 'Spende Bäckerei Hoffmann', '05-17', 75.00, 0, 'Spenden'],
    [1, 'Catering Sommerfest', '06-14', 428.30, 1, 'Verpflegung'],
    [1, 'Einnahmen Sommerfest', '06-15', 1190.60, 0, 'Veranstaltungen'],
    [1, 'Saalmiete Juni', '06-29', 220.00, 1, 'Raummiete'],
    [1, 'Mitgliedsbeiträge Q3', '07-20', 1290.00, 0, 'Mitgliedsbeiträge'],
    [1, 'Instrumentenreparatur', '08-09', 265.00, 1, 'Material'],
    [1, 'Spende Herbstkonzert', '09-21', 220.00, 0, 'Spenden'],
    [1, 'Druck Programmhefte', '10-02', 119.90, 1, 'Porto & Büro'],
    [1, 'Eintritt Herbstkonzert', '10-18', 910.00, 0, 'Veranstaltungen'],
    [1, 'Mitgliedsbeiträge Q4', '10-25', 1290.00, 0, 'Mitgliedsbeiträge'],
    [1, 'Weihnachtsfeier Verpflegung', '12-06', 187.20, 1, 'Verpflegung'],
    [2, 'Zuschuss Gemeinde', '02-20', 1800.00, 0, 'Spenden'],
    [2, 'Versicherung Instrumente', '03-05', 389.00, 1, 'Versicherung'],
    [2, 'Mitgliedsbeiträge SEPA', '04-02', 2400.00, 0, 'Mitgliedsbeiträge'],
    [2, 'Dirigentenhonorar', '05-31', 1500.00, 1, 'Material'],
    [2, 'Saalmiete Herbstkonzert', '09-30', 640.00, 1, 'Raummiete'],
    [3, 'Zinsen', '12-31', 42.15, 0, 'Spenden'],
];
foreach ($mock as [$account, $label, $md, $amount, $type, $category]) {
    $_SESSION['account'] = $account;
    $db->setBooking([
        'label' => $label, 'date' => "$year-$md", 'amount' => $amount, 'type' => $type,
        'notes' => '', 'source' => 0, 'category' => $categories[$category],
    ], null);
}
$_SESSION['account'] = 1;

// attach a few receipts so the document counter shows up
$ins = $pdo->prepare('INSERT INTO DOCUMENT (booking, filename) VALUES (?, ?)');
foreach ([[3, 'Rechnung-Saalmiete.pdf'], [4, 'Quittung-Noten.jpg'], [11, 'Police-2025.pdf'], [13, 'Rechnung-Catering.pdf']] as $d) {
    $ins->execute($d);
}
$pdo->exec("UPDATE BOOKING SET notes='Rechnung liegt als Beleg an' WHERE id=4");

// stats copied from the /api/reports route
$years = $db->getYearStats();
$yearsAccount = [];
foreach ($db->getAccounts() as $a) {
    $stats = $db->getYearStats($a['id'], 0, $year);
    if (count($stats) > 0) {
        $yearsAccount[] = ['account' => $a, 'stats' => $stats];
    }
}
$categoriesMissing = 0;
foreach ($db->getBookings(false) as $b) {
    if (!$b['category']) {
        $categoriesMissing++;
    }
}

$fixtures = [
    'year' => $year,
    'accounts' => $db->getAccounts(),
    'account' => $db->getAccountById(1),
    'bookings' => $db->getBookings(true),
    'booking' => [],
    'categories' => $db->getCategories(),
    'categoriesAll' => $db->getAllCategories(),
    'category' => [],
    'settings' => ['settings' => $db->getSettings(), 'stats' => $db->getStats()],
    'reports' => [
        'currentYear' => $year,
        'yearStats' => $db->getYearStats(null, 0, $year),
        'years' => $years,
        'yearsAccount' => $yearsAccount,
        'months' => $db->getMonthStats(),
        'tops' => $db->getTopBookingsYear(),
        'categories' => $db->getTopBookingsCategories(),
        'categoriesMissing' => $categoriesMissing,
    ],
];
foreach ($db->getBookings(false) as $b) {
    $fixtures['booking'][$b['id']] = $db->getBooking($b['id']);
}
foreach ($categories as $id) {
    $fixtures['category'][$id] = $db->getCategory($id);
}

file_put_contents($out, json_encode($fixtures, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
array_map('unlink', glob($tmp . '/*.sqlite'));
@rmdir($tmp . '/documents');
@rmdir($tmp);
echo "Wrote $out\n";

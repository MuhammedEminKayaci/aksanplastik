<?php
/**
 * İş başvurusu uç noktası.
 *
 * Teklif formundan farkı: burada dosya (CV) da geliyor. Dosya sunucuda
 * saklanmıyor, doğrudan e-postaya ek olarak iliştirilip gönderiliyor —
 * paylaşımlı hosting'de webroot altında CV biriktirmek hem KVKK açısından
 * riskli hem gereksiz.
 *
 * JavaScript kapalıyken de çalışır: form doğrudan buraya POST eder.
 *
 * KURULUM: $alici adresini kontrol et. Dosya yükleme için hosting'de
 * file_uploads=On ve upload_max_filesize >= 5M olmalı.
 */

declare(strict_types=1);

$alici     = 'iletisim@aksanplastik.com';
$basariUrl = '/tr/basvuru-alindi/';
$hataUrl   = '/tr/kurumsal/kariyer/?durum=hata';

const AZAMI_BOYUT = 5 * 1024 * 1024;                 // 5 MB
const IZINLI_UZANTI = ['pdf', 'doc', 'docx', 'odt'];
const IZINLI_TIP = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.oasis.opendocument.text',
];

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: /tr/kurumsal/kariyer/', true, 303);
    exit;
}

/** Başlık satırlarına kaçış karakteri enjekte edilmesini engeller. */
function temizSatir(string $v): string
{
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], ' ', $v));
}

function alan(string $ad, int $limit = 300): string
{
    return mb_substr(temizSatir((string)($_POST[$ad] ?? '')), 0, $limit);
}

function cik(string $url): never
{
    header('Location: ' . $url, true, 303);
    exit;
}

// Bal küpü: gerçek kullanıcı bu alanı göremez, botlar doldurur.
if (alan('website') !== '') {
    cik($basariUrl);
}

$ad       = alan('ad', 120);
$telefon  = alan('telefon', 40);
$eposta   = alan('eposta', 160);
$pozisyon = alan('pozisyon', 120);
$mesaj    = mb_substr(trim((string)($_POST['mesaj'] ?? '')), 0, 4000);
$onay     = isset($_POST['kvkk']);

if ($ad === '' || $telefon === '' || !filter_var($eposta, FILTER_VALIDATE_EMAIL) || !$onay) {
    cik($hataUrl);
}

// --- CV (isteğe bağlı) ---
$ek = null;
$cv = $_FILES['cv'] ?? null;

if ($cv && (int)($cv['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
    if ((int)$cv['error'] !== UPLOAD_ERR_OK)                 cik($hataUrl);
    if ((int)$cv['size'] <= 0 || (int)$cv['size'] > AZAMI_BOYUT) cik($hataUrl);
    if (!is_uploaded_file($cv['tmp_name']))                  cik($hataUrl);

    $uzanti = strtolower(pathinfo((string)$cv['name'], PATHINFO_EXTENSION));
    if (!in_array($uzanti, IZINLI_UZANTI, true))             cik($hataUrl);

    // Uzantı yeterli değil; içerik tipini de doğrula.
    $tip = null;
    if (function_exists('finfo_open')) {
        $f = finfo_open(FILEINFO_MIME_TYPE);
        if ($f) { $tip = finfo_file($f, $cv['tmp_name']); finfo_close($f); }
    } elseif (function_exists('mime_content_type')) {
        $tip = mime_content_type($cv['tmp_name']);
    }
    if ($tip !== null && !in_array($tip, IZINLI_TIP, true))  cik($hataUrl);

    $icerik = file_get_contents($cv['tmp_name']);
    if ($icerik === false)                                   cik($hataUrl);

    // Dosya adını güvenli hâle getir: yol ayracı ve özel karakter kalmasın.
    $temizAd = preg_replace('/[^A-Za-z0-9._-]/', '_', basename((string)$cv['name'])) ?: 'cv';
    $ek = ['ad' => mb_substr($temizAd, 0, 100), 'tip' => $tip ?: 'application/octet-stream', 'icerik' => $icerik];
}

// --- E-posta ---
$konu = 'İş başvurusu: ' . $ad . ($pozisyon !== '' ? ' — ' . $pozisyon : '');

$govde = "Web sitesindeki kariyer formundan yeni bir başvuru geldi.\n\n"
    . "Ad Soyad : {$ad}\n"
    . "Telefon  : {$telefon}\n"
    . "E-posta  : {$eposta}\n"
    . "Pozisyon : " . ($pozisyon !== '' ? $pozisyon : '-') . "\n"
    . "CV       : " . ($ek ? $ek['ad'] : 'eklenmemiş') . "\n"
    . "\nMesaj:\n" . ($mesaj !== '' ? $mesaj : '-') . "\n"
    . "\n---\nGönderim: " . date('d.m.Y H:i')
    . "\nIP: " . ($_SERVER['REMOTE_ADDR'] ?? '-') . "\n";

$sinir = 'aksan_' . bin2hex(random_bytes(12));

$basliklar = implode("\r\n", [
    'From: Aksan Web Sitesi <no-reply@aksanplastik.com>',
    'Reply-To: ' . $eposta,
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $sinir . '"',
]);

$govdeMime  = "--{$sinir}\r\n";
$govdeMime .= "Content-Type: text/plain; charset=UTF-8\r\n";
$govdeMime .= "Content-Transfer-Encoding: base64\r\n\r\n";
$govdeMime .= chunk_split(base64_encode($govde)) . "\r\n";

if ($ek) {
    $govdeMime .= "--{$sinir}\r\n";
    $govdeMime .= 'Content-Type: ' . $ek['tip'] . '; name="' . $ek['ad'] . "\"\r\n";
    $govdeMime .= 'Content-Disposition: attachment; filename="' . $ek['ad'] . "\"\r\n";
    $govdeMime .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $govdeMime .= chunk_split(base64_encode($ek['icerik'])) . "\r\n";
}

$govdeMime .= "--{$sinir}--";

$gonderildi = @mail(
    $alici,
    '=?UTF-8?B?' . base64_encode($konu) . '?=',
    $govdeMime,
    $basliklar
);

cik($gonderildi ? $basariUrl : $hataUrl);

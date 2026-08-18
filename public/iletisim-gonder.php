<?php
/**
 * Teklif formu uç noktası.
 *
 * Site statik HTML; sunucuda çalışan tek şey bu dosya. Paylaşımlı cPanel'de
 * PHP her zaman var, o yüzden üçüncü parti form servisine ihtiyaç yok —
 * veri de dışarı çıkmıyor (KVKK açısından daha temiz).
 *
 * JavaScript kapalıyken de çalışır: form doğrudan buraya POST eder,
 * sonuç sayfasına 303 ile yönlendirilir.
 *
 * KURULUM: $alici adresini kontrol et. Paylaşımlı hosting'de mail() genelde
 * açıktır; kapalıysa SMTP'ye geçilmeli.
 */

declare(strict_types=1);

$alici      = 'iletisim@aksanplastik.com';
$basariUrl  = '/tr/tesekkurler/';
$hataUrl    = '/tr/iletisim/?durum=hata';

// Sadece POST kabul edilir.
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: /tr/iletisim/', true, 303);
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

// Bal küpü: gerçek kullanıcı bu alanı göremez, botlar doldurur.
if (alan('website') !== '') {
    header('Location: ' . $basariUrl, true, 303);   // bota başarı göster, mail atma
    exit;
}

$ad      = alan('ad', 120);
$firma   = alan('firma', 160);
$eposta  = alan('eposta', 160);
$telefon = alan('telefon', 40);
$urun    = alan('urun', 120);
$olcu    = alan('olcu', 120);
$adet    = alan('adet', 60);
$mesaj   = mb_substr(trim((string)($_POST['mesaj'] ?? '')), 0, 4000);
$onay    = isset($_POST['kvkk']);

$hatalar = [];
if ($ad === '')                                            $hatalar[] = 'ad';
if ($eposta === '' || !filter_var($eposta, FILTER_VALIDATE_EMAIL)) $hatalar[] = 'eposta';
if ($telefon === '')                                       $hatalar[] = 'telefon';
if ($mesaj === '')                                         $hatalar[] = 'mesaj';
if (!$onay)                                                $hatalar[] = 'kvkk';

if ($hatalar) {
    header('Location: ' . $hataUrl, true, 303);
    exit;
}

$konu = 'Web sitesi teklif talebi: ' . ($firma !== '' ? $firma : $ad);

$govde = "Web sitesindeki teklif formundan yeni bir talep geldi.\n\n"
    . "Ad Soyad : {$ad}\n"
    . "Firma    : {$firma}\n"
    . "E-posta  : {$eposta}\n"
    . "Telefon  : {$telefon}\n"
    . "Ürün     : {$urun}\n"
    . "Ölçü     : {$olcu}\n"
    . "Adet     : {$adet}\n"
    . "\nMesaj:\n{$mesaj}\n"
    . "\n---\nGönderim: " . date('d.m.Y H:i')
    . "\nIP: " . ($_SERVER['REMOTE_ADDR'] ?? '-') . "\n";

$basliklar = [
    'From: Aksan Web Sitesi <no-reply@aksanplastik.com>',
    'Reply-To: ' . $eposta,
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

$gonderildi = @mail(
    $alici,
    '=?UTF-8?B?' . base64_encode($konu) . '?=',
    $govde,
    implode("\r\n", $basliklar)
);

header('Location: ' . ($gonderildi ? $basariUrl : $hataUrl), true, 303);
exit;

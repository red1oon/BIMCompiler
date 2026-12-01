---
review: machine
source_sha: 88f5b6f11d830c5c
lang: ms
description: e-Invois Malaysia (MyInvois) dalam Kernel-ERP — siapa yang perlu mengeluarkan, menerima e-Invois pembekal, memfailkan jualan anda sendiri, fail kelompok portal, jawapan LHDN kembali dan kod QR pada invois anda.
---
# e-Invois Malaysia (MyInvois)
*[← Kembali ke **Panduan Pengguna Kernel-ERP**](ERPUserGuide.md) · [Laman utama](index.md)*

LHDN, pejabat cukai Malaysia, meminta perniagaan mengeluarkan e-Invois melalui sistem MyInvois. Halaman ini meliputi apa yang berfungsi hari ini: **siapa yang perlu mengeluarkan**, **menerima** e-Invois pembekal yang telah disahkan, dan **plugin e-Invois Malaysia** yang memfailkan jualan anda sendiri, membuat fail portal, membawa jawapan LHDN kembali dan mencetak kod QR. Tiada apa di sini menghubungi LHDN; anda menggunakan log masuk Portal MyInvois anda sendiri untuk apa-apa yang pergi ke LHDN.

## Siapa yang perlu mengeluarkan (garis panduan LHDN sendiri)

| Perolehan tahunan anda | Apa yang LHDN minta | Sumber |
|---|---|---|
| Di bawah RM 3,000,000 | Tidak wajib mengeluarkan (anda tetap menerima e-Invois daripada pembekal yang lebih besar) | Garis Panduan e-Invois v4.8 §1.6.1(e) |
| Sehingga RM 5 juta | Wajib mengeluarkan sejak 1 Januari 2026 | Garis Panduan v4.8 §1.5 Jadual 1.1 |
| Sehingga RM 5 juta, hingga 31 Disember 2027 | Satu e-Invois gabungan sebulan sudah memadai | Garis Panduan Khusus v4.7 §16 |
| e-Invois gabungan bulanan | Dalam tempoh 7 hari selepas bulan berakhir | Garis Panduan Khusus v4.7 §3.6 |

LHDN menyemak dokumen-dokumen ini dari semasa ke semasa. Baca versi terbaharu di hasil.gov.my sebelum bergantung pada sesuatu angka. Panduan ini bukan nasihat cukai.

## Menerima e-Invois yang telah disahkan

1. Muat turun e-Invois yang telah disahkan daripada Portal MyInvois: XML, JSON LHDN, atau jawapan "Get Document".
2. Log masuk ke ERP di bawah organisasi anda (contohnya HQ), kemudian seret fail itu ke tetingkap ERP.
3. Jika pembekal belum ada dalam buku anda, halaman itu **bertanya dahulu**. Batal tidak menulis apa-apa.
4. Satu **invois belian draf** muncul: In Progress, tiada apa disiarkan. Notanya menyimpan **UUID** LHDN, status dan **pautan pengesahan**. Anda sendiri menekan Complete apabila sudah bersedia.

Halaman itu memadankan organisasi anda sebagai pembeli melalui namanya atau nombor cukainya (Organization Info). Ia menolak, dengan kata-kata dan tanpa menulis apa-apa: e-Invois yang status LHDN-nya bukan Valid (contohnya Cancelled), nota kredit, debit dan bayaran balik (belum didraf), dan fail yang jumlahnya sendiri tidak tepat.

## Plugin e-Invois Malaysia

Plugin ini dihantar dalam keadaan dimatikan.

1. Log masuk sebagai **System Administrator**, buka **Plugins & Releases**, dan tekan **Start** pada *e-Invoice Malaysia*. Ia menunjukkan **Starting**. Belum ada apa yang dimuatkan.
2. Log masuk sebagai pentadbir syarikat anda. Menu **Penawaran-ke-Invoice (Quote-to-Invoice, Sales)** kini mempunyai **e-Invoice (Malaysia)**. Membukanya mencipta dua jadual plugin itu. Tetingkap ini ada dua tab: **e-Invoice** dan **Sources** (jualan di dalam setiap e-Invois). Ia baca sahaja, kerana langkah plugin sendiri yang mengisinya.
3. Satu jualan boleh berada dalam **paling banyak satu e-Invois**. Pangkalan data menolak yang kedua.
4. **Stop** membuang tetingkap dan entri menu. Rekod e-Invois kekal.

## Perlu ke saya? (halaman untuk mana-mana perniagaan, tanpa ERP)

Buka **red1oon.github.io/bim-ootb/einvois/** (Bahasa Malaysia dahulu; EN di penjuru kanan atas). Jawab empat soalan: adakah anda menjalankan perniagaan, bila ia bermula, perolehan tahunan anda, dan sama ada syarikat berkaitan atau pemegang saham bernilai RM 3 juta atau lebih berdiri di belakangnya. Halaman itu menjawab dengan peraturan LHDN sendiri dan bahagian asalnya: dikecualikan di bawah RM 3,000,000; tarikh anda mesti bermula; kelonggaran hingga 31 Disember 2027 bagi firma sehingga RM 5 juta. Jika teks LHDN tidak menyelesaikan sesuatu perkara, halaman itu berkata **"To be confirmed"** (akan disahkan) dan tidak meneka. Jawapan anda kekal pada peranti anda. Ia bukan nasihat cukai.

## Jualan anda sendiri: satu fail sebulan (apabila anda wajib mengeluarkan)

Sebelum bulan pertama, taipkan fakta LHDN sekali sahaja, dalam medan plugin: **Organization > Organization Info** (jenis dan nombor ID LHDN, kod MSIC, aktiviti perniagaan, negeri, klasifikasi lalai), **Tax Rate** (jenis cukai LHDN bagi setiap cukai), dan bagi pembeli yang mahukan e-Invois sendiri **Business Partner** (nombor cukai, jenis dan nombor ID) serta **Location** (telefon)nya. Fakta yang tertinggal akan dinamakan kemudian, bersama tetingkap dan medan untuk menaipnya.

1. **Jual seperti biasa.** Apabila anda **Complete** sesuatu invois jualan, ia difailkan untuk LHDN dalam simpanan yang sama: pembeli yang ada nombor cukai mendapat e-Invois **sendiri** (begitu juga jualan melebihi RM 10,000, melainkan organisasi anda telah menghidupkan kelonggaran LHDN, *LHDN_EINVOICE_RELAXATION* dalam System Configurator); selebihnya masuk ke e-Invois **gabungan bulan itu**. Tab **e-Invoice** pada invois menunjukkan yang mana satu.
2. **Buat fail.** Selepas bulan berakhir, jalankan **Make e-Invoice batch file** (menu *Penawaran-ke-Invoice*) untuk bulan itu. Ia memberi anda fail Excel yang diterima oleh **Batch Upload** Portal MyInvois (paling banyak 100 e-Invois setiap fail). e-Invois yang ada fakta tertinggal ditinggalkan dan dinamakan. Bulan yang belum tamat ditahan dahulu.
3. **Muat naik sendiri** di Portal MyInvois, dengan log masuk anda sendiri (Drafts > Batch Upload). LHDN mengesahkannya di situ. ERP tidak menghantar apa-apa.
4. **Bawa jawapan LHDN kembali.** Daripada portal, eksport dokumen anda (Documents > Export) atau simpan *Upload Result*nya, dan **seret fail itu ke ERP**. Setiap e-Invois mendapat status LHDN (Valid, Cancelled, Invalid, penolakan diminta), UUID dan pautan pengesahannya. Yang Invalid boleh dibetulkan dan difailkan semula.
5. **Cetak.** **Print** pada invois yang e-Invois sendirinya Valid menunjukkan kod QR dan UUID LHDN. Yang dibatalkan akan menyatakannya, tanpa QR.

## e-Invois yang diterima

Apabila e-Invois pembekal yang telah disahkan diseret ke ERP (lihat *Menerima e-Invois yang telah disahkan* di atas), ia juga direkodkan dalam daftar **e-Invoice (Malaysia)** sebagai yang diterima, dan tab **e-Invoice** pada invois belian menunjukkannya. Eksport portal kemudian yang menyatakan pembekal **membatalkannya** menandakannya Cancelled.

## Belum dilindungi

Penerimaan LHDN terhadap fail kelompok yang dijana belum disahkan melalui muat naik sebenar. Kod QR belum dicap pada PDF anda sendiri di halaman PDF. e-Invois self-billed serta nota kredit atau debit belum dikendalikan.

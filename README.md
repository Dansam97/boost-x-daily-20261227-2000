# Boost-X Daily — boost-x-daily-20261227-2000

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261227-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261227-2000/Dansam97/boost-x-daily-20261227-2000/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261227-2000/Dansam97/boost-x-daily-20261227-2000/reward.svg)

Entry by **Dansam97** untuk bounty harian Boost-X di [make.fun](https://make.fun/bounty/boost-x-daily-20261227-2000).
Pool **$100 USDC** dibagi ke **50 peringkat teratas**, gratis masuk,
buka **28 Des 2026 03:00 WIB**, tutup **29 Des 2026 03:00 WIB**
(28 Des 2026 20:00 UTC).

## Cara kerja bounty

1. Ambil maksimal 4 post dari pool: floor post
   https://x.com/makefunai/status/2134386836470653401 atau post
   @makefunai sesudahnya (repost polos dan reply ke akun lain tidak masuk pool).
2. Quote atau reply tiap post pilihanmu dengan wording yang unik —
   jangan duplikat antarpost, dan jangan pakai ulang wording edisi sebelumnya.
   Tiap post membawa make.fun dan/atau tag @makefunai plus play code peserta.
3. Like setiap post @makefunai yang kamu jawab, dari akun yang sama,
   dan pertahankan like itu sampai hasil keluar.
4. Skor dari postinganmu sendiri: repost + quote bernilai 2, like bernilai 1,
   dihitung dari kenaikan sesudah entry masuk. Quote hanya dihitung
   sampai seperempat jumlah like yang didapat post itu.

Repo ini adalah wadah entry-nya: `POSTS.json` menampung URL post X
hasil quote/reply tersebut, lalu `main.ts` memvalidasi dan
menyalinnya byte-for-byte ke direktori output untuk grader.

## File

| File | Isi |
|---|---|
| `main.ts` | Validator + penyalin `POSTS.json` (Node 22, stdlib saja, tanpa network) |
| `POSTS.json` | Daftar 1–4 URL post X peserta |
| `README.md` | Dokumen ini |
| `LICENSE` | MIT |
| `.makefun/freshness.json` | Beacon kesegaran kit make.fun |

## Jalankan lokal

```bash
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POSTS.json
```

Input tidak valid (bukan JSON, `posts` lebih dari 4, URL bukan status
x.com/twitter.com, placeholder, akun campuran, atau post yang sama
diulang) membuat program keluar non-zero dengan pesan kesalahan di
stderr. Daftar kosong diterima saat repo masih menunggu URL, supaya
program tetap jalan bersih.

## Join make.fun

Mau ikut bounty berikutnya? Daftar pakai referral code
**p62m1pd8**: https://make.fun/?ref=p62m1pd8

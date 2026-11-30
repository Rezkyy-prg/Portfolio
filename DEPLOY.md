# deploy

situlah situs ini di-hosting: **next.js 15** (node), data tamu di **turso** (libsql),
`/admin` tanpa link publik. panduan ini menganggap repo belum pernah di-deploy.

---

## 0. yang harus ada sebelum mulai

| hal | catatan |
| --- | --- |
| node 20+ | `node -v` |
| akun github | gratis |
| database turso | sudah dibuat (`rez-portfolio`, region **aws-ap-southeast-1**) |
| url + token turso | `libsql://…turso.io` dan JWT dari dashboard |
| `ADMIN_TOKEN` pilihanmu | sekarang `haimiya-bini-gwe` — sebaiknya diganti string panjang |

---

## 1. pastikan build lokal bersih

```bash
npm ci                 # pasang dependensi sesuai lockfile
npm run db:status      # harus menunjukkan remote ikut terhubung
npm run build          # harus "Compiled successfully"
npm run lint           # 0 error (4 warning <img> itu normal)
```

kalau salah satu gagal, perbaiki dulu — hosting akan gagal dengan cara yang sama.

---

## 2. masuk ke github

repo ini belum punya git, jadi mulai dari nol:

```bash
git init
git add .
git commit -m "initial portfolio"
git branch -M main
```

buat repo kosong di github (tanpa README), lalu:

```bash
git remote add origin https://github.com/<username>/<nama-repo>.git
git push -u origin main
```

cek: `.env.local` **tidak** ikut terkirim (`git status --short` tidak boleh
menampilkan `.env.local`). `.gitignore` sudah mengecualikannya.

---

## 3. deploy ke vercel (paling cepat)

1. buka [vercel.com/new](https://vercel.com/new) → **import** repo tadi
2. framework terdeteksi otomatis sebagai **Next.js** — jangan ubah build command
   (`next build`) atau output (`.next`)
3. buka **Environment Variables**, isi empat baris ini (production + preview):

```
DATABASE_URL        = libsql://rez-portfolio-<slug>.aws-ap-southeast-1.turso.io
DATABASE_AUTH_TOKEN = <token turso>
ADMIN_TOKEN         = <password admin pilihanmu>
ADMIN_PASSWORD      = <password untuk prompt browser di /admin>   # opsional
```

4. klik **Deploy** → tunggu ±1–2 menit
5. salin URL yang diberikan (`https://<project>.vercel.app`)

> `ADMIN_TOKEN` wajib. tanpa nilai itu `/admin` terkunci total (bukan pakai
> password bawaan). `ADMIN_PASSWORD` opsional: kalau diisi, browser minta
> login sebelum halaman admin tampil.

---

## 3b. kalau repo tidak muncul di daftar vercel

vercel hanya melihat repo yang **diizinkan** ke github app-nya. dua jalan:

**lewat vercel** (di halaman import, [vercel.com/new](https://vercel.com/new))

1. di bawah daftar repo ada tautan **Adjust GitHub App Permissions**
2. jendela github terbuka → pilih **Only select repositories** → centang repo ini → **Save**
3. balik ke vercel, refresh — repo muncul

**lewat github** (dipakai kalau tautan di atas error / popup diblokir)

1. buka [github.com/settings/installations](https://github.com/settings/installations)
2. cari baris **Vercel** → **Configure**
3. bagian **Repository access** → **Only select repositories** → pilih repo → **Save**
4. kembali ke vercel/new, repo sudah terlihat

kalau repo milik **organisasi**, pemilik org harus menyetujui instalasi app itu
(Organization settings → Third-party access → Vercel) sebelum muncul di vercel.

### ganti git provider

vercel juga menerima gitlab dan bitbucket:

1. dasbor vercel → **Settings** (akun pribadi) → **Git**
2. **Connect Git Provider** → pilih **GitLab** atau **Bitbucket** → izinkan
3. buka lagi **Add New → Project**, pilih repo dari provider baru

### tanpa git sama sekali (cadangan)

kalau tidak mau menghubungkan provider, folder lokal bisa langsung diunggah:

```bash
npx vercel          # preview
npx vercel --prod   # produksi
```

konsekuensinya: **tidak ada auto-deploy per push** — setiap perubahan harus
di-upload ulang dengan perintah yang sama. env var tetap diisi di dasbor vercel.

## 3c. build & output settings

biarkan **default**. next.js terdeteksi sendiri, dan menimpa nilai ini justru
sering merusak build:

| field | isi | override? |
| --- | --- | --- |
| Framework Preset | Next.js | tidak |
| Build Command | `next build` | **tidak** (biarkan kosong = default) |
| Output Directory | `.next` | **tidak** |
| Install Command | `npm install` | tidak (atau `npm ci`) |
| Development Command | `next dev` | tidak |
| Root Directory | `./` | hanya kalau repo berisi lebih dari satu project |
| Node.js Version | 20.x atau 22.x | set di Settings → General |

tidak ada variabel tambahan yang perlu: **bukan** `PORT`, **bukan** `NODE_ENV`,
dan jangan pernah menaruh token dengan awalan `NEXT_PUBLIC_` (itu menempel ke
bundle browser).

urutan penting: **isi environment variables dulu, baru deploy pertama.** halaman
depan membaca daftar buku tamu saat build (ISR 30 detik), jadi kalau env database
belum ada, build pertama akan sukses tapi dinding words kosong sampai redeploy.

### scope env

saat menambahkan env var, centang **Production** dan **Preview**. preview
memakai database yang sama — kalau tidak mau entri uji dari preview masuk ke
situs live, isi database kedua khusus preview.

mengubah nilai env nanti: **Settings → Environment Variables → edit → Redeploy**
(nilai baru tidak dipakai sebelum deploy ulang).

## 4. verifikasi setelah live

kerjakan berurutan, semua di URL produksi:

| # | buka | yang harus terlihat |
| --- | --- | --- |
| 1 | `/` | hero, foto profil berwarna, about 3 paragraf, skills, words, contact |
| 2 | `/works` | 4 kartu, pencarian `scratch` → 1 hasil, chip `web/game/ui-ux` bekerja |
| 3 | `/works/scratch-game` | studi kasus lengkap + demo scratch |
| 4 | `/certificates` | 6 scan, klik kartu → sheet, panah ←/→ pindah |
| 5 | `/robots.txt` | ada `Disallow: /admin` |
| 6 | `/admin` | minta password (kalau `ADMIN_PASSWORD` diisi) lalu token admin |
| 7 | form words | kirim 1 entri uji → muncul sebagai `pending` di `/admin` |
| 8 | `/admin` | klik **publish** pada entri uji → reload `/` → kartu muncul di words |
| 9 | `/admin` | klik **hide** → reload `/` → kartu hilang |
| 10 | console browser | tidak ada error merah / 404 |

kalau langkah 7–9 gagal, berarti env database belum terbaca — lihat bagian 8.

---

## 5. domain sendiri (opsional)

1. vercel → project → **Settings → Domains → Add**
2. masukkan `namamu.com`, lalu ikuti instruksi DNS (A/CNAME) dari registrar
3. tunggu verifikasi (biasanya < 10 menit), HTTPS otomatis

---

## 6. ubah isi situs setelah live

repo tetap sumber kebenarannya: edit → commit → push → hosting build ulang otomatis.

| yang diubah | file |
| --- | --- |
| teks hero, proyek, skill, statistik | `lib/content.ts` |
| teks antarmuka inggris / indonesia | `lib/i18n.ts`, `lib/i18n.id.ts` |
| studi kasus panjang | `lib/cases.ts`, `lib/cases.id.ts` |
| kategori filter `/works` | `categories` di `lib/content.ts` |
| sertifikat | `certificates` / `idCertificates` |
| tampilan | `styles/*.css` |

tidak perlu deploy untuk: **publish/hide pesan tamu** (`/admin`) dan **ganti
password admin / kredensial** (env di dashboard, cukup restart).

---

## 7. alternatif selain vercel

**railway / render / fly** — sama saja: hubungkan repo, isi empat env yang sama,
build `npm run build`, start `npm start`.

**vps sendiri**

```bash
git clone <repo> && cd <repo>
npm ci
npm run build
pm2 start "npm start" --name rez-portfolio
pm2 save
```

lalu reverse proxy (nginx/caddy) ke port 3000 dan pasang sertifikat.

---

## 8. kalau ada masalah

| gejala | penyebab umum | solusi |
| --- | --- | --- |
| `/admin` selalu "wrong token" | `ADMIN_TOKEN` beda dengan yang diketik / env belum ter-restart | cek env di dashboard, redeploy |
| `/admin` langsung 401 tanpa form | `ADMIN_PASSWORD` terisi, browser minta basic auth | isi username bebas + password itu |
| form words: "network dropped it" | env database kosong/salah | cek `DATABASE_URL`, `DATABASE_AUTH_TOKEN`; lihat log function |
| build gagal: type error | perubahan belum diuji lokal | `npm run build` di laptop, perbaiki, push lagi |
| build gagal: `authToken` drizzle | sudah diperbaiki di repo ini | pastikan pakai `drizzle.config.ts` terbaru |
| entri baru tidak muncul di words | dulu: cache 30 detik + bug 1 entri | sudah diperbaiki; kalau masih, hard refresh |
| gambar hilang | `public/img/*` tidak ter-commit | `git status` → commit file gambar |

---

## 9. rollback

- **vercel**: tab *Deployments* → pilih deploy sebelumnya → **Promote to Production**
- **git**: `git revert <commit> && git push`

database tidak ikut rollback — entri tamu tetap aman di turso.

---

## 10. checklist sekali lihat

```
[ ] npm run build && npm run lint bersih
[ ] .env.local tidak ikut ter-commit
[ ] folder public/img ikut ter-commit (18 file, ~3 MB)
[ ] git push ke github
[ ] import repo di hosting
[ ] 4 env terisi (DATABASE_URL, DATABASE_AUTH_TOKEN, ADMIN_TOKEN, ADMIN_PASSWORD?)
[ ] deploy sukses
[ ] / , /works , /certificates , /works/[slug] terbuka
[ ] /admin minta token, daftar tampil
[ ] kirim entri uji → pending → publish → tampil di words → hide
[ ] /robots.txt memuat Disallow: /admin
[ ] console bersih
```

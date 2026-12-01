import type { CaseStudy } from './cases';

type Patch = {
  kicker?: string;
  title?: [string, string];
  lede?: string;
  primary?: { label: string };
  facts?: [string, string][];
  background?: CaseStudy['background'];
  process?: CaseStudy['process'];
  features?: CaseStudy['features'];
  demo?: CaseStudy['demo'];
};

// the indonesian reading of the four case studies. same structure as lib/cases.ts,
// written rather than translated.
export const casesId: Record<string, Patch> = {
  'scratch-game': {
    kicker: 'proyek 02 — game scratch',
    title: ['Petualangan', 'Tata Surya'],
    lede: 'game edukasi yang bikin tata surya jadi tempat yang bisa kamu jalanin: lima perhentian, satu astronaut, dan satu pertanyaan di tiap planet. dibikin di scratch, blok demi blok, buat pemain yang selama ini cuma kenal planet sebagai daftar hafalan.',
    primary: { label: 'coba demonya' },
    facts: [
      ['tahun', '2026'],
      ['peran', 'desain game + development'],
      ['mesin', 'scratch 3'],
      ['bentuk', '5 perhentian / ~4 menit'],
      ['pemain', 'pelajar pemula'],
      ['status', 'bisa dimainkan di scratch'],
    ],
    background: {
      lead: 'Mempelajari tata surya biasanya dimulai dengan menghafal nama dan fakta tentang planet, padahal untuk benar-benar memahaminya, kita perlu lebih dari sekadar mengingat sebuah daftar.',
      prose: [
        'Mempelajari tata surya biasanya melibatkan hafalan nama planet, fakta-fakta, dan urutannya. Cara ini memang membantu memahami pengetahuan dasar, tetapi terkadang membuat proses belajar terasa monoton dan kurang menarik.',
        'aku ingin mencoba pendekatan yang berbeda, di mana pemain bisa mengenal planet-planet melalui interaksi langsung, bukan hanya membaca informasi. Tujuannya adalah membuat proses belajar terasa lebih seperti sebuah petualangan daripada sekadar pelajaran di kelas.',
        'Dari ide tersebut, lahirlah Petualangan Tata Surya, sebuah game edukasi yang mengajak pemain mengenal tata surya melalui eksplorasi, rasa ingin tahu, dan berbagai interaksi di dalam permainan. Sederhana, tetapi dirancang agar belajar terasa lebih menyenangkan dan mudah diingat.',
      ],
      mini: [
        ['05', 'perhentian'],
        ['01', 'astronaut'],
        ['00', 'lembar kerja'],
      ],
    },
    process: [
      {
        n: '01',
        title: 'peta dulu, di kertas',
        text: 'Sebelum mulai menggunakan Scratch, saya terlebih dahulu merancang konsep permainan di atas kertas. Saya menyusun lima tahapan, pertanyaan yang akan dihadapi pemain, serta informasi yang akan mereka pelajari. Dengan begitu, saya bisa memahami alur permainan secara keseluruhan sebelum mulai mengembangkannya.',
      },
      {
        n: '02',
        title: 'satu loop, diulang lima kali',
        text: 'Saya merancang satu alur permainan yang kemudian diterapkan pada kelima tantangan planet. Setiap tahap memiliki urutan yang sama, mulai dari pengenalan, pertanyaan, jawaban pemain, hingga penjelasan singkat. Struktur yang konsisten membuat permainan lebih mudah dikembangkan sekaligus memberikan pengalaman yang tidak membingungkan bagi pemain.',
      },
      {
        n: '03',
        title: 'build pertama rusak',
        text: 'Versi awal permainan ternyata belum berjalan sesuai harapan. Beberapa skrip masih terus berjalan ketika permainan berpindah ke bagian lain sehingga menimbulkan perilaku yang tidak diinginkan. Saya kemudian merapikan alur logika menggunakan blok broadcast dan wait agar setiap bagian bisa saling terhubung dengan baik dan permainan berjalan lebih teratur.',
      },
      {
        n: '04',
        title: 'sprite, kostum, dan timing',
        text: 'Pengembangan visual dimulai dari karakter utama dan lingkungan permainan. Saya menyiapkan beberapa kostum planet, animasi astronaut, serta latar belakang untuk setiap tahap. Saya juga menyesuaikan waktu gerakan dan transisi agar permainan terasa lebih halus. Tampilan visual dibuat sederhana supaya pemain tetap fokus pada informasi dan interaksi di dalam game.',
      },
      {
        n: '05',
        title: 'dites ke pemain beneran',
        text: 'Setelah fitur utama selesai dibuat, saya mencoba permainan untuk melihat bagaimana pemain berinteraksi dengannya. Saya memperhatikan bagian yang terasa membingungkan, kapan pemain membutuhkan petunjuk, dan bagaimana mereka menghadapi setiap tantangan. Berdasarkan pengamatan tersebut, saya menyederhanakan bagian pengenalan dan menambahkan petunjuk agar permainan lebih mudah dipahami.',
      },
      {
        n: '06',
        title: 'sentuhan terakhir',
        text: 'Tahap terakhir berfokus pada penyempurnaan seluruh bagian permainan. Saya merapikan efek suara, interaksi menu, fitur bermain ulang, dan tampilan akhir. Saya juga memastikan permainan bisa dimulai kembali tanpa harus menjalankan ulang seluruh proyek. Hasilnya adalah sebuah game edukasi yang mengajak pemain menyelesaikan lima tantangan planet dari awal hingga akhir.',
      },
    ],
    features: [
      {
        n: '01',
        title: 'Lima Tantangan Tebak Planet',
        text: 'Lima tantangan tebak planet yang mengajak pemain memilih planet yang tepat dari beberapa pilihan. Setiap jawaban akan memberikan umpan balik dan penjelasan agar pemain bisa belajar selama permainan berlangsung.',
      },
      {
        n: '02',
        title: 'astronaut sebagai pemandu',
        text: 'Seorang astronaut menemani pemain sepanjang perjalanan, memperkenalkan setiap tahap, dan menyampaikan informasi tentang planet melalui dialog animasi serta narasi suara.',
      },
      {
        n: '03',
        title: 'Belajar dari Setiap Jawaban',
        text: 'Setiap planet memiliki pengenalan dan fakta menarik tersendiri. Setelah memilih jawaban, pemain bisa mengenal planet tersebut lebih jauh melalui penjelasan singkat dan narasi suara yang dihasilkan AI.',
      },
      {
        n: '04',
        title: 'Pengalaman Bermain yang Animatif',
        text: 'Visual pixel art, karakter animasi, elemen yang bergerak, dan transisi yang halus membuat permainan terasa lebih hidup. Setiap adegan dirancang agar perjalanan menjelajahi tata surya terasa lebih menarik.',
      },
      {
        n: '05',
        title: 'Musik dan Pengaturan Suara',
        text: 'Musik latar dan narasi suara membuat pengalaman bermain terasa lebih hidup. Pemain dapat mengatur volume musik atau mematikannya tanpa mengganggu narasi suara dari astronaut.',
      },
      {
        n: '06',
        title: 'Petualangan yang Bisa Diulang',
        text: 'Setelah menyelesaikan kelima tantangan, pemain akan mencapai adegan akhir dan bisa memulai kembali perjalanan melalui fitur bermain ulang. Game ini juga menyediakan menu album dan kredit yang dapat diakses dari halaman utama.',
      },
    ],
    demo: {
      kind: 'scratch',
      href: 'https://scratch.mit.edu/projects/1443711173/',
      embed: 'https://scratch.mit.edu/projects/1443711173/embed',
      caption: 'scratch.mit.edu / projects / 1443711173',
      howto: [
        'klik bendera hijau di player di atas — atau buka proyeknya di scratch',
        'klik astronaut buat lanjut cerita',
        'klik planet buat jawab; lima perhentian, sekitar empat menit',
        'layar akhir nyebut urutan planet, jadi kamu bisa cek sendiri',
      ],
      note: 'embed-nya proyek asli yang disajikan scratch, jadi butuh koneksi. kalau lambat atau diblokir, tombol di bawah selalu bisa.',
      cta: 'buka proyek scratch',
    },
  },

  'agency-website-v2': {
    kicker: 'proyek 01 — situs statis',
    title: ['agency', 'website v2'],
    lede: 'versi kedua situs agensi: grid lebih ketat, warna lebih sedikit, dan teks yang berhenti minta maaf. empat halaman dan satu stylesheet, dibuka langsung dari folder — tanpa build.',
    primary: { label: 'buka repository' },
    facts: [
      ['tahun', '2026'],
      ['peran', 'desain + build'],
      ['stack', 'html · css · javascript'],
      ['bentuk', '4 halaman'],
      ['berat', '1 stylesheet, tanpa build'],
      ['status', 'publik di github'],
    ],
    background: {
      lead: 'percobaan pertama situs ini mau bilang semuanya sekaligus. sepuluh warna aksen, kartu di dalam kartu, dan hero yang nggak pernah berhenti gerak.',
      prose: [
        'versi kedua cuma punya satu kolom argumen per halaman. kalau sebuah bagian nggak bisa dijelasin dalam satu kalimat, dia jadi dua bagian — bukan satu bagian yang lebih berisik.',
        'sengaja tanpa framework: empat halaman HTML, satu stylesheet bersama, dan script kecil untuk state navigasi. rilisnya cuma butuh edit, dan memang begitu.',
        'batasan ini berguna buat portofolio yang harus selamat di hosting mana pun — buka foldernya, buka index.html, beres.',
      ],
      mini: [
        ['04', 'halaman'],
        ['01', 'stylesheet'],
        ['00', 'dependensi'],
      ],
    },
    process: [
      {
        n: '01',
        title: 'audit percobaan pertama',
        text: 'aku daftar semua yang berisik: lima warna aksen, tiga typeface, kartu di dalam kartu di dalam kartu. daftar itu jadi brief versi dua.',
      },
      {
        n: '02',
        title: 'satu kolom argumen',
        text: 'tiap halaman jawab satu pertanyaan, berurutan. bagian jadi kalimat dengan judul, dan ukuran judul jadi satu-satunya hierarki yang dibutuhkan.',
      },
      {
        n: '03',
        title: 'grid dulu',
        text: 'grid dua belas kolom dengan dua breakpoint, digambar sebelum halaman ditulis. nggak ada yang boleh di luar grid, itu sebabnya empat halaman rata tanpa component library.',
      },
      {
        n: '04',
        title: 'diet warna',
        text: 'hitam pekat, putih tulang, dan satu warna aksen yang cuma nongol di link dan focus. tiap pasangan dicek kontrasnya dulu sebelum dipakai.',
      },
      {
        n: '05',
        title: 'huruf yang ngatur hierarki',
        text: 'satu keluarga huruf, empat ukuran, jarak antar ukurannya sekitar 1,4×. begitu empat ukuran itu dipasang, keputusan layout berhenti jadi soal selera dan mulai jadi hitungan.',
      },
      {
        n: '06',
        title: 'rilis sebagai file',
        text: 'tanpa bundler, tanpa framework, tanpa build. dicek di 1440, 1024, dan 390, lalu di-commit: yang jalan di lokal persis yang diunduh browser.',
      },
    ],
    features: [
      {
        n: '01',
        title: 'empat halaman, satu sistem',
        text: 'home, work, about, dan contact berbagi satu stylesheet dan satu grid, jadi ubah ukuran judul sekali, kena di semua halaman.',
      },
      {
        n: '02',
        title: 'tanpa build',
        text: 'buka foldernya dan situsnya jalan. nggak ada yang diinstal, nggak ada yang dikompilasi, nggak ada yang harus dijaga lima bulan ke depan.',
      },
      {
        n: '03',
        title: 'dua breakpoint',
        text: 'layout lebar dan layout sempit, plus satu langkah tengah buat tablet. makin sedikit state, makin sedikit tempat desainnya bisa rusak.',
      },
      {
        n: '04',
        title: 'satu warna aksen',
        text: 'warna cuma muncul di link dan focus, jadi halamannya cukup tenang dan karyanya yang jadi bagian berisik.',
      },
      {
        n: '05',
        title: 'focus yang kelihatan',
        text: 'tiap elemen interaktif punya state focus yang selamat dari diet warna — jalur keyboard dites dengan mouse dilepas.',
      },
      {
        n: '06',
        title: 'kebaca di 390',
        text: 'ukuran huruf dan jarak diatur dari layar sempit dulu, jadi layout HP itu layout yang dimaksud, bukan sisa-sisa.',
      },
    ],
    demo: {
      kind: 'links',
      rows: [
        {
          label: 'repository',
          value: 'github.com/Rezkyy-prg/agency-website-v2',
          href: 'https://github.com/Rezkyy-prg/agency-website-v2',
          note: 'empat halaman, stylesheet, dan script navigasi kecil',
          external: true,
        },
        {
          label: 'jalanin di lokal',
          value: 'tanpa instal apa pun',
          href: 'https://github.com/Rezkyy-prg/agency-website-v2',
          note: 'clone, lalu buka index.html di browser',
          external: true,
        },
      ],
      howto: [
        'buka repository dan lihat daftar filenya — empat halaman, satu stylesheet',
        'unduh lalu buka index.html, atau taruh di static host mana pun',
        'ubah ukuran jendela melewati 768px buat lihat layout sempit ambil alih',
      ],
      note: 'nggak ada deployment live buat yang ini: bentuknya file, dan memang mau dibiarkan begitu.',
    },
  },

  'personal-portfolio': {
    kicker: 'proyek 03 — situs pribadi',
    title: ['portofolio', 'pribadi'],
    lede: 'portofolio pribadi buat nunjukin proyek, pencapaian, dan perjalanan belajar lewat tampilan yang interaktif dan berasa editorial. ditulis tangan, tiga file, tanpa framework.',
    primary: { label: 'buka repository' },
    facts: [
      ['tahun', '2026'],
      ['peran', 'frontend development'],
      ['stack', 'html · css · javascript'],
      ['bentuk', 'satu halaman, beberapa bagian'],
      ['huruf', 'satu keluarga mono'],
      ['status', 'publik di github'],
    ],
    background: {
      lead: 'sebelum ini cuma ada daftar link dan satu PDF. dua-duanya nggak bilang apa-apa soal cara kerjanya, dan dua-duanya kelihatan seperti punya semua orang.',
      prose: [
        'targetnya satu halaman yang bisa nampung tiga hal sekaligus: proyeknya, catatan di belakangnya, dan suara yang kedengaran seperti orang, bukan template.',
        'situsnya juga harus ringan di laptop sekolah dengan koneksi lambat. itu langsung bikin framework dan sebagian besar perabot portofolio gugur sebelum baris pertama ditulis.',
        'situs ini versi awal dari yang lagi kamu baca: insting yang sama soal huruf, bagian, dan menahan diri — cuma lebih sedikit aturan dan lebih banyak eksperimen.',
      ],
      mini: [
        ['01', 'halaman'],
        ['03', 'bagian'],
        ['00', 'framework'],
      ],
    },
    process: [
      {
        n: '01',
        title: 'konten dulu, layout belakangan',
        text: 'teksnya ditulis dulu — siapa aku, tiga proyeknya apa, tiap proyek ngapain — baru desainnya ngikutin panjang paragraf, bukan kotak yang diisi belakangan.',
      },
      {
        n: '02',
        title: 'satu halaman, empat perhentian',
        text: 'bagian jadi perhentian, navigasi jadi garis tipis yang terisi sambil kamu baca. nggak ada halaman terpisah yang harus disinkronkan, tanpa router, tanpa library scroll.',
      },
      {
        n: '03',
        title: 'skala huruf, bukan mood board',
        text: 'satu keluarga monospace dan lima ukuran, dipatok biar baris terpanjang tetap muat di layar tersempit. begitu skalanya beres, sisa layout-nya gampang.',
      },
      {
        n: '04',
        title: 'anggaran gerak',
        text: 'reveal saat scroll, hover yang ngisi, satu counter. nggak ada yang beranimasi saat kamu membaca, dan semua yang beranimasi punya versi tanpa gerak.',
      },
      {
        n: '05',
        title: 'pemeriksaan aksesibilitas',
        text: 'label di tiap kontrol, kontras dicek di semua abu, alt text ditulis sebagai deskripsi bukan nama file, dan seluruh halaman dijalani pakai keyboard saja.',
      },
      {
        n: '06',
        title: 'sepuluh persen terakhir',
        text: 'empty state, teks hover, 404 yang benar, favicon, dan timbangan terakhir: semuanya tetap di bawah beberapa ratus kilobyte termasuk gambar.',
      },
    ],
    features: [
      {
        n: '01',
        title: 'bagian sebagai perhentian',
        text: 'satu halaman dengan anchor, jadi pengunjung bisa baca dari atas atau langsung lompat ke karya tanpa loading di antaranya.',
      },
      {
        n: '02',
        title: 'kartu proyek yang bilang sesuatu',
        text: 'tiap kartu bawa peran, tahun, dan stack, jadi grid-nya kebaca seperti indeks, bukan galeri screenshot.',
      },
      {
        n: '03',
        title: 'hierarki lewat huruf',
        text: 'ukuran dan ruang yang bikin struktur. nggak ada shadow kartu, nggak ada gradient, nggak ada yang dipinjam dari component library.',
      },
      {
        n: '04',
        title: 'gerak yang bisa dimatikan',
        text: 'reveal dan hover menghormati prefers-reduced-motion, dan halamannya tetap utuh saat nggak ada yang beranimasi.',
      },
      {
        n: '05',
        title: 'jalur keyboard',
        text: 'state focus di tiap link dan kontrol, skip link, dan urutan tab yang masuk akal dari header sampai tombol kontak.',
      },
      {
        n: '06',
        title: 'cukup ringan buat laptop sekolah',
        text: 'tiga file, tanpa framework, gambar dikompres ke webp sebelum di-commit.',
      },
    ],
    demo: {
      kind: 'links',
      rows: [
        {
          label: 'repository',
          value: 'github.com/Rezkyy-prg/Portfolio',
          href: 'https://github.com/Rezkyy-prg/Portfolio',
          note: 'html, css, dan javascript, ditulis tangan',
          external: true,
        },
        {
          label: 'penerusnya',
          value: 'situs ini',
          href: '/works/this-site',
          note: 'versi yang dibikin ulang, yang lagi kamu baca',
        },
      ],
      howto: [
        'buka repository buat baca markup dan stylesheet-nya',
        'clone lalu buka file html-nya — nggak ada yang perlu diinstal',
        'bandingin sama situs ini buat lihat efek dua tahun batasan',
      ],
      note: 'versi lama sengaja dibiarkan publik: beda antara versi itu dan situs ini justru hal paling berguna di kedua repo.',
    },
  },

  'this-site': {
    kicker: 'proyek 04 — situs ini',
    title: ['situs ini', 'di baliknya'],
    lede: 'portofolio tempat kamu berdiri sekarang: monokrom, siku, dan agak terlalu jujur soal dirinya sendiri. satu halaman menerus, drawer yang menggeser ruangan, dan buku tamu yang nunggu disetujui.',
    primary: { label: 'mulai dari atas' },
    facts: [
      ['tahun', '2026'],
      ['peran', 'desain + build'],
      ['stack', 'next.js · gsap · locomotive'],
      ['data', 'sqlite + drizzle'],
      ['bentuk', '1 halaman / 4 sistem'],
      ['status', 'live'],
    ],
    background: {
      lead: 'portofolio sebelumnya cuma satu halaman. yang ini lebih kayak ruangan yang bisa kamu geser, dan dibikin supaya bilang begitu tanpa hiasan.',
      prose: [
        'empat aturan dipasang sebelum apa pun digambar: cuma monokrom, tanpa sudut membulat, semua huruf kecil, dan tepat satu scroll engine. tiap kali ada keputusan yang mengambang, aturannya yang jawab.',
        'layout-nya pakai shell yang tergeser, bukan overlay modal. buka "karya aku" dan halaman yang kamu injak benar-benar pindah — lebih lambat, lebih gampang diingat daripada panel yang melayang di atas.',
        'semua yang bisa jadi data asli, jadi data asli: kartu github ngambil profil dengan fallback cache, buku tamu disimpan di sqlite lewat drizzle, dan entri baru muncul setelah aku setujui.',
      ],
      mini: [
        ['01', 'scroll engine'],
        ['04', 'sistem'],
        ['156', 'kB muatan awal'],
      ],
    },
    process: [
      {
        n: '01',
        title: 'aturan dulu',
        text: 'monokrom, siku, huruf kecil, satu scroll engine. gsap cuma membaca scroll dan nggak pernah memilikinya, karena dua mesin yang berebut itu penyebab situs seperti ini terasa aneh.',
      },
      {
        n: '02',
        title: 'layout sebagai ruangan',
        text: 'drawer menggeser seluruh shell lewat satu variabel css, bukan menutupinya. halaman bergeser, scroll terkunci, dan saat ditutup kamu balik ke posisi yang sama persis.',
      },
      {
        n: '03',
        title: 'data, bukan mockup',
        text: 'profil github dengan fallback cache, buku tamu di sqlite lewat drizzle, persetujuan admin di balik token, dan seed sengaja dikosongkan biar dindingnya jujur.',
      },
      {
        n: '04',
        title: 'anggaran gerak',
        text: 'reveal jalan di IntersectionObserver, jadi nggak ada yang tetap tersembunyi kalau scroll engine gagal. tiap efek punya frame akhir buat prefers-reduced-motion.',
      },
      {
        n: '05',
        title: 'hal-hal kecil',
        text: 'huruf hero yang nyesuaikan diri ke viewport, foto 9:16 yang bisa digeser pengunjung, dinding sertifikat dengan tombol panah, dan dino yang cuma ada buat yang scroll kelewat jauh.',
      },
      {
        n: '06',
        title: 'ukur dulu, baru rilis',
        text: 'build, lint, dan tiga gerbang screenshot tiap perubahan: tanpa console error, tanpa 404, tanpa scroll horizontal di 390 maupun 1440. situs ini bukan selesai, tapi terukur.',
      },
    ],
    features: [
      {
        n: '01',
        title: 'satu scroll engine',
        text: 'locomotive yang pegang scroll dan gsap yang berlangganan frame. reveal nggak bergantung ke dua-duanya, itu sebabnya halaman tetap kebaca walau javascript setengah rusak.',
      },
      {
        n: '02',
        title: 'drawer yang menggeser',
        text: 'karya aku dan lebih tentang aku menggeser shell, bukan menutupinya. variabel layout yang beranimasi, scroll berhenti, dan halaman balik ke posisi semula.',
      },
      {
        n: '03',
        title: 'buku tamu sungguhan',
        text: 'entri ditulis ke sqlite dengan honeypot dan batas per-ip, lalu diterbitkan dari layar admin. nggak ada yang muncul sebelum aku baca.',
      },
      {
        n: '04',
        title: 'catatan dan studi kasus',
        text: 'enam sertifikat dengan scan-nya, dan satu studi kasus per proyek — halaman ini salah satunya.',
      },
      {
        n: '05',
        title: 'easter egg yang tenang',
        text: 'judul yang bisa di-scramble, kode konami yang membalik situs, dan dino yang bisa dimainkan di paling bawah. nggak ada yang mengganggu.',
      },
      {
        n: '06',
        title: 'batasan yang jujur',
        text: 'tanpa testimoni karangan, tanpa metrik yang dibikin-bikin, dan catatan placeholder dibiarkan kelihatan di tempat yang memang belum selesai.',
      },
    ],
    demo: {
      kind: 'links',
      rows: [
        {
          label: 'sumber',
          value: 'github.com/Rezkyy-prg/Portfolio',
          href: 'https://github.com/Rezkyy-prg/Portfolio',
          external: true,
          note: 'seluruh situs ini — markup, stylesheet, dan datanya',
        },
        {
          label: 'sertifikat',
          value: 'jejak kertas',
          href: '/certificates',
          note: 'enam catatan, lengkap dengan scan dan isinya',
        },
        {
          label: 'buku tamu',
          value: 'tulis sesuatu',
          href: '/#words',
          note: 'ditinjau manual, terbit setelah disetujui',
        },
      ],
      howto: [
        'scroll sekali dari atas buat lihat seluruh halaman sebagai satu ruangan',
        'buka karya aku dari hero dan perhatikan shell-nya bergeser, bukan modal muncul',
        'lalu coba dinding sertifikat pakai tombol panah, dan dino di paling bawah',
      ],
      note: 'studi kasus yang lagi kamu baca ini bagian dari build yang sama: empat proyek, satu template, tanpa design system terpisah buat teks panjang.',
    },
  },
};

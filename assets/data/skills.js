// Tiap skill: [nama, singkatan, 0, 0, [urutan induk di cabang yang sama], terbuka 1/0, deskripsi]
// Level skill yang terbuka diatur di levels.js
const TREE={
 "Frontend": [
  ["HTML", "H", 50, 0, [], 1, "Struktur dasar halaman web."],
  ["CSS", "C", 50, 1, [0], 1, "Mengatur tampilan dan tata letak."],
  ["React", "Re", 18, 2, [1], 1, "Library untuk membangun antarmuka."],
  ["Tailwind CSS", "Tw", 82, 2, [1], 1, "Framework CSS berbasis utility class."],
  ["TypeScript", "TS", 18, 3, [2], 1, "JavaScript dengan sistem tipe."],
  ["Sass", "Sa", 82, 3, [3], 1, "Bahasa tambahan untuk menulis CSS lebih rapi."],
  ["Next.js", "Nx", 18, 4, [4], 0, "Framework berbasis React."],
  ["Vue.js", "Vue", 50, 4, [4], 0, "Framework untuk membangun antarmuka."],
  ["Three.js", "3D", 82, 4, [5], 0, "Library grafis 3D di web."],
  ["Nuxt", "Nu", 50, 5, [7], 0, "Framework berbasis Vue.js."]
 ],
 "PHP": [
  ["PHP", "PHP", 50, 0, [], 1, "Bahasa untuk pemrograman sisi server."],
  ["CodeIgniter", "CI", 18, 1, [0], 1, "Framework PHP yang ringan."],
  ["Laravel", "Lv", 50, 1, [0], 1, "Framework PHP untuk aplikasi web."],
  ["Composer", "Co", 82, 1, [0], 1, "Pengelola dependensi PHP."],
  ["Livewire", "Lw", 18, 2, [2], 1, "Membuat antarmuka dinamis di Laravel."],
  ["Inertia.js", "In", 50, 2, [2], 1, "Menghubungkan backend Laravel dengan frontend modern."],
  ["PHPUnit", "PU", 82, 2, [3], 1, "Alat pengujian kode PHP."],
  ["Filament", "Fi", 18, 3, [4], 1, "Toolkit panel admin untuk Laravel."],
  ["Symfony", "Sf", 82, 3, [0], 1, "Framework PHP."]
 ],
 "Backend": [
  ["Node.js", "No", 18, 0, [], 1, "Menjalankan JavaScript di luar browser."],
  ["Python", "Py", 82, 0, [], 1, "Bahasa serbaguna."],
  ["Express.js", "Ex", 18, 1, [0], 0, "Framework web untuk Node.js."],
  ["Django", "Dj", 50, 1, [1], 0, "Framework web Python yang lengkap."],
  ["FastAPI", "FA", 82, 1, [1], 0, "Framework Python untuk membuat API."],
  ["NestJS", "Ne", 18, 2, [2], 0, "Framework backend Node.js yang terstruktur."],
  ["GraphQL", "GQ", 18, 3, [5], 0, "Bahasa query untuk API."],
  ["Go", "Go", 50, 3, [], 0, "Bahasa yang populer untuk layanan backend."],
  ["Java", "Jv", 82, 3, [], 0, "Bahasa serbaguna berorientasi objek."],
  ["Spring Boot", "SB", 82, 4, [8], 0, "Framework Java untuk aplikasi backend."]
 ],
 "Database": [
  ["MySQL", "My", 18, 0, [], 1, "Database relasional."],
  ["Firebase", "Fb", 82, 0, [], 1, "Platform backend dengan layanan database."],
  ["PostgreSQL", "Pg", 18, 1, [0], 0, "Database relasional dengan fitur lanjutan."],
  ["MongoDB", "Mg", 50, 1, [], 0, "Database berbasis dokumen."],
  ["Supabase", "Sp", 18, 2, [2], 0, "Platform backend berbasis PostgreSQL."],
  ["Redis", "Rd", 50, 2, [3], 0, "Penyimpanan data di memori."],
  ["Prisma", "Pr", 82, 2, [], 0, "ORM untuk TypeScript dan Node.js."]
 ],
 "Mobile": [
  ["React Native", "RN", 18, 0, [], 1, "Membuat aplikasi mobile dengan React."],
  ["Dart", "Da", 50, 0, [], 1, "Bahasa yang dipakai Flutter."],
  ["Kotlin", "Kt", 82, 0, [], 0, "Bahasa yang umum untuk aplikasi Android."],
  ["Expo", "Ep", 18, 1, [0], 0, "Framework dan alat untuk React Native."],
  ["Flutter", "Fl", 50, 1, [1], 1, "Framework aplikasi lintas platform."],
  ["Jetpack Compose", "JC", 82, 1, [2], 0, "Toolkit antarmuka Android."],
  ["Swift", "Sw", 50, 2, [], 0, "Bahasa untuk aplikasi di platform Apple."]
 ],
 "DevOps": [
  ["Git", "Git", 18, 0, [], 1, "Mencatat riwayat perubahan kode."],
  ["Linux", "Lx", 82, 0, [], 0, "Sistem operasi yang umum di server."],
  ["GitHub Actions", "GA", 18, 1, [0], 1, "Otomatisasi pengujian dan deployment."],
  ["Docker", "Dk", 82, 1, [1], 0, "Mengemas aplikasi dalam container."],
  ["Nginx", "Ng", 50, 2, [], 1, "Web server dan reverse proxy."],
  ["Kubernetes", "K8", 82, 2, [3], 0, "Mengelola banyak container."],
  ["AWS", "AWS", 82, 3, [5], 0, "Layanan komputasi cloud."]
 ],
 "AI & Security": [
  ["SQL Lanjutan", "SQL", 18, 0, [], 1, "Query kompleks untuk mengolah data."],
  ["Pandas", "Pd", 50, 0, [], 0, "Library Python untuk mengolah data."],
  ["OWASP Top 10", "OW", 82, 0, [], 0, "Daftar risiko utama keamanan web."],
  ["scikit-learn", "SK", 50, 1, [1], 0, "Library Python untuk machine learning."],
  ["Kriptografi Terapan", "KT", 82, 1, [2], 0, "Memakai kriptografi dengan aman di aplikasi."],
  ["PyTorch", "PT", 50, 2, [3], 0, "Framework untuk deep learning."]
 ],
 "Game": [
  ["Lua", "Lu", 50, 0, [], 1, "Bahasa skrip yang ringan."],
  ["Luau", "Lau", 18, 1, [0], 0, "Bahasa skrip Roblox yang diturunkan dari Lua."],
  ["C#", "C#", 50, 1, [], 0, "Bahasa yang dipakai di Unity."],
  ["C++", "C++", 82, 1, [], 0, "Bahasa yang dipakai di Unreal Engine."],
  ["Unity", "U", 50, 2, [2], 0, "Engine untuk membuat game."],
  ["Unreal Engine", "UE", 82, 2, [3], 0, "Engine untuk membuat game."],
  ["Godot", "Gd", 18, 2, [], 0, "Engine game open source."]
 ],
 "Desain": [
  ["UI/UX Design", "UX", 0, 0, [], 1, "Merancang alur dan tampilan yang nyaman dipakai."],
  ["Figma", "Fg", 0, 0, [0], 1, "Aplikasi untuk desain antarmuka dan prototipe."],
  ["User Research", "UR", 0, 0, [0], 1, "Mempelajari kebutuhan dan perilaku pengguna."],
  ["Design System", "DS", 0, 0, [1], 1, "Kumpulan komponen dan aturan desain yang konsisten."],
  ["Motion UI", "Mo", 0, 0, [1], 1, "Merancang animasi antarmuka."],
  ["Framer", "Fr", 0, 0, [1], 1, "Alat untuk membuat desain dan website interaktif."],
  ["Adobe Illustrator", "Ai", 0, 0, [], 1, "Aplikasi desain vektor untuk membuat logo, ikon, dan ilustrasi."]
 ]
};

const quizData = [
{q:"Apa yang dimaksud dengan citra digital?",a:["Gambar analog","Representasi visual dalam bentuk data digital","Foto lukisan","Citra manual"],c:1},
{q:"Elemen terkecil penyusun citra digital disebut?",a:["Bit","Frame","Pixel","Layer"],c:2},
{q:"Alat akuisisi citra digital adalah?",a:["Printer","Scanner","Speaker","Monitor"],c:1},
{q:"Citra grayscale memiliki rentang nilai?",a:["0–1","0–255","1–100","0–360"],c:1},
{q:"Tujuan utama pengolahan citra digital adalah?",a:["Memperkecil file","Menghapus warna","Meningkatkan kualitas dan informasi","Mengubah format"],c:2},
{q:"Citra RGB terdiri dari warna?",a:["Merah, Hijau, Biru","Merah, Kuning, Biru","Hitam, Putih, Abu","Cyan, Magenta, Yellow"],c:0},
{q:"Proses meningkatkan kontras disebut?",a:["Filtering","Enhancement","Segmentation","Transformasi"],c:1},
{q:"Histogram citra menunjukkan?",a:["Ukuran citra","Distribusi intensitas","Jumlah pixel","Resolusi"],c:1},
{q:"Filtering digunakan untuk?",a:["Menambah noise","Menghilangkan noise","Mengubah ukuran","Menghapus warna"],c:1},
{q:"Contoh filter low-pass adalah?",a:["Median","Edge detection","High-pass","Sharpen"],c:0},
{q:"Segmentasi citra bertujuan untuk?",a:["Menyimpan citra","Membagi citra menjadi objek","Mengubah format","Menghapus noise"],c:1},
{q:"Thresholding termasuk metode?",a:["Filtering","Segmentasi","Transformasi","Ekstraksi"],c:1},
{q:"Transformasi Fourier digunakan pada domain?",a:["Spasial","Frekuensi","Warna","Grayscale"],c:1},
{q:"Citra biner memiliki nilai?",a:["0 dan 255","0 dan 1","0–255","1–100"],c:1},
{q:"Noise salt and pepper berupa?",a:["Garis","Bintik hitam putih","Kabur","Gelombang"],c:1},
{q:"Median filter efektif untuk?",a:["Blur","Salt and pepper","Edge","Warna"],c:1},
{q:"Ekstraksi fitur bertujuan untuk?",a:["Menyimpan citra","Mengambil ciri penting","Menghapus noise","Menambah warna"],c:1},
{q:"Contoh fitur citra adalah?",a:["Ukuran file","Tekstur","Resolusi layar","Format"],c:1},
{q:"Pengenalan pola berkaitan dengan?",a:["Penyimpanan","Klasifikasi objek","Resize","Filtering"],c:1},
{q:"Citra medis digunakan pada?",a:["Fotografi","Kesehatan","Game","Desain grafis"],c:1},
{q:"Contoh citra medis adalah?",a:["X-ray","Wallpaper","Logo","Poster"],c:0},
{q:"Citra satelit digunakan untuk?",a:["Editing foto","Pemantauan bumi","Animasi","Desain UI"],c:1},
{q:"Resolusi citra adalah?",a:["Ukuran file","Jumlah pixel","Format gambar","Warna citra"],c:1},
{q:"Edge detection bertujuan untuk?",a:["Menambah warna","Mendeteksi tepi","Menghaluskan","Resize"],c:1},
{q:"Operator Sobel digunakan untuk?",a:["Filtering","Edge detection","Segmentasi","Noise"],c:1},
{q:"Domain spasial berhubungan dengan?",a:["Frekuensi","Pixel langsung","Warna","Histogram"],c:1},
{q:"Citra warna memiliki channel?",a:["1","2","3","4"],c:2},
{q:"Histogram equalization bertujuan?",a:["Menyamakan ukuran","Meningkatkan kontras","Menghapus noise","Resize"],c:1},
{q:"Format citra lossy adalah?",a:["PNG","BMP","JPEG","TIFF"],c:2},
{q:"Proyek akhir biasanya berupa?",a:["Ujian tulis","Aplikasi pengolahan citra","Presentasi sejarah","Makalah umum"],c:1}
];

let index = 0;
let score = 0;
let time = 90 * 60;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const timer = document.getElementById("timer");

function loadQuestion() {
    const q = quizData[index];
    question.innerText = `${index + 1}. ${q.q}`;
    answers.innerHTML = "";
    const labels = ["A", "B", "C", "D"];
    q.a.forEach((ans, i) => {
        const btn = document.createElement("button");
        btn.innerText = `${labels[i]}. ${ans}`;
        btn.onclick = () => checkAnswer(i);
        answers.appendChild(btn);
    });
}

function checkAnswer(i) {
    if (i === quizData[index].c) score++;
    nextQuestion();
}

function nextQuestion() {
    index++;
    if (index < quizData.length) loadQuestion();
    else finishQuiz();
}

function finishQuiz() {
    document.getElementById("quiz-box").style.display = "none";
    document.getElementById("result").classList.remove("hidden");

    const percentage = Math.round((score / quizData.length) * 100);
    document.getElementById("scoreText").innerText =
        `Skor: ${score} dari ${quizData.length}`;
    document.getElementById("percentageText").innerText =
        `Nilai: ${percentage}%`;
}

setInterval(() => {
    if (time <= 0) finishQuiz();
    let m = Math.floor(time / 60);
    let s = time % 60;
    timer.innerText = `${m}:${s < 10 ? "0" : ""}${s}`;
    time--;
}, 1000);

loadQuestion();
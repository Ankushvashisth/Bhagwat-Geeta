const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    })
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    })
}
document.querySelector('.menu-icon').addEventListener('click', function() {
    document.querySelector('.navbar').classList.toggle('open');
});



    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
            }
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    setInterval(nextSlide, 5000); // Change slide every 5 seconds
    const videos = document.querySelectorAll('.video-slider video');
let currentVideo = 0;

function showVideo(index) {
    videos.forEach((video, i) => {
        video.classList.remove('active');
        if (i === index) {
            video.classList.add('active');
        }
    });
}

document.getElementById('prev-video').addEventListener('click', function() {
    currentVideo = (currentVideo === 0) ? videos.length - 1 : currentVideo - 1;
    showVideo(currentVideo);
});

document.getElementById('next-video').addEventListener('click', function() {
    currentVideo = (currentVideo + 1) % videos.length;
    showVideo(currentVideo);
});






























document.getElementById('languageSelect').addEventListener('change', function() {
    var selectedValue = this.value;
    if (selectedValue) {
        window.location.href = selectedValue; // Redirects to the selected HTML file
    }
});
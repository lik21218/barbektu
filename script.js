
document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('bg-audio');
const audioBtn = document.getElementById('audio-btn');

audioBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        audioBtn.classList.add('playing');
        audioBtn.querySelector('span').textContent = 'SOUND: ON';
    } else {
        audio.pause();
        audioBtn.classList.remove('playing');
        audioBtn.querySelector('span').textContent = 'SOUND: OFF';
    }
});

// Автозапуск после первого взаимодействия с сайтом (правила браузеров)
document.addEventListener('click', () => {
    if (audio.paused) {
        audio.play().catch(e => console.log("Ждем взаимодействия пользователя"));
    }
}, { once: true });
    console.log('DOM полностью загружен и разобран');
});











$(document).ready(function () {
    // ===== ДАННЫЕ ДЛЯ СЧЁТЧИКА =====
    var totalSlides = $('.slider-images .slick-slide').length;
    $('#totalSlides').text(totalSlides);

    // ===== ИНИЦИАЛИЗАЦИЯ СЛАЙДЕРОВ =====
    var $imageSlider = $('.slider-images');
    var $textSlider = $('.slider-text');

    $imageSlider.slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: true,
        fade: true,
        autoplay: true,
        autoplaySpeed: 4000,
        pauseOnHover: true,
        speed: 600,
        asNavFor: '.slider-text', // Связываем с текстовым
        responsive: [
            {
                breakpoint: 480,
                settings: {
                    dots: true,
                    arrows: false
                }
            }
        ]
    });

    $textSlider.slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        fade: true,
        speed: 600,
        asNavFor: '.slider-images', // Связываем с картинками
        responsive: [
            {
                breakpoint: 480,
                settings: {
                    arrows: false
                }
            }
        ]
    });

    // ===== ОБНОВЛЕНИЕ СЧЁТЧИКА ПРИ ПЕРЕКЛЮЧЕНИИ =====
    $imageSlider.on('afterChange', function(event, slick, currentSlide) {
        $('#currentSlide').text(currentSlide + 1);
    });

    // ===== СИНХРОНИЗАЦИЯ КНОПОК (для надёжности) =====
    // Стрелки и так работают через asNavFor, но на всякий случай
    $('.slider-images .slick-prev').on('click', function() {
        $textSlider.slick('slickPrev');
    });

    $('.slider-images .slick-next').on('click', function() {
        $textSlider.slick('slickNext');
    });

    // ===== ПАУЗА ПРИ НАВЕДЕНИИ НА ТЕКСТ =====
    $textSlider.on('mouseenter', function() {
        $imageSlider.slick('slickPause');
    });

    $textSlider.on('mouseleave', function() {
        $imageSlider.slick('slickPlay');
    });

    // ===== ПАУЗА ПРИ НАВЕДЕНИИ НА КАРТИНКУ =====
    $imageSlider.on('mouseenter', function() {
        $imageSlider.slick('slickPause');
    });

    $imageSlider.on('mouseleave', function() {
        $imageSlider.slick('slickPlay');
    });

    // ===== ПЕРВОНАЧАЛЬНЫЙ СЧЁТЧИК =====
    $('#currentSlide').text(1);
});
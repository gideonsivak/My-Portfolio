// ==========================================================
// டாப் நேவிகேஷன் பார் ஆரம்பம் ==================================
// ==========================================================

document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function () {
        // பயனர் 50 பிக்சலுக்கு மேல் ஸ்க்ரோல் செய்தால் நேவிகேஷன் பாருக்கு பேக்ரவுண்ட் மாறும்
        if (window.scrollY > 50) {
            navbar.classList.add('bg-dark', 'shadow', 'py-2');
            navbar.classList.remove('bg-transparent', 'py-4');
        } else {
            navbar.classList.add('bg-transparent', 'py-4');
            navbar.classList.remove('bg-dark', 'shadow', 'py-2');
        }
    });
});

// ==========================================================
// டாப் நேவிகேஷன் பார் முடிவு ====================================
// ==========================================================


// פונקציה לפתיחת/סגירת הטופס
function toggleForm() {
    const form = document.getElementById('vulnerabilityForm');
    const banner = document.getElementById('floating-redlink');
    var overlay = document.getElementById("vulnerabilityOverlay");
    
    // להחביא את המודעה ולהציג את הטופס
    if (form.style.display === 'none' || form.style.display === '') {
        form.style.display = 'block';
        overlay.style.display = "block";

                // רק אם המסך רחב מ-768px להחביא את המודעה
                if (window.innerWidth > 768) {
                    banner.style.display = 'none';
                }
    } else {
        form.style.display = 'none';
        overlay.style.display = "none";

                // רק אם המסך רחב מ-768px להחזיר את המודעה
                if (window.innerWidth > 768) {
                    banner.style.display = 'flex';
                }
    }
}

// הצגת המודעה בברירת מחדל
document.getElementById('vulnerabilityForm').style.display = 'none'; // הטופס מוסתר ברירת מחדל

// בודקים שינויי גודל מסך (בשביל מעבר בין מצבים של המודעת דיווח חולשה)
window.addEventListener('resize', () => {
    const banner = document.getElementById('floating-redlink');
    const mobileAd = document.querySelector('.mobile-redcard');

    if (window.innerWidth > 768) {
        banner.style.display = 'block';
        mobileAd.style.display = 'none';
    } else {
        banner.style.display = 'none';
        mobileAd.style.display = 'grid';
    }
});

$(document).ready(function () {
    const wrapper = $('.videos-wrapper');
    const scrollAmount = wrapper.find('.video-item').outerWidth(true);
    let currentPosition = 0;

    $('.scroll-left').click(function () {
        const maxScroll = wrapper[0].scrollWidth - wrapper.width();
        currentPosition = Math.min(currentPosition + scrollAmount, maxScroll);
        wrapper.css('transform', `translateX(${currentPosition}px)`);
    });

    $('.scroll-right').click(function () {
        currentPosition = Math.max(currentPosition - scrollAmount, 0);
        wrapper.css('transform', `translateX(${currentPosition}px)`);
    });

});
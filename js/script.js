document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const menuIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuIcon.classList.toggle('fa-bars');
        menuIcon.classList.toggle('fa-xmark');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.classList.add('fa-bars');
            menuIcon.classList.remove('fa-xmark');
        });
    });

    // 3. Service filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            serviceCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 4. Booking Modal
    const bookingModal = document.getElementById('bookingModal');
    const openModalBtns = document.querySelectorAll('.open-modal');
    const closeModalBtn = document.getElementById('closeModal');

    const bDate = document.getElementById('bDate');
    const today = new Date().toISOString().split('T')[0];
    bDate.setAttribute('min', today);
    bDate.value = today;

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            bookingModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeModal = () => {
        bookingModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeModalBtn.addEventListener('click', closeModal);
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) closeModal();
    });

    // 5. WhatsApp Booking Submit
    const bookingForm = document.getElementById('bookingForm');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('bName').value.trim();
        const phone = document.getElementById('bPhone').value.trim();
        const service = document.getElementById('bService').value;
        const stylist = document.getElementById('bStylist').value;
        const date = document.getElementById('bDate').value;
        const time = document.getElementById('bTime').value;

        // Kendi WhatsApp numaranızı buraya yazın (90 ile başlayarak)
        const whatsappNumber = '905559876543';

        const message = `Merhaba, yeni bir randevu talebim var:%0A%0A` +
            `👩 *Ad Soyad:* ${name}%0A` +
            `📞 *Telefon:* ${phone}%0A` +
            `✨ *Hizmet:* ${service}%0A` +
            `💇‍♀️ *Uzman:* ${stylist}%0A` +
            `📅 *Tarih:* ${date}%0A` +
            `⏰ *Saat:* ${time}`;

        window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
        closeModal();
        showToast('Randevu talebiniz WhatsApp için hazırlandı!');
        bookingForm.reset();
        bDate.value = today;
    });

    // 6. Contact Form Submit
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Mesajınız başarıyla alındı! En kısa sürede dönüş yapılacaktır.');
        contactForm.reset();
    });

    // 7. Toast helper
    const toast = document.getElementById('toast');
    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }
});

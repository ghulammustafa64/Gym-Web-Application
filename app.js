 const burger = document.querySelector('.burger');
        const navLinks = document.querySelector('.nav-links');

        burger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            burger.classList.toggle('toggle');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });

        const slider = document.getElementById('compare-slider');
        const afterImg = document.getElementById('after-img');

        slider.addEventListener('input', (e) => {
            const val = e.target.value;
            afterImg.style.width = `${val}%`;
        });

        const track = document.querySelector('.testimonial-track');
        let index = 0;

        function autoSlide() {
            index++;
            if (index > 1) index = 0;
            track.style.transform = `translateX(-${index * 100}%)`;
        }
        setInterval(autoSlide, 5000);

        const modal = document.getElementById('join-modal');
        const joinBtns = document.querySelectorAll('.btn-join');
        const closeBtn = document.querySelector('.close-modal');

        joinBtns.forEach(btn => {
            btn.onclick = () => modal.style.display = 'flex';
        });

        closeBtn.onclick = () => modal.style.display = 'none';

        window.onclick = (e) => {
            if (e.target == modal) modal.style.display = 'none';
        };

        const faders = document.querySelectorAll('section');
        const appearOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };

        const appearOnScroll = new IntersectionObserver((entries, appearOnScroll) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                appearOnScroll.unobserve(entry.target);
            });
        }, appearOptions);

        faders.forEach(fader => {
            fader.style.opacity = '0';
            fader.style.transform = 'translateY(30px)';
            fader.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
            appearOnScroll.observe(fader);
        });
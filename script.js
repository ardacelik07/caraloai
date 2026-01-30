// ============================================
// AYŞE AI - Landing Page Scripts
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && mobileNav) {
        const openMenu = () => {
            mobileNav.classList.add('active');
            mobileMenuBtn.classList.add('active');
            document.body.classList.add('menu-open');
            document.documentElement.style.overflow = 'hidden';
            document.body.style.overflow = 'hidden';
        };
        const closeMenu = () => {
            mobileNav.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            document.body.classList.remove('menu-open');
            document.documentElement.style.overflow = '';
            document.body.style.overflow = '';
        };
        mobileMenuBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (mobileNav.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
        mobileNav.addEventListener('click', (e) => {
            if (e.target === mobileNav) {
                closeMenu();
            }
        });
    }

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                if (mobileNav && mobileMenuBtn) {
                    mobileNav.classList.remove('active');
                    mobileMenuBtn.classList.remove('active');
                    document.body.classList.remove('menu-open');
                    document.documentElement.style.overflow = '';
                    document.body.style.overflow = '';
                }
            }
        });
    });

    // Navbar Background on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.8)';
        }
    });

    // Animate Elements on Scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    document.querySelectorAll('.feature-card, .step, .pricing-card, .section-header').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add animate-in class styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Call Timer Animation
    const callTimer = document.querySelector('.call-timer');
    if (callTimer) {
        let seconds = 154; // Starting at 02:34
        setInterval(() => {
            seconds++;
            const mins = Math.floor(seconds / 60);
            const secs = seconds % 60;
            callTimer.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }, 1000);
    }

    // Typing Effect for Call Transcript
    const messages = document.querySelectorAll('.call-transcript .message');
    messages.forEach((msg, index) => {
        msg.style.opacity = '0';
        msg.style.animation = `fadeIn 0.5s ease ${index * 2}s forwards`;
    });

    // Counter Animation for Stats
    const animateValue = (element, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            
            if (element.textContent.includes('%')) {
                element.textContent = `%${value}`;
            } else if (element.textContent.includes('/')) {
                element.textContent = element.textContent;
            } else {
                element.textContent = value;
            }
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };

    // Observe stats section
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const text = stat.textContent;
                    if (text.includes('%')) {
                        const num = parseInt(text.replace('%', ''));
                        animateValue(stat, 0, num, 2000);
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        statsObserver.observe(heroStats);
    }

    // Form Submission
    const ctaForm = document.querySelector('.cta-form');
    if (ctaForm) {
        ctaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(ctaForm);
            const data = Object.fromEntries(formData);
            
            // Show success message
            const btn = ctaForm.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = '✓ Talebiniz Alındı!';
            btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            
            // Reset form
            ctaForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
            }, 3000);
        });
    }

    // Parallax Effect for Hero
    window.addEventListener('scroll', () => {
        const heroVisual = document.querySelector('.hero-visual');
        const scrolled = window.pageYOffset;
        
        if (heroVisual && scrolled < window.innerHeight) {
            heroVisual.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    });

    // Floating Cards Animation Enhancement
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-15px) scale(1.05)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // Demo Booking Modal
    const demoModal = document.getElementById('demo-modal');
    const demoRequestBtn = document.getElementById('demo-request-btn');
    const demoRequestBtnMobile = document.getElementById('demo-request-btn-mobile');
    const heroDemoBtn = document.getElementById('hero-demo-btn');
    const demoModalClose = document.querySelector('.demo-modal-close');
    const demoModalOverlay = document.querySelector('.demo-modal-overlay');
    
    const openDemoModal = () => {
        if (demoModal) {
            demoModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            initCalendar();
        }
    };
    
    const closeDemoModal = () => {
        if (demoModal) {
            demoModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };
    
    if (demoRequestBtn) {
        demoRequestBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openDemoModal();
        });
    }
    
    if (demoRequestBtnMobile) {
        demoRequestBtnMobile.addEventListener('click', (e) => {
            e.preventDefault();
            closeDemoModal(); // Close mobile menu first
            setTimeout(() => openDemoModal(), 300);
        });
    }
    
    if (heroDemoBtn) {
        heroDemoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openDemoModal();
        });
    }
    
    if (demoModalClose) {
        demoModalClose.addEventListener('click', closeDemoModal);
    }
    
    if (demoModalOverlay) {
        demoModalOverlay.addEventListener('click', closeDemoModal);
    }
    
    // Calendar functionality
    let currentDate = new Date();
    let selectedDate = null;
    let selectedTime = null;
    let timeFormat = '24'; // 12 or 24
    
    const monthNames = [
        'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
        'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ];
    
    const dayNames = ['PAZ', 'PZT', 'SAL', 'ÇAR', 'PER', 'CUM', 'CMT'];
    
    const initCalendar = () => {
        renderCalendar();
        setupTimeFormatToggle();
        setupFormSubmission();
    };
    
    const renderCalendar = () => {
        const calendarDays = document.getElementById('calendar-days');
        const monthYear = document.getElementById('calendar-month-year');
        
        if (!calendarDays || !monthYear) return;
        
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        
        monthYear.textContent = `${monthNames[month]} ${year}`;
        
        // Get first day of month and number of days
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        calendarDays.innerHTML = '';
        
        // Previous month's days
        const prevMonthDays = new Date(year, month, 0).getDate();
        for (let i = firstDay - 1; i >= 0; i--) {
            const day = prevMonthDays - i;
            const date = new Date(year, month - 1, day);
            const dayEl = createDayElement(date, true);
            calendarDays.appendChild(dayEl);
        }
        
        // Current month's days
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const isPast = date < today;
            const isToday = date.getTime() === today.getTime();
            const dayEl = createDayElement(date, false, isPast, isToday);
            calendarDays.appendChild(dayEl);
        }
        
        // Next month's days to fill the grid
        const totalCells = calendarDays.children.length;
        const remainingCells = 42 - totalCells; // 6 rows * 7 days
        for (let day = 1; day <= remainingCells; day++) {
            const date = new Date(year, month + 1, day);
            const dayEl = createDayElement(date, true);
            calendarDays.appendChild(dayEl);
        }
    };
    
    const createDayElement = (date, isOtherMonth, isPast = false, isToday = false) => {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';
        dayEl.textContent = date.getDate();
        
        if (isOtherMonth) {
            dayEl.classList.add('disabled');
        } else if (isPast) {
            dayEl.classList.add('disabled');
        } else {
            if (isToday) {
                dayEl.classList.add('today');
            }
            
            dayEl.addEventListener('click', () => {
                // Remove previous selection
                document.querySelectorAll('.calendar-day.selected').forEach(el => {
                    el.classList.remove('selected');
                });
                
                dayEl.classList.add('selected');
                selectedDate = new Date(date);
                updateSelectedDateInfo();
                renderTimeSlots();
            });
        }
        
        return dayEl;
    };
    
    const updateSelectedDateInfo = () => {
        const selectedDateInfo = document.getElementById('selected-date-info');
        const selectedDateText = document.getElementById('selected-date-text');
        
        if (!selectedDateInfo || !selectedDateText) return;
        
        if (selectedDate) {
            const dayName = dayNames[selectedDate.getDay()];
            const day = selectedDate.getDate();
            selectedDateText.textContent = `${dayName} ${day}`;
            
            // Update demo details
            const demoDetails = document.getElementById('demo-details');
            if (demoDetails) {
                const dateStr = `${day} ${monthNames[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;
                const dayNameFull = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'][selectedDate.getDay()];
                
                // Update date in demo details if needed
                const dateItem = demoDetails.querySelector('.demo-detail-item:first-child');
                if (dateItem) {
                    dateItem.innerHTML = `<span class="demo-detail-icon">🗓️</span><span>${dateStr} ${dayNameFull}</span>`;
                }
            }
        } else {
            selectedDateText.textContent = 'Tarih seçin';
        }
    };
    
    const renderTimeSlots = () => {
        const timeSlots = document.getElementById('time-slots');
        if (!timeSlots) return;
        
        if (!selectedDate) {
            timeSlots.innerHTML = '<p class="no-date-selected">Lütfen önce bir tarih seçin</p>';
            return;
        }
        
        // Generate time slots (every 30 minutes from 09:00 to 22:00)
        const slots = [];
        for (let hour = 9; hour <= 22; hour++) {
            slots.push(`${hour.toString().padStart(2, '0')}:00`);
            if (hour < 22) {
                slots.push(`${hour.toString().padStart(2, '0')}:30`);
            }
        }
        
        timeSlots.innerHTML = '';
        slots.forEach(time => {
            const slotEl = document.createElement('div');
            slotEl.className = 'time-slot';
            slotEl.textContent = formatTime(time);
            slotEl.dataset.time = time;
            
            slotEl.addEventListener('click', () => {
                document.querySelectorAll('.time-slot.selected').forEach(el => {
                    el.classList.remove('selected');
                });
                slotEl.classList.add('selected');
                selectedTime = time;
                showForm();
            });
            
            timeSlots.appendChild(slotEl);
        });
    };
    
    const formatTime = (time24) => {
        if (timeFormat === '12') {
            const [hours, minutes] = time24.split(':');
            const hour = parseInt(hours);
            const ampm = hour >= 12 ? 'PM' : 'AM';
            const hour12 = hour % 12 || 12;
            return `${hour12}:${minutes} ${ampm}`;
        }
        return time24;
    };
    
    const setupTimeFormatToggle = () => {
        const toggleBtns = document.querySelectorAll('.time-toggle-btn');
        toggleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                toggleBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                timeFormat = btn.dataset.format;
                renderTimeSlots();
            });
        });
    };
    
    const showForm = () => {
        const form = document.getElementById('demo-form');
        if (form && selectedDate && selectedTime) {
            form.style.display = 'flex';
            
            // Update form with selected date/time
            const dateItem = document.querySelector('#demo-details .demo-detail-item:first-child');
            if (dateItem && selectedDate) {
                const day = selectedDate.getDate();
                const month = monthNames[selectedDate.getMonth()];
                const year = selectedDate.getFullYear();
                const dayNameFull = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'][selectedDate.getDay()];
                const timeStr = formatTime(selectedTime);
                dateItem.innerHTML = `<span class="demo-detail-icon">🗓️</span><span>${day} ${month} ${year} ${dayNameFull}</span><br><span style="margin-left: 32px;">${timeStr}-${add30Minutes(selectedTime)}</span>`;
            }
        }
    };
    
    const add30Minutes = (time) => {
        const [hours, minutes] = time.split(':').map(Number);
        let newHours = hours;
        let newMinutes = minutes + 30;
        if (newMinutes >= 60) {
            newMinutes -= 60;
            newHours += 1;
        }
        return formatTime(`${newHours.toString().padStart(2, '0')}:${newMinutes.toString().padStart(2, '0')}`);
    };
    
    const setupFormSubmission = () => {
        const form = document.getElementById('demo-form');
        const btnBack = document.getElementById('btn-back');
        const btnConfirm = document.getElementById('btn-confirm');
        
        if (btnBack) {
            btnBack.addEventListener('click', () => {
                selectedTime = null;
                document.querySelectorAll('.time-slot.selected').forEach(el => {
                    el.classList.remove('selected');
                });
                if (form) {
                    form.style.display = 'none';
                }
            });
        }
        
        if (btnConfirm && form) {
            btnConfirm.addEventListener('click', (e) => {
                e.preventDefault();
                
                const name = document.getElementById('demo-name').value;
                const email = document.getElementById('demo-email').value;
                const teamSize = document.getElementById('demo-team-size').value;
                
                if (!name || !email || !teamSize) {
                    alert('Lütfen tüm alanları doldurun.');
                    return;
                }
                
                // Here you would typically send the data to your backend
                console.log('Demo Request:', {
                    name,
                    email,
                    teamSize,
                    date: selectedDate,
                    time: selectedTime
                });
                
                // Show success message
                btnConfirm.textContent = '✓ Talebiniz Alındı!';
                btnConfirm.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                
                // Reset form after 2 seconds
                setTimeout(() => {
                    form.reset();
                    form.style.display = 'none';
                    selectedDate = null;
                    selectedTime = null;
                    document.querySelectorAll('.calendar-day.selected').forEach(el => {
                        el.classList.remove('selected');
                    });
                    document.querySelectorAll('.time-slot.selected').forEach(el => {
                        el.classList.remove('selected');
                    });
                    updateSelectedDateInfo();
                    renderTimeSlots();
                    closeDemoModal();
                    
                    // Reset button
                    setTimeout(() => {
                        btnConfirm.textContent = 'Onayla';
                        btnConfirm.style.background = '';
                    }, 100);
                }, 2000);
            });
        }
    };
    
    // Calendar navigation
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar();
        });
    }
    
    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar();
        });
    }

    console.log('🤖 Ayşe AI Landing Page Loaded Successfully!');
});

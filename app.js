/* KOCO CAFE INTERACTIVE JS */

document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initScrollActiveLinks();
    initCityTabs();
    initInstagramPromo();
    initMenuFilter();
    initReservationForm();
});

/* 1. MOBILE NAVIGATION TOGGLE */
function initMobileNav() {
    const toggleBtn = document.getElementById('mobile_menu_toggle');
    const navbar = document.getElementById('navbar_menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (toggleBtn && navbar) {
        toggleBtn.addEventListener('click', () => {
            navbar.classList.toggle('mobile-active');
            toggleBtn.classList.toggle('active');
            
            // Toggle hamburger bars morphing
            const bars = toggleBtn.querySelectorAll('.bar');
            if (toggleBtn.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close menu when clicking any nav link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('mobile-active');
                toggleBtn.classList.remove('active');
                const bars = toggleBtn.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            });
        });
    }
}

/* 2. ACTIVE NAVIGATION LINKS ON SCROLL */
function initScrollActiveLinks() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 100; // Offset for sticky header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });

        // Glass navbar compression on scroll
        const header = document.getElementById('main_header');
        if (header) {
            if (window.scrollY > 50) {
                header.style.padding = '10px 0';
            } else {
                header.style.padding = '16px 0';
            }
        }
    });
}

/* 3. MULTI-CITY SHOWCASE TABS */
function initCityTabs() {
    const tabButtons = document.querySelectorAll('.city-tab-btn');
    const cityPanels = document.querySelectorAll('.city-content-wrapper');
    const bookingCitySelect = document.getElementById('booking_city');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedCity = button.getAttribute('data-city');

            // 1. Update active tab button style
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // 2. Transition active description panel
            cityPanels.forEach(panel => {
                panel.style.display = 'none';
                panel.classList.remove('active');
            });
            const activePanel = document.getElementById(`content_${selectedCity}`);
            if (activePanel) {
                activePanel.style.display = 'block';
                setTimeout(() => {
                    activePanel.classList.add('active');
                }, 10);
            }

            // 3. Synchronize Location dropdown in reservation form
            if (bookingCitySelect) {
                bookingCitySelect.value = selectedCity;
                // Trigger change event to update form states
                bookingCitySelect.dispatchEvent(new Event('change'));
            }
        });
    });

    // Handle form location select change syncing back to tabs
    if (bookingCitySelect) {
        bookingCitySelect.addEventListener('change', (e) => {
            const selectedCity = e.target.value;
            const correspondingTab = document.getElementById(`tab_${selectedCity}`);
            if (correspondingTab && !correspondingTab.classList.contains('active')) {
                // Trigger click on corresponding tab without infinite loops
                tabButtons.forEach(btn => btn.classList.remove('active'));
                correspondingTab.classList.add('active');

                cityPanels.forEach(panel => {
                    panel.style.display = 'none';
                    panel.classList.remove('active');
                });
                const activePanel = document.getElementById(`content_${selectedCity}`);
                if (activePanel) {
                    activePanel.style.display = 'block';
                    setTimeout(() => activePanel.classList.add('active'), 10);
                }
            }

            // Adjust form UI based on selection (e.g. hide date/time for launch list)
            const timeRow = document.getElementById('booking_time_row');
            const submitBtn = document.getElementById('booking_submit_btn');
            
            if (selectedCity === 'gurugram' || selectedCity === 'delhi') {
                if (timeRow) timeRow.style.display = 'none';
                if (submitBtn) submitBtn.textContent = `Join ${selectedCity.charAt(0).toUpperCase() + selectedCity.slice(1)} VIP Waitlist`;
                // Disable date/time required fields
                document.getElementById('booking_date').required = false;
                document.getElementById('booking_time').required = false;
            } else {
                if (timeRow) timeRow.style.display = 'grid';
                if (submitBtn) submitBtn.textContent = 'Confirm Table Reservation';
                document.getElementById('booking_date').required = true;
                document.getElementById('booking_time').required = true;
            }
        });
    }

    // 4. Handle Gurugram and Delhi launch waitlist signup forms
    const forms = ['gurugram', 'delhi'];
    forms.forEach(city => {
        const form = document.getElementById(`form_${city}_launch`);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const signupBox = document.getElementById(`${city}_signup_box`);
                const successMsg = document.getElementById(`${city}_launch_success`);
                
                if (signupBox && successMsg) {
                    form.style.display = 'none';
                    successMsg.style.display = 'block';
                    successMsg.style.animation = 'fadeIn 0.4s ease forwards';
                }
            });
        }
    });
}

/* 4. INSTAGRAM 10% DISCOUNT PROMOTION */
function initInstagramPromo() {
    const modalBackdrop = document.getElementById('promo_modal_backdrop');
    const claimBtn = document.getElementById('claim_promo_btn');
    const headerPromoBtn = document.getElementById('header_promo_btn');
    const closeBtn = document.getElementById('modal_close_btn');
    const fileInput = document.getElementById('story_screenshot_upload');
    const filenameText = document.getElementById('upload_filename_text');
    const verifyBtn = document.getElementById('modal_verify_action_btn');
    
    // Checkboxes
    const followCheck = document.getElementById('check_follow_koco');
    const storyCheck = document.getElementById('check_story_koco');
    const errorMsg = document.getElementById('verification_error_msg');
    
    // Steps
    const step1 = document.getElementById('modal_step_1');
    const step2 = document.getElementById('modal_step_2');
    const couponUser = document.getElementById('coupon_user_handle');
    const finishBtn = document.getElementById('modal_close_finish_btn');

    // Open Modal
    const openModal = () => {
        if (modalBackdrop) {
            modalBackdrop.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Lock body scroll
            // Reset modal states
            if (step1 && step2) {
                step1.style.display = 'block';
                step2.style.display = 'none';
            }
            if (errorMsg) errorMsg.style.display = 'none';
        }
    };

    if (claimBtn) claimBtn.addEventListener('click', openModal);
    if (headerPromoBtn) headerPromoBtn.addEventListener('click', openModal);

    // Close Modal
    const closeModal = () => {
        if (modalBackdrop) {
            modalBackdrop.style.display = 'none';
            document.body.style.overflow = 'auto'; // Unlock body scroll
        }
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (finishBtn) finishBtn.addEventListener('click', closeModal);
    
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeModal();
        });
    }

    // Story Screenshot Upload name display
    if (fileInput && filenameText) {
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                filenameText.textContent = `✓ Selected: ${e.target.files[0].name}`;
                filenameText.style.color = '#2ecc71';
            } else {
                filenameText.textContent = 'No file chosen';
                filenameText.style.color = 'var(--text-gray)';
            }
        });
    }

    // Action Verification
    if (verifyBtn) {
        verifyBtn.addEventListener('click', () => {
            const handle = document.getElementById('insta_handle_input').value.trim();
            
            // Check validation
            if (!handle) {
                showError('Please enter your Instagram username.');
                return;
            }
            if (!followCheck.checked) {
                showError('Please confirm you followed @koco_.cafe.');
                return;
            }
            if (!storyCheck.checked) {
                showError('Please confirm you posted a story.');
                return;
            }

            // Successfully Verified
            verifyBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Verifying...';
            verifyBtn.disabled = true;

            setTimeout(() => {
                verifyBtn.innerHTML = 'Verify & Generate Discount';
                verifyBtn.disabled = false;
                
                // Switch steps
                if (step1 && step2) {
                    step1.style.display = 'none';
                    step2.style.display = 'block';
                    step2.style.animation = 'fadeIn 0.5s ease forwards';
                }
                
                // Display username on the coupon ticket
                if (couponUser) {
                    couponUser.textContent = handle.startsWith('@') ? handle : `@${handle}`;
                }
            }, 1200); // Small delay to feel authentic
        });
    }

    function showError(message) {
        if (errorMsg) {
            errorMsg.textContent = message;
            errorMsg.style.display = 'block';
            errorMsg.style.animation = 'fadeIn 0.3s ease forwards';
        }
    }
}

/* 5. GOURMET MENU FILTER */
function initMenuFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-filter');

            // 1. Update filter tab button active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // 2. Hide / Show cards with animations
            menuCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95) translateY(10px)';
                
                setTimeout(() => {
                    if (category === 'all' || cardCategory === category) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) translateY(0)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });
}

/* 6. RESERVATION FORM */
function initReservationForm() {
    const form = document.getElementById('table_reservation_form');
    const successState = document.getElementById('booking_success_state');
    const newBookingBtn = document.getElementById('new_booking_btn');
    const submitBtn = document.getElementById('booking_submit_btn');

    if (form && successState) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Fetch inputs
            const city = document.getElementById('booking_city').value;
            const name = document.getElementById('booking_name').value;
            const phone = document.getElementById('booking_phone').value;
            const date = document.getElementById('booking_date').value;
            const time = document.getElementById('booking_time').value;
            const guests = document.getElementById('booking_guests').value;
            const zone = document.getElementById('booking_zone').value;

            // Submit loading spinner
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing Request...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Restore button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;

                // Handle expansion waitlists
                if (city === 'gurugram' || city === 'delhi') {
                    // Inject custom thank you for expansion signup
                    const successTitle = successState.querySelector('h3');
                    const successPara = successState.querySelector('p');
                    const ticketBox = successState.querySelector('.ticket-box');
                    
                    successTitle.textContent = "You're on the Waitlist!";
                    successPara.textContent = `Thank you for signing up for our ${city.charAt(0).toUpperCase() + city.slice(1)} launch. Your preview VIP ticket is ready:`;
                    
                    ticketBox.querySelector('.ticket-header span').textContent = "KOCO EXCLUSIVE WAITLIST";
                    document.getElementById('ticket_id_val').textContent = `#VIP-${Math.floor(1000 + Math.random() * 9000)}`;
                    document.getElementById('ticket_name').textContent = name;
                    document.getElementById('ticket_city').textContent = `${city.charAt(0).toUpperCase() + city.slice(1)} (Upcoming)`;
                    document.getElementById('ticket_datetime').textContent = "Launch Q3/Q4 2026 (TBA)";
                    document.getElementById('ticket_guests').textContent = `${guests} Guests`;
                    
                    const zoneLabel = zone === 'dj' ? 'Near DJ / Opening Party' : zone === 'private' ? 'Private Tasting Lounge' : 'VIP Opening';
                    document.getElementById('ticket_zone').textContent = zoneLabel;
                    ticketBox.querySelector('.ticket-footer p').textContent = "We will contact you via phone/email with launch date details.";
                } else {
                    // Flagship live booking
                    const successTitle = successState.querySelector('h3');
                    const successPara = successState.querySelector('p');
                    const ticketBox = successState.querySelector('.ticket-box');
                    
                    successTitle.textContent = "Reservation Confirmed!";
                    successPara.textContent = "Your table booking request was processed successfully. A confirmation ticket has been generated below:";
                    
                    ticketBox.querySelector('.ticket-header span').textContent = "KOCO CAFE RESERVATION";
                    document.getElementById('ticket_id_val').textContent = `#K-${Math.floor(10000 + Math.random() * 90000)}`;
                    document.getElementById('ticket_name').textContent = name;
                    document.getElementById('ticket_city').textContent = "Sonipat (Flagship)";
                    
                    // Format date
                    const formattedDate = new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                    // Format time
                    const [hrs, mins] = time.split(':');
                    const period = hrs >= 12 ? 'PM' : 'AM';
                    const formattedHrs = hrs % 12 || 12;
                    const formattedTime = `${formattedHrs}:${mins} ${period}`;
                    
                    document.getElementById('ticket_datetime').textContent = `${formattedDate}, ${formattedTime}`;
                    document.getElementById('ticket_guests').textContent = guests === '1' ? '1 Person' : `${guests} People`;
                    
                    const zoneLabel = zone === 'dj' ? 'Near DJ & Dance Zone' : zone === 'byob' ? 'BYOB Zone' : zone === 'private' ? 'Private Group space' : 'Standard Lounge';
                    document.getElementById('ticket_zone').textContent = zoneLabel;
                    ticketBox.querySelector('.ticket-footer p').textContent = "Show this screen at the counter. Welcome to the vibe!";
                }

                // Show Success View
                form.style.display = 'none';
                successState.style.display = 'block';
            }, 1500);
        });
    }

    // Reset reservation form back
    if (newBookingBtn && form && successState) {
        newBookingBtn.addEventListener('click', () => {
            form.reset();
            // Trigger select change to reset submit button texts
            const select = document.getElementById('booking_city');
            if (select) select.dispatchEvent(new Event('change'));
            
            successState.style.display = 'none';
            form.style.display = 'block';
            form.style.animation = 'fadeIn 0.4s ease forwards';
        });
    }
}

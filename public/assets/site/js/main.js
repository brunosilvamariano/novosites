(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Keep the navigation in document flow; progressively ease its side inset.
    const siteHeader = document.querySelector('body > header');
    const siteNav = siteHeader?.querySelector('.nav-bar');
    if (siteHeader && siteNav) {
        let stickyFrame = 0;
        let topbarHeight = 0;
        const paintSticky = () => {
            stickyFrame = 0;
            const progress = Math.min(1, Math.max(0, (window.scrollY - Math.max(0, topbarHeight - 60)) / 120));
            const eased = progress * progress * (3 - 2 * progress);
            siteNav.style.setProperty('--nav-expand', eased.toFixed(4));
            siteNav.classList.toggle('has-compact-brand', progress > 0);
            const compactBrand = siteNav.querySelector('.carol-mobile-brand');
            if (compactBrand) {
                compactBrand.inert = progress === 0 && window.innerWidth < 992;
                compactBrand.setAttribute('aria-hidden', String(progress === 0 && window.innerWidth < 992));
            }
        };
        const measureSticky = () => {
            topbarHeight = Math.max(0, siteHeader.offsetHeight - siteNav.parentElement.offsetHeight);
            siteHeader.style.setProperty('--header-topbar-offset', topbarHeight + 'px');
            document.documentElement.style.setProperty('--section-anchor-offset', siteNav.offsetHeight + 'px');
            paintSticky();
        };
        window.addEventListener('scroll', () => {
            if (!stickyFrame) stickyFrame = requestAnimationFrame(paintSticky);
        }, { passive: true });
        new ResizeObserver(measureSticky).observe(siteHeader);
        measureSticky();
    }

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Modal Video
    $(document).ready(function () {
        var $videoSrc;
        $('.btn-play').click(function () {
            $videoSrc = $(this).data("src");
        });
        

        $('#videoModal').on('shown.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
        })

        $('#videoModal').on('hide.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc);
        })
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Donation progress
    $('.donation-item .donation-progress').waypoint(function () {
        $('.donation-item .progress .progress-bar').each(function () {
            $(this).css("height", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});


    // Header carousel
    $(".header-carousel.owl-carousel").owlCarousel({
        // Elegant cross-fade; the staggered text and image reveal lives in site.css.
        animateOut: 'heroFadeOut',
        animateIn: 'heroFadeIn',
        items: 1,
        autoplay: true,
        autoplayTimeout: 7000,
        autoplayHoverPause: true,
        smartSpeed: 1100,
        dots: false,
        loop: true,
        nav : true,
        navElement: 'button',
        navText : [
            '<svg class="site-icon " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m15 5-7 7 7 7"/></svg>',
            '<svg class="site-icon " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m9 5 7 7-7 7"/></svg>'
        ]
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        items: 1,
        autoplay: true,
        smartSpeed: 1000,
        animateIn: 'fadeIn',
        animateOut: 'fadeOut',
        dots: false,
        loop: true,
        nav: true,
        navElement: 'button',
        navText : [
            '<svg class="site-icon " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m15 5-7 7 7 7"/></svg>',
            '<svg class="site-icon " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m9 5 7 7-7 7"/></svg>'
        ]
    });

    
})(jQuery);


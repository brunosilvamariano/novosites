(function ($) {
	
	"use strict";

	function updateHeader() {
	  var scroll = $(window).scrollTop();
	  var box = $('.header-text').height();
	  var header = $('header').height();

	  if (scroll >= box - header) {
	    $("header").addClass("background-header");
	  } else {
	    $("header").removeClass("background-header");
	  }
	}

	$(window).on('scroll pageshow', updateHeader);
	updateHeader();

	const elem = document.querySelector('.event_box');
	const filtersElem = document.querySelector('.event_filter');
	if (elem) {
		const rdn_events_list = new Isotope(elem, {
			itemSelector: '.event_outer',
			layoutMode: 'masonry'
		});
		if (filtersElem) {
			filtersElem.addEventListener('click', function(event) {
				if (!event.target.matches('a')) {
					return;
				}
				const filterValue = event.target.getAttribute('data-filter');
				rdn_events_list.arrange({
					filter: filterValue
				});
				filtersElem.querySelector('.is_active').classList.remove('is_active');
				event.target.classList.add('is_active');
				event.preventDefault();
			});
		}
	}


	const carousels = $('.owl-banner, .owl-testimonials');
	const chevron = (path) => '<i aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24"><path d="' + path + '" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></i>';

	carousels.on('initialized.owl.carousel translated.owl.carousel refreshed.owl.carousel', function () {
		this.querySelectorAll('.owl-item').forEach((slide) => {
			slide.inert = !slide.classList.contains('active');
		});
		this.querySelector('.owl-prev')?.setAttribute('aria-label', 'Slide anterior');
		this.querySelector('.owl-next')?.setAttribute('aria-label', 'Próximo slide');
		this.querySelectorAll('.owl-dot').forEach((dot, index) => {
			dot.setAttribute('aria-label', 'Ir para o slide ' + (index + 1));
		});
	});

	carousels.owlCarousel({
		center: true,
		items: 1,
		loop: true,
		nav: true,
		navText: [chevron('m15 4-8 8 8 8'), chevron('m9 4 8 8-8 8')],
		margin: 30,
	});

})(window.jQuery);

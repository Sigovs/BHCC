var $bannerSlider;
var stickyFooter;
var resize, resizeCars;
jQuery(function ($) {
    $(document).ready(function () {
        var cachedTitle = '';
        $('a[title]').on('mouseenter', function () {
            var $this = $(this);
            cachedTitle = $this.attr('title');
            $this.removeAttr('title');
        }).on('mouseleave', function () {
            var $this = $(this);
            if (cachedTitle) {
                $this.attr('title', cachedTitle);
            }
        });
        $("img").each(function () {
            //             $(this).attr("src", $(this).attr("src").replace("/contentimages/contentimages/", "/contentimages/contentimages2/"));
        })
    });
    $('header .nav .icon').on('click', function (e) {
        e.preventDefault();
        var $this = $(this);
        var wasActive = $('header .nav').hasClass('active');
        if (wasActive) {
            $('header .menu').slideUp('slow', function () {
                $('header .nav').removeClass('active');
            });
        } else {
            $('header .menu').slideDown('slow', function () {
                $('header .nav').addClass('active');
            });
        }
    });

    function closeMenu() {
        $('header .menu').slideUp('slow', function () {
            $('header .nav').removeClass('active');
        });

    }

    $('#page').click(function (e) {
        if ($(window).width() < 600)
            closeMenu();
    });

    $('header .navigation > ul > li.menu-item-has-children > a').on('click', function (e) {
        if ($(window).width() <= 900) 
            e.preventDefault();
        else
            return;
        
        var $this = $(this);
        var wasActive = $this.hasClass('active');
        if (wasActive) {
            $this.removeClass('active');
            $this.parent().find('.sub-menu').slideUp('slow', function () {
                $(this).removeClass('active');
            });
        } else {
            $('header .navigation > ul > li.menu-item-has-children > a').removeClass('active');
            $('header .navigation > ul > li.menu-item-has-children > .sub-menu').slideUp('slow', function () {
                $(this).removeClass('active');
            });
            $this.addClass('active');
            $this.parent().find('.sub-menu').slideDown('slow', function () {
                $(this).addClass('active');
            });
        }
    });
    $bannerSlider = $('banner .slider');
    $bannerSlider.on('init', function (event, slick) {
        $('banner .slider .slide[data-slick-index="0"]').addClass('slide-done');
    });
    $bannerSlider.on('beforeChange', function (event, slick, currentSlide, nextSlide) {
        $('banner .slider .slide').removeClass('slide-done');
        $('section.banner-buttons .type').removeClass('active');
        $('section.banner-buttons .type[data-index="' + nextSlide + '"]').addClass('active');
    });
    $bannerSlider.on('afterChange', function (event, slick, currentSlide, nextSlide) {
        $('banner .slider .slide[data-slick-index="' + currentSlide + '"]').addClass('slide-done');
    });
    $bannerSlider.slick({
        fade: true,
        autoplay: true,
        autoplaySpeed: 2500,
        speed: 1500,
        arrows: false,
        dots: false,
        pauseOnHover: false,
        pauseOnDotsHover: true,
        lazyLoad: 'ondemand',
    });
    $("#quoteSlider").slick({
        fade: true,
        autoplay: true,
        autoplaySpeed: 5000,
        speed: 1500,
        arrows: false,
        dots: false,
        pauseOnHover: false,
        pauseOnDotsHover: false,
        lazyLoad: 'ondemand',
    });
    $('.models-section .listing-holder .arrows .arrow ').on('click', function (e) {
        var $this = $(this);
        var step = -1;
        if ($this.hasClass('arrow-right')) {
            step = 1;
        }
        var $list = $('.models-section .listing-holder .listing');
        $list.animate({
            scrollLeft: $list.scrollLeft() + ($('.models-section .listing-holder .listing .item').outerWidth() * 2) * step,
            duration: 1000,
            easing: 'linear'
        });
    });
    $(document).ready(function () {
        $('.models-section .matchy').matchHeight();
        $('.actions-section .action .matchy').matchHeight();
        $('.directions-section .matchy').matchHeight();
        $('.about-section .rate .matchy').matchHeight();
    });
    $('body').on('click', '.stopprop', function (e) {
        e.stopPropagation();
    });
    $(document).ready(function () {
        $('.fancybox').fancybox();
    });
    stickyFooter = function () {
        var page = {
            height: $('#header').height() + $('#page').height()
        }
        var footer = {
            height: $('#footer').height()
        }
        if ($(window).height() > page.height + footer.height) {
            $('#footer').addClass('sticky-footer');
        } else {
            $('#footer').removeClass('sticky-footer');
        }
    }
    $(window).load(function () {
        stickyFooter();
        stockPlaceholder();
    }).resize(function () {
        stickyFooter();
        stockPlaceholder();
    });
    Date.parseDate = function (input, format) {
        return Date.parse(input);
    };
    Date.prototype.dateFormat = function (format) {
        var d = this;
        var date = (d.getUTCMonth() + 1) + '/' + (d.getUTCDate()) + '/' + (d.getUTCFullYear());
        return date;
    };
    $(document).ready(function () {
        var d = new Date();
        var date = (d.getUTCMonth() + 1) + '/' + (d.getUTCDate()) + '/' + (d.getUTCFullYear());
        jQuery('.datepicker').datetimepicker({
            mark: false,
            timepicker: false,
            format: 'm/d/Y',
            formatDate: 'm/d/Y',
            inline: false,
            startDate: new Date()
        });
    });

    function stockPlaceholder() {
        if ($(window).width() < 900) {
            $('.stock_search').attr("placeholder", "Type here to search current inventory");
            $('#p_mobile').show();
        } else {
            $('.stock_search').attr("placeholder", "Search by year, make, model, stock #, or keyword");
            $('#p_mobile').hide();
        }

    }

    function setCookie(cname, cvalue, exdays) {
        var d = new Date();
        d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
        var expires = "expires=" + d.toUTCString();
        document.cookie = cname + "=" + cvalue + "; " + expires;
    }

    function getCookie(cname) {
        var name = cname + "=";
        var ca = document.cookie.split(';');
        for (var i = 0; i < ca.length; i++) {
            var c = ca[i];
            while (c.charAt(0) == ' ') c = c.substring(1);
            if (c.indexOf(name) == 0) return c.substring(name.length, c.length);
        }
        return "";
    }
    $('.featuredcar_section .featured_cars .carList').slick({
        slide: 'img',
        autoplay: false,
        slidesToShow: 3,
        slidesToScroll: 3,
        appendDots: $('.featured_cars .nav_box'),
        appendArrows: $('.featured_cars .nav_box .arrows'),
        lazyLoad: 'ondemand',
        responsive: [{
            breakpoint: 900,
            settings: {
                autoplay: true,
                slidesToShow: 2,
                slidesToScroll: 2,
                arrows: false,
            }
        }, {
            breakpoint: 500,
            settings: {
                autoplay: false,
                slidesToShow: 2,
                slidesToScroll: 1,
                arrows: false,
            }
        }, ]
    });
    $('.news_section .news_box .latest').slick({
        autoplay: true,
        slidesToShow: 2,
        slidesToScroll: 2,
        autoplaySpeed: 5000,
        arrows: false,
        lazyLoad: 'ondemand',
        responsive: [{
            breakpoint: 900,
            settings: {
                autoplay: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: false,
            }
        }, {
            breakpoint: 500,
            settings: {
                autoplay: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: false,
            }
        }, ]
    });
    $(window).load(function () {
        clearTimeout(resize);
        resize = setTimeout(resizeCars, 200);
    });
    $(document).ready(function () {
        var slide_count = $('.featuredcar_section .featured_cars .carList').slick("getSlick").slideCount;
        $('.featured_cars .nav_box .all_count').html(Math.ceil(slide_count / 3));
        $(".video_on").click(function () {
            $('.video_popup').show();
            $(".video_popup video")[0].play();
        });
        $(".video_popup .close_btn").click(function () {
            $('.video_popup').hide();
            $(".video_popup video")[0].pause();
        });
        $(".slide_top").click(function (e) {
            e.stopPropagation();
            e.preventDefault();
            if (navigator.userAgent.match(/(iPod|iPhone|iPad|Android)/)) {
                window.scrollTo(200, 100)
            } else {
                $('html,body').animate({
                    scrollTop: 100,
                    scrollLeft: 200
                }, 800, function () {
                    $('html,body').clearQueue();
                });
            }
        });
        if ($('#search_box.home_search').length && $(window).width() > 900) {
            var waypoint = new Waypoint({
                element: document.getElementById('search_box'),
                handler: function (direction) {
                    if (direction == "up") {
                        $('#search_box.home_search').removeClass('active');
                        $('header').removeClass('active');
                    } else {
                        $('#search_box.home_search').addClass('active');
                        $('header').addClass('active');
                    }
                },
                offset: 100
            });
        }


        var topIMG = "/template/images/logo.png";
        var sclIMG = "/template/images/logoSM.png";

        $('img[alt="Beverly Hills Car Club"]').attr("class", "logo")


        let image_big = true;
        $(window).scroll(function () {
            if ($(window).width() > 900) {
                if ($(window).scrollTop() > 150) {
                    if (image_big) {
                        $(".logo").animate({height: '65px'}, 1000);
                        image_big = false;
                    }
                    
             //     $(".logo").attr("src", sclIMG);
                    $("#header").addClass("active");
                    $("#search_box_reg").addClass("smaller");
                    $("#search_box_reg").addClass("active");
                    $(".inventory-search-section#search_box").addClass("active");
                } else if ($(window).scrollTop() < 100) {
                    if (!image_big) {
                        $(".logo").animate({height: '103px'}, 1000);
                        image_big = true;
                    }

                    // $(".logo").attr("src", topIMG);
                    $("#header").removeClass("active");
                    $("#search_box_reg").removeClass("smaller");
                    $("#search_box_reg").removeClass("active");
                    $(".inventory-search-section#search_box").removeClass("active");
                }
            }
            /*else {
				if ($(window).scrollTop() > 150) {
					$("#header").css("position", "absolute");
					$("#search_box_reg").attr("style", "position: fixed !important; top: 0 !important;");
				} else {
					$("#header").css("position", "fixed");
					$("#search_box_reg").css("position", "relative");
				}
			}*/
        });
        $('.join_form form button').click(function (e) {
            e.preventDefault();
            var email = $(this).parent().find('input').val();
            $val = $(this).parents("form").find(".emailNews").val();
            $('.email_popup').show();
            $('.email_popup').find('input[type="email"]').val(email);
            $("body").addClass("dont_scroll");
            $("#gform_6 .aan_email input").val(email);
        });
        $('.email_popup button').click(function (e) {
            e.preventDefault();
            $('.email_popup').removeClass("firstPop").hide();
        });
        $(".email_popup .wrap_box").click(function (e) {
            e.stopPropagation();
        });

        $(".email_popup .fancybox-close").click(function (e) {
            e.preventDefault();
            //$(".email_popup").removeClass("firstPop").hide();
            console.log("test");
            $("#boxzilla-5321 .boxzilla-close-icon,#boxzilla-5328 .boxzilla-close-icon").trigger("click");
            $("body").removeClass("dont_scroll");
        });
        $(".email_popup").click(function () {
            $(this).hide();
        });
        if ($(window).width() < 900) {
            /*$("header .navigation ul li.menu-item-has-children").each(function() {
                var link = $(this).find('>a').clone().wrap('<p>').parent().html();
                $(this).find('ul').prepend(link);
            });*/
            $("header .navigation ul>li.dropdown").click(function (event) {
                event.stopPropagation();
                if ($(event.target).is('ul.dropdown-menu') || $(event.target).is('ul.dropdown-menu>li')) {
                    event.stopPropagation();
                    return;
                }
                $("header .navigation ul li.dropdown ul").slideUp();
                if ($(this).hasClass('opened')) {
                    $(this).removeClass('opened');
                } else {
                    $(this).find('ul').slideToggle();
                    $("header .navigation ul li.dropdown").removeClass('opened');
                    $(this).addClass('opened');
                }
            });
        }
        $('.social .m_title').click(function () {
            if ($(window).width() < 768) {
                $('.social .sub_f').slideToggle();
            }
        });





        $("body").on("click", ".search_box .activ_btn", function (event) {
            // alert('xxxxxxxxxxx');
            event.stopPropagation();
            $(this).toggleClass('active');
            $('#search_box').show();
            $('.search_box .wrap1').slideToggle();
        });
        $("body").on("click", ".search_box .wrap1", function (event) {
            event.stopPropagation();
        });
        $("body").on("click", function (event) {
            if ($(window).width() < 768) {
               // $('.search_box .wrap1').slideUp();
                $('.search_box .activ_btn').removeClass('active');
            }
        });


        $("body").on("click", "#garage_box", function () {
            $('.garage_popup').slideToggle();
        });
    });
    $('.nav_box .arrows>button').click(function () {
        var currentSlide = $('.featuredcar_section .featured_cars .carList').slick('slickCurrentSlide');
        currentSlide = currentSlide / 3 + 1;
        console.log(currentSlide);
        $('.featured_cars .nav_box .next_count').html(currentSlide);
    });
    $(window).resize(function () {
        clearTimeout(resize);
        resize = setTimeout(resizeCars, 200);
    });

    function resizeCars() {
        if ($(".featuredcar_section .featured_cars .carList .car .frame img").length > 0) {
            var shortest = [].reduce.call($(".featuredcar_section .featured_cars .carList .car .frame img"), function (sml, cur) {
                return $(sml).height() < $(cur).height() ? sml : cur;
            });
        }
        $('#search_box_reg').css('top', $('#header').height());
    }
    $(document).ready(function () {
        $(".search_land").click(function (e) {
            e.stopPropagation();
        })
        $('header .search img,header .search:not(.search_land)').click(function (e) {
            e.stopPropagation();
            $('.search_land').fadeToggle();
        })
        $('.search_land input').change(function () {
            var $val = $(this).val();
            $(this).parent().find('a').attr('href', 'inventory.htm?sold=Available&stockno=' + $val);
        });
    });

    function resizeIframe(obj) {
        obj.style.height = obj.contentWindow.document.body.scrollHeight + 'px';
    }
});
/*##############################*/
$(document).ready(function () {
    $("a").each(function () {
        var link = $(this).attr("href");
        if (link == 'inventory.htm?make=ALFA+ROMEO&model=ALL&stock=&bodytype=ALL&searchtype=bymm&Submit=') {
            $(this).attr("href", "https://www.beverlyhillscarclub.com/inventory.htm?make=%5BAlfa%20Romeo");
        }
        if (link == 'inventory.htm?make=FIAT&model=ALL&stock=&bodytype=ALL&searchtype=bymm&Submit=') {
            $(this).attr("href", "https://www.beverlyhillscarclub.com/inventory.htm?make=%5BFIAT");
        }
        if (link == 'inventory.htm?make=ASTON+MARTIN&model=ALL&stock=&bodytype=ALL&searchtype=bymm&Submit=') {
            $(this).attr("href", "https://www.beverlyhillscarclub.com/inventory.htm?make=%5BAston%20Martin%5D");
        }
        if (link == 'inventory.htm?make=FERRARI&model=ALL&stock=&bodytype=ALL&searchtype=bymm&Submit=') {
            $(this).attr("href", "https://www.beverlyhillscarclub.com/inventory.htm?make=%5BFerrari");
        }
        if (link == 'inventory.htm?make=MASERATI&model=ALL&stock=&bodytype=ALL&searchtype=bymm&Submit=') {
            $(this).attr("href", "https://www.beverlyhillscarclub.com/inventory.htm?make=%5BMaserati");
        }
        if (link == 'inventory.htm?make=MERCEDES-BENZ&model=ALL&stock=&bodytype=ALL&searchtype=bymm&Submit=') {
            $(this).attr("href", "https://www.beverlyhillscarclub.com/inventory.htm?make=%5BMercedes-Benz");
        }
        if (link == 'inventory.htm?make=SUNBEAM&model=ALL&stock=&bodytype=ALL&searchtype=bymm&Submit=') {
            $(this).attr("href", "https://www.beverlyhillscarclub.com/inventory.htm?make=%5BSunbeam");
        }
        if (link == 'inventory.htm?make=TRIUMPH&model=ALL&stock=&bodytype=ALL&searchtype=bymm&Submit=') {
            $(this).attr("href", "https://www.beverlyhillscarclub.com/inventory.htm?make=%5BTriumph");
        }
        if (link == 'inventory.htm?make=JAGUAR&model=ALL&stock=&bodytype=ALL&searchtype=bymm&Submit=') {
            $(this).attr("href", "https://www.beverlyhillscarclub.com/inventory.htm?make=JAGUAR");
        }
        if (link == 'https://www.beverlyhillscarclub.com/inventory.htm?make=JAGUAR&model=ALL&stock=&bodytype=ALL&searchtype=bymm&Submit=') {
            $(this).attr("href", "https://www.beverlyhillscarclub.com/inventory.htm?make=JAGUAR");
        }
    });
});

$(document).ready(function () {
    $("h3").each(function () {
        var text = $(this).text();
        var div = '<div class="sharethis-inline-share-buttons"></div>';
        if (text == 'Spread the word!') {
            console.log("test!!!!!!!!!!!!!!");
            $("#sharelist").insertAfter($(this));
        }
    });
//     console.log(window.history);
});

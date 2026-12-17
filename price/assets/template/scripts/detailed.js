

/* scroll button */
$( 'div.inventory-detailed-section .scroll-button' ).on( 'click', function( e ){
	e.preventDefault();
	var $this = $( this );
	var target = $this.attr( 'data-target' );
	$.scrollTo( $( target ), {
		duration: 600,
		interrupt: true
	} );
	
	
});

function checkTextArea(){
	$mainMsg = $("#mainMsg").text();
	$("textarea#input_1_5, textarea#input_7_5").val($mainMsg);
	$("input#input_1_7, input#input_7_7, input#input_4_18").val($("#car_info_stockno").text());
	$("input#input_4_7").val($("#car_info_stockno").text());
// 	$("input#input_1_8, input#input_7_8").val($("#car_info_make").text());
// 	$("input#input_1_9, input#input_7_9").val($("#car_info_model").text());
}


$(document).ready(function(){

	$('.car-col .detail .titleBox').matchHeight();



	
	$("#more_info label").click(function(){
		$("#more_info").hide();
		$("#formContent").removeClass("visible-xs");
		$("#textRight").removeClass("col-sm-12").addClass("col-sm-8");
	});
	
	
	setTimeout(checkTextArea,200)
	
	
	$frame = $("#frame").clone(true);
	$frame.removeClass("hidden-xs").addClass("visible-xs");
	$("#leaders").before($frame);
	
	
	$share = $("#shareSection").clone(true);
	$share.removeClass("hidden-xs").addClass("visible-xs");
	$("#contactFormTitle").before($share); 
	
	$(".morePhotos").click(function(e) {
			
			//console.log( "ids"+$("#photos"));
			$('html, body').animate({
					scrollTop: $("#photos").offset().top
			}, 500);
			e.stopPropagation();
	});
	
	/*$(".description").readmore({
		moreLink: '<a href="#" class="readmore">Read More</a>',
		lessLink: '<a href="#" class="readmore">Close</a>'	
	});*/
	
	$('.redContact .last a').click(function(e){
		if(!$(this).hasClass("link")){
			e.preventDefault();
			$(".contact_popup").slideDown();
		}
	});
	
	$('.redContact .finance a').click(function(e){
		e.preventDefault();
		$(".finance_popup").slideDown();		
	});
	
	$(".contact_popup,.finance_popup").click(function(event){
		console.log(event.target);
		if($(event.target).is('input') || $(event.target).is('textarea') || $(event.target).is('button')){
			 event.stopPropagation();
			 return;
		}else{
			$(this).slideUp();
		}
		
	});
	
	$("#input_1_5").val($("#textAreaContent").text().trim());

	$(".related .sim-slider").slick({
		slidesToShow: 4,
		fade: false,
		autoplay: false,
		autoplaySpeed: 5000,
		speed: 500,
		arrows: true,
		dots: false,
		pauseOnHover: false,
		pauseOnDotsHover: false,
		infinite: true,
		responsive: [{
			breakpoint: 900,
			settings: {
				autoplay: false,
				slidesToShow: 2,
				slidesToScroll: 2,
				arrows: true,
			}
		}, {
			breakpoint: 500,
			settings: {
				autoplay: false,
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: true,
			}
		}, ]
	});
	setTimeout(function() {
        $('.related .car-col .frame').matchHeight();
    }, 1000);
});


/*
$( 'div.inventory-detailed-section .photos .photo' ).on( 'click', function( e ){
	e.preventDefault();
	var $this = $( this );
	$this.parents( '.photos' ).find( '.photo' ).removeClass( 'active' );
	$this.addClass( 'active' );
	var src = $this.attr( 'data-src' );
	$( '#mainImage' ).attr( 'src', src );
	$( 'div.inventory-detailed-section .panel .tabs .pin[data-type="photos"] > .pin-tab' ).trigger( 'click' );
});

$( 'div.inventory-detailed-section .photos-wrap button' ).on( 'click', function( e ){
	e.preventDefault();
	var $this = $( this );
	var isNext = $this.hasClass( 'next' );
	var $photos = $( 'div.inventory-detailed-section .photos' );
	var $photo = $( 'div.inventory-detailed-section .photos .photo' );
	var direction = ( $photo.outerWidth() + 14 ) * 3;
	if( !isNext ) {
		direction = direction * -1;
	}
	direction = direction + $photos.scrollLeft();
	$photos.scrollTo( direction, {
		axis: 'x',
		duration: 600
	});
});
*/



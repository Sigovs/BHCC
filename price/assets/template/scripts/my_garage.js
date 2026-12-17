$ = jQuery;
var url_path = '/my_garage.php';

$(document).ready(function(e) {
    init_garage();
    if ($(".notificationCount").length) {
        $.get( url_path +"?action=get_notifications_count", function(data) {
            $(".notificationCount").html(data);
        });
    }
});
var locations = [extractDomain(location.href)];

function init_garage() {
    $(".view_more").click(function(e) {
        $(this).parents('.garage_col').find('.hide_this').removeClass("hide_this");
        $(this).hide()
    });
    $("select[name='priceMn']").on('change', function() {
        var minP = parseInt($(this).val());
        $('select[name="priceMx"] option').show();
        $('select[name="priceMx"] option').filter(function() {
            return parseInt($(this).val()) < minP;
        }).hide();
    });
    $("select[name='priceMx']").on('change', function() {
        var minP = parseInt($(this).val());
        $('select[name="priceMn"] option').show();
        $('select[name="priceMn"] option').filter(function() {
            return parseInt($(this).val()) > minP;
        }).hide();
    });
    $("select[name='yearMn']").on('change', function() {
        var minP = parseInt($(this).val());
        $('select[name="yearMx"] option').show();
        $('select[name="yearMx"] option').filter(function() {
            return parseInt($(this).val()) < minP;
        }).hide();
    });
    $("select[name='yearMx']").on('change', function() {
        var minP = parseInt($(this).val());
        $('select[name="yearMn"] option').show();
        $('select[name="yearMn"] option').filter(function() {
            return parseInt($(this).val()) > minP;
        }).hide();
    });
    $("select[name='mileageMn']").on('change', function() {
        var minP = parseInt($(this).val());
        $('select[name="mileageMx"] option').show();
        $('select[name="mileageMx"] option').filter(function() {
            return parseInt($(this).val()) < minP;
        }).hide();
    });
    $("select[name='mileageMx']").on('change', function() {
        var minP = parseInt($(this).val());
        $('select[name="mileageMn"] option').show();
        $('select[name="mileageMn"] option').filter(function() {
            return parseInt($(this).val()) > minP;
        }).hide();
    });
    $("#add_price_car").click(function(e) {
        var make = $("#mgg_make").val(),
            model = $("#mgg_model").val(),
            mxYear = $('select[name="yearMx"]').val(),
            mnYear = $('select[name="yearMn"]').val(),
            mnPrice = 0,
            mxPrice = $('select[name="priceMx"]').val(),
            mnMil = $('select[name="mileageMn"]').val(),
            mxMil = $('select[name="mileageMx"]').val();
        if (make && model) {
            if (!mnYear) {
                mnYear = $('select[name="yearMx"] option:last').val();
            }
            if (!mxYear) {
                mxYear = $('select[name="yearMx"] option:eq(1)').val();
            }
            if (!mnPrice) {
                mnPrice = $('select[name="priceMn"] option:eq(1)').val();
            }
            if (!mxPrice) {
                mxPrice = $('select[name="priceMx"] option:last').val();
            }
            if (!mnMil) {
                mnMil = $('select[name="mileageMn"] option:eq(1)').val();
            }
            if (!mxMil) {
                mxMil = $('select[name="mileageMx"] option:last').val();
            }
            $.post(url_path, {
                action: "notification_add",
                make: $("#mgg_make").val(),
                model: $("#mgg_model").val(),
                color: $("#mgg_color").val(),
                yearMn: mnYear,
                yearMx: mxYear,
                priceMn: mnPrice,
                priceMx: mxPrice,
                mileageMn: mnMil,
                mileageMx: mxMil,
            }, function(data, status) {
                if (status === "success") {
                    if (data.type === 'success') {
                        $("#mgg_make").val($("#mgg_make option:first").val());
                        $("#mgg_make option").show();
                        $("#mgg_model").val($("#mgg_model option:first").val());
                        $("#mgg_model option").show();
                        $("#mgg_color").val($("#mgg_color option:first").val());
                        $('select[name="yearMn"]').val($('#select[name="yearMn"] option:first').val());
                        $('select[name="yearMn"]').show();
                        $('select[name="yearMx"]').val($('#select[name="yearMx"] option:first').val());
                        $('select[name="yearMx"]').show();
                        $('select[name="priceMn"]').val(0);
                        $('select[name="priceMn"]').show();
                        $('select[name="priceMx"]').val($('#select[name="priceMx"] option:first').val());
                        $('select[name="priceMx"]').show();
                        $('select[name="mileageMn"]').val($('#select[name="mileageMn"] option:first').val());
                        $('select[name="mileageMn"]').show();
                        $('select[name="mileageMx"]').val($('#select[name="mileageMx"] option:first').val());
                        $('select[name="mileageMx"]').show();
                        var color;
                        if (!data.message.color) {
                            color = 'Any';
                        } else {
                            color = data.message.color;
                        }
                        var nitif_el = "<div class='save_car'>" + "<div class='title'>" + data.message.make + " " + data.message.model + "<span>" + "<span class='vv_W'>View</span>" + " | " + "<span class='del_notif' data-id='" + data.message.id + "'>Delete</span>" + "</span>" + "</div>" + "<div class='hide_deteil'>" + "<a href='#' class='sCarDesc'>" + "<div><span>Year:</span>" + data.message.beginyear + " - " + data.message.endyear + "</div>" + "<div><span>Color:</span>" + color + "</div>" + "<div><span>Price:</span>$" + 0 + " - $" + data.message.highprice + "</div>" + "</a>" + "<div class='sClinks'>" + "<span class='vv_W'>Close</span>" + " | " + "<span class='del_notif' data-id='" + data.message.id + "'>Delete</span>" + "</div>" + "</div>" + "</div>";
                        $(".notif_car").parent('.garage_col').find('.errors').text('');
                        $(".notif_car").append(nitif_el);
                    } else if (data.type === 'error') {
                        alert(data.message);
                    }
                }
            });
        } else {
            alert("Please select at least make and model.");
        }
    });
    $('.saved_cars_bl').on('click', '.save_car .title', function() {
        $(this).parent().toggleClass("open");
    });
    $('.notif_car').on('click', '.save_car .vv_W', function() {
        $(this).parents('.save_car').toggleClass("open");
    });
    $(".pin:not(.hasFunc)").click(function(e) {
        e.preventDefault();
        e.stopPropagation();

        if (!$(this).hasClass("pincount")) {
            if (!$(this).hasClass("garage_active")) {
                e.stopPropagation();
                $.post(url_path, {
                    action: "pin_it",
                    car_id: $(this).attr("data-pin")
                }, function(data, status) {
                    if (status === "success") {
                        if (data.type === 'success') {
                            insert_save_car(data.id);
                            $("[data-pin='" + data.id + "']").addClass("garage_active");
                            var count = parseInt($(".pincount .text").text());
                            if (count == 9) {
                                count = count + 1;
                            } else {
                                count = count + 1;
                                count = count;
                            }
                            $(".pincount .text").text(count);
                            setAllCookies('pin_it', data.id);
                        } else if (data.type === 'error') {
                            alert(data.message);
                        }
                    }
                });
            } else {
                $.post(url_path, {
                    action: "delete_save",
                    car_id: $(this).attr("data-pin")
                }, function(data, status) {
                    if (status === "success") {
                        if (data.type === 'success') {
							removeCar(data);
                        } else if (data.type === 'error') {
                            alert(data.message);
                        }
                    }
                });
            }
        }
    });
    $('div.save').on('click', 'span.del_save', function(e) {

		$.post(url_path, {
            action: "delete_save",
            car_id: $(this).attr("data-id")
        }, function(data, status) {
            if (status === "success") {
                if (data.type === 'success') {
					 removeCar(data);
                } else if (data.type === 'error') {
                    alert(data.message);
                }
            }
        });
    });
	function removeCar(data) {
        $("#search_box").find("div[data-id='" + data.id + "']").replaceWith('<div class="col-xs-12 col-md-6 emty_car"><div class="wrap"></div></div>');
        var count = parseInt($(".pincount .text").text());
        count = count - 1;
        count = count;
        $(".pincount .text").text(count);
        $("[data-pin='" + data.id + "']").removeClass("garage_active");
	}
	
    $(".pin:not(.hasFunc)").addClass("hasFunc");
    $(".save_this").click(function(e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).parents(".car-col").find(".pin").trigger("click");
    });
    $('body').on('click', ".save_this_deteil", function(e) {
        e.preventDefault();
        $(this).parents(".deteil").find(".pin").trigger("click");
    });
    $.post(url_path, {
        action: "get_pined",
    }, function(data, status) {
        if (status === "success") {
            if (data.type === 'success') {
                var i = 0;
                while (data.message[i]) {
                    var ids = data.message[i].id;
                    $("[data-pin='" + ids + "']").addClass("garage_active");
                    i++;
                }
                var count = data.message.length;
                if (count != 10) {
                    count = count;
                }
                $(".pincount span.text").text(count);
            } else if (data.type === 'error') {
                $(".pincount span.text").text("0");
            }
        }
    });
    $('.carAlert').on('click', '.del_alert', function(e) {
        e.preventDefault();
        $.post(url_path, {
            action: "delete_alert",
            alert_id: $(this).attr("data-id")
        }, function(data, status) {
            if (status === "success") {
                if (data.type === 'success') {
                    $(".carAlerts").find("[data-id='" + data.id + "']").parents(".carAlert").remove();
                } else if (data.type === 'error') {
                    alert(data.message);
                }
            }
        });
    });
    $('.notif_car').on('click', '.save_car span.del_notif', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $.post(url_path, {
            action: "delete_notif",
            notif_id: $(this).attr("data-id")
        }, function(data, status) {
            if (status === "success") {
                if (data.type === 'success') {
                    $(".notif_car").find("[data-id='" + data.id + "']").parents(".save_car").remove();
                    if (!$(".notif_car .save_car").length) {
                        $(".notif_car .errors").text('No matches.');
                    }
                } else if (data.type === 'error') {
                    alert(data.message);
                }
            }
        });
    });
    $('.mygarage-auth-section .inner .form').hide();
    $(".mgg_login").click(function(e) {
        e.preventDefault();
        $('.mygarage-auth-section .inner #mgg_login_form').parents(".form").show();
        $('.mygarage-auth-section').fadeIn();
    });
    $('body').on('click', '.mgg_reg', function(e) {
        e.preventDefault();
        $('.mygarage-auth-section .inner #mgg_reg_form').parents(".form").show();
        $('.mygarage-auth-section').fadeIn();
    });
    $(".mgg_forgotten").click(function(e) {
        e.preventDefault();
        $('.mygarage-auth-section .inner .form').hide("slow");
        $('.mygarage-auth-section .inner #mgg_lostPasword').parents(".form").show("slow");
    });
    $('.mygarage-auth-section .head .exit').on('click', function(e) {
        e.preventDefault();
        $('.mygarage-auth-section').fadeOut("slow", function() {
            $('.mygarage-auth-section .inner .form').hide();
        });
    });
    $('body').on('click', '#edit_prof', function(e) {
        $('.mygarage-auth-section .inner .form:last-child').hide();
        var f_name = $('span#f_name').text().trim(),
            l_name = $('span#l_name').text().trim(),
            email = $('span#mgg_email').text().trim(),
            phone = $('span#mgg_phone').text().trim();
        $("input[name='mgg_fname']").val(f_name);
        $("input[name='mgg_lname']").val(l_name);
        $("input[name='mgg_email']").val(email);
        $("input[name='mgg_phone']").val(phone);
        $("#mgg_reg_form button").text('Update').addClass('update');
        $("#mgg_reg_form").parents(".form").show();
        $('.mygarage-auth-section').fadeIn();
    });
    $('body').on('click', 'form#mgg_reg_form button', function(e) {
        if ($(this).hasClass('update')) {
            e.preventDefault();
            $.post(url_path, {
                action: "update_user",
                f_name: $("input[name='mgg_fname']").val(),
                l_name: $("input[name='mgg_lname']").val(),
                memail: $("input[name='mgg_email']").val(),
                mphone: $("input[name='mgg_phone']").val(),
                password: $("input[name='mgg_password']").val()
            }, function(data, status) {
                if (status === "success") {
                    if (data.type === 'success') {
                        $('span#f_name').text(data.message.first_name);
                        $('span#l_name').text(data.message.last_name);
                        $('span#mgg_email').text(data.message.email);
                        $('span#mgg_phone').text(data.message.phone);
                        $('.mygarage-auth-section').fadeOut();
                    } else if (data.type === 'error') {}
                }
            });
            $(this).removeClass('update');
        }
    });
    $('body').on('click', '.see_notif_list', function(e) {
        e.preventDefault();
        $(this).parents('.hide_deteil').find(".car_list_hide").slideToggle("slow", "linear");
    });
}

function insert_save_car($id) {
    $.post(url_path, {
        action: "get_car",
        car_id: $id
    }, function(data, status) {
        if (status === "success") {
            if (data.type === 'success') {
                data.message = data.message[0];
                var sold = clink = "";
                if (data.message.sold != "Available") {
                    sold = " (Sold)";
                }

                clink = $("[data-pin='" + data.id + "']").parent().parent().find('a').attr('href');
                im_url = $("[data-pin='" + data.id + "']").parent().parent().find('a img').attr('src');
                var $price;
                if (data.message.price != 0) $price = "$" + number_format(data.message.price);
                else $price = "Call for price";
//                 var save_el = '<div class="save_car new">' + '<a href="' + clink + '">' + '<div class="img_bl">' + '<img src="' + im_url + '">' + '</div>' + '<div class="titles">' + data.message.year + ' ' + data.message.make + ' ' + data.message.model + sold + '</div>' + '<div class="clearfix"></div>' + '<div class="price">' + '<span>Price:</span>' + $price + '</div>' + '</a>' + '<div class="controls sClinks">' + '<span class="del_save" data-id="' + data.id + '">Remove</span>' + '</div>' + '</div>';
                var save_el = 	'<div class="col-xs-12 col-md-6 item" data-id="'+  data.id +'">' + 
									'<div class="wrap">' +
										'<div class="frame">' + 
											'<a href="' + clink + '">' +
												'<img src="' + im_url + '">' +
											 '</a>' +
										'</div>' + 
										'<div class="carInf">' + 
											'<div class="name">' +
												data.message.year + ' <span class="del_save" data-id="'+ data.id +'" style="float: right;">X</span>  <br />' + 
												data.message.make + ' - ' + data.message.model +
											'</div>' + 
											'<div class="price_box">' + 
												'<div class="price">' + 
													$price + 
												'</div>' +
												'<a href="' + clink + '">' + '</a>' + 
												'<div class="clearfix"></div>' + 
											'</div>' + 
										'</div>' + 
										'<div class="clearfix"></div>' + 
									'</div>' +
								'</div>';
//                 $(".wrap .save .emty_car").first().replaceWith(save_el).find(".error").remove();
				$(".wrap .save .emty_car").first().replaceWith(save_el);
            } else if (data.type === 'error') {}
        }
    });
}

function setAllCookies(name, val) {
    if (!locations) return false;
    var fakeImagesDiv = document.createElement('div');
    fakeImagesDiv.setAttribute('id', 'fakeImgID');
    for (var i in locations) {
        var fakeImg = document.createElement('img');
        fakeImg.src = 'https://' + locations[i] + '/my_garage.php?set_cookie=' + name + '::' + val;
        fakeImagesDiv.appendChild(fakeImg);
    }
}

function mgg_login_submit() {
    $('#login_submit').attr('disabled', 'disabled').text('Processing');
    $.post(url_path, $('#mgg_login_form').serializeArray(), function(text) {
        if (!text.match("^Error")) {
            setAllCookies('mgg_user', text);
            setTimeout(function() {
                location.href = "/my_garage.php";
            }, 3000);
        } else {
            $("#mgg_login_form .mgg_error_txt").text("Incorrect login information. Please check your credentials and try again.");
            $('#login_submit').removeAttr('disabled').text('Login');
        }
    });
    return false;
}

function mgg_register_submit() {
    $('#register_submit').attr('disabled', 'disabled').text('Processing');
    $.post(url_path, $('#mgg_reg_form').serializeArray(), function(text) {
        if (!text.match("^Error")) {
            setAllCookies('mgg_user', text);
            setTimeout(function() {
                location.href = "";
            }, 3000);
        } else {
            $('#register_submit').removeAttr('disabled').text('Register');
            $("#mgg_reg_form .mgg_error_txt").text(text);
            grecaptcha.reset();
        }
    });
    return false;
}

function mgg_logout(obj) {
    $('#logout_submit').attr('disabled', 'disabled').text('Processing');
    $.get("/my_garage.php?mgg_action=logout", function(text) {
        if (text == 'OK') {
            setAllCookies('mgg_user', '');
            setTimeout(function() {
                location.href = "index.php";
            }, 3000);
        }
    });
    return false;
}

function mgg_send_restore() {
    $.post(url_path, $('#mgg_lostPasword').serializeArray(), function(text) {
        if (!text.match("^Error")) {
            $("#mgg_lostPasword").html(text);
        } else {
            $("#mgg_lostPasword .mgg_error_txt").text(text);
        }
    });
    return false;
}

function number_format(number, decimals, decPoint, thousandsSep) {
    number = (number + '').replace(/[^0-9+\-Ee.]/g, '')
    var n = !isFinite(+number) ? 0 : +number
    var prec = !isFinite(+decimals) ? 0 : Math.abs(decimals)
    var sep = (typeof thousandsSep === 'undefined') ? ',' : thousandsSep
    var dec = (typeof decPoint === 'undefined') ? '.' : decPoint
    var s = ''
    var toFixedFix = function(n, prec) {
        var k = Math.pow(10, prec)
        return '' + (Math.round(n * k) / k).toFixed(prec)
    }
    s = (prec ? toFixedFix(n, prec) : '' + Math.round(n)).split('.')
    if (s[0].length > 3) {
        s[0] = s[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, sep)
    }
    if ((s[1] || '').length < prec) {
        s[1] = s[1] || ''
        s[1] += new Array(prec - s[1].length + 1).join('0')
    }
    return s.join(dec)
}

function extractDomain(url) {
    var domain;
    if (url.indexOf("://") > -1) {
        domain = url.split('/')[2];
    } else {
        domain = url.split('/')[0];
    }
    domain = domain.split(':')[0];
    return domain;
}

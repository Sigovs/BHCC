var next_search = [];
var year_param = '';
var price_param = '';
var mileage_param = '';
var cookie_filter = false;
var orderby = '';
var loadnext = 0;
var $ = jQuery;
$(document).ready(function() {
    getSearchResults();
});
String.prototype.capitalize = function() {
    return this == 'model_search' ? 'Model' : this.charAt(0).toUpperCase() + this.slice(1);
}

function goToPage() {
    var loc = '';
    var new_hash = '';
    if (document.getElementById("stock") && $('#stock').val().length > 1) {
        loc = 'inventory.htm?stockno=' + $('#stock').val();
        location.href = loc;
        return;
    } else {
        for (var f in fields) {
            if (document.getElementById(fields[f])) {
                if ($('#' + fields[f]).val().length > 1) {
                    searchFilter[fields[f]] = $('#' + fields[f]).val();
                }
            }
        }
        for (var i in searchFilter) {
            if (i == 'type') continue;
            if (typeof searchFilter[i] !== typeof undefined && searchFilter[i].length > 0) {
                var tmp = searchFilter[i];
                if (typeof tmp !== typeof undefined) {
                    if (i != 'certified') tmp = '[' + tmp + ']';
                    new_hash += i + '=' + encodeURIComponent(tmp) + '&';
                }
            }
        }
        if (typeof orderby !== typeof undefined && orderby.length > 1) new_hash += orderby.replace('&', '') + "&";
        var loc_tion = window.location.href;
        if (new_hash.length > 1) new_hash = "?" + new_hash;
        if ($('#type').val() == "used") loc = used_page_name;
        else if ($('#type').val() == "new") loc = new_page_name;
        else if ($('#type').val() == "certified") loc = certified_page_name;
        else loc = 'inventory.htm';
    }
    location.href = '/' + loc + new_hash;
}

function removeSearchFilter(name) {
    searchFilter[name] = "";
}

function setSearchBy(name, value, obj) {
    if (value == "N_L") {
        location.href = "not-listed.htm";
        return;
    }
    if (name == "type") {
        searchFilter = [];
        if (value == 'certified') {
            searchFilter[name] = [];
            searchFilter[name][0] = 'used';
            searchFilter['certified'] = [];
            searchFilter['certified'] = 'true';
        } else {
            if (typeof searchFilter['certified'] == 'string') delete searchFilter['certified'];
            searchFilter[name] = [];
            searchFilter[name][searchFilter[name].length] = value;
        }
    } else if (typeof(searchFilter[name]) == 'object') {
        for (var i in searchFilter[name]) {
            if (searchFilter[name][i] == value) {
                searchFilter[name].splice(i, 1);
                selected = true;
            }
        }
        if (selected && (searchFilter[name].length < 1 || value.length == 0)) delete searchFilter[name];
        else if (!selected) {
            var tmp = searchFilter[name];
            searchFilter = [];
            searchFilter[name] = tmp;
            searchFilter[name][searchFilter[name].length] = value;
        }
    } else {
        searchFilter[name] = [];
        searchFilter[name][0] = value;
        selected = true;
    }
    updateHash();
    goToPage();
}

function adjustSearchFields() {
    var activated_searches = 0;
    var datacount = 0;
    total_cars_js_prev = total_cars_js;
    total_cars_js = 0;
    var selected_content = '';
    var searchtitle = false;
    for (var f = 0; f < fields.length; f++) {
        var cur_field = fields[f];
        var data3 = '';
        if (typeof next_search[cur_field] != "undefined" && next_search[cur_field] && next_search[cur_field].length > 0) {
            searchtitle = true;
            $('.search_' + cur_field).empty();
            $('.search_' + cur_field).append($('<option value="">' + cur_field.replace('_search', '').capitalize() + '</option><option value="N_L" >"Not Listed?"</option>'));
            for (var fld in next_search[cur_field]) {
                var selected = '';
                if (cur_field == 'type') {
                    if (typeof searchFilter['certified'] == 'string' && searchFilter['certified'] == 'true' && next_search[cur_field][fld] == 'certified') selected = 'selected';
                    else if (next_search[cur_field][fld] == searchFilter[cur_field]) selected = 'selected';
                } else if (jQuery.inArray(next_search[cur_field][fld], searchFilter[cur_field]) > -1) selected = 'selected';
                $('.search_' + cur_field).append($('<option value="' + next_search[cur_field][fld] + '" ' + selected + '>' + next_search[cur_field][fld] + '</option>'));
                selected = '';
            }
            total_cars_js = datacount;
        } else $('.search_' + cur_field).empty();
    }
}

function getSearchResults() {
    searchFields = new Array();
    searchData = new Array();
    var data = "";
    var offs = '';
    for (var n in searchFilter) {
        if ((typeof(searchFilter[n]) != "function") && (typeof(searchFilter[n]) != "object") && (searchFilter[n] != "")) {
            if (n == 'offset') offs = "&offset=" + searchFilter[n];
            else data += "&" + n + "=" + encodeURIComponent(searchFilter[n]);
        } else if (typeof searchFilter[n] == "object" && typeof(searchFilter[n]) != null && searchFilter[n] != '') {
            var tmp = searchFilter[n].join('::');
            if (n == "stock") data += '&' + n + '=' + encodeURIComponent(tmp);
            else data += '&' + n + '=[' + encodeURIComponent(tmp) + ']';
        }
    }
    if (searchFilter['type'] != "") inventoryConstant['certified'] = "";
    for (var n in inventoryConstant) {
        if (n == "make" && searchFilter['type'] != "" && searchFilter['type'] != "undefined") continue;
        if (inventoryConstant[n] != "" && !searchFilter[n]) {
            data += "&" + n + "=" + encodeURIComponent(inventoryConstant[n]);
        }
    }
    if (offs != '') {
        if (searchFilter['offset'] > total_cars_js && !SOLD_INVENTORY) {
            removeSearchFilter('offset');
        } else {
            data += offs;
        }
    }
    hasmorecars = false;
    $.get("/isapi_xml.php?module=inventory&header" + data + orderby).done(function(text) {
        var text1 = text.split("\n");
        totalcars = text1[0];
        next_search = [];
        next_search = JSON.parse(text1[1]);
        text = text.replace(text1[0], "");
        updateHash();
        adjustSearchFields();
        if (loadnext >= totalcars) hasmorecars = false;
        else hasmorecars = true;
    });
}

function readHash() {
    var hashvars = window.location.href;
    hashvars = hashvars.split('?');
    if (typeof(hashvars[1]) != 'string') return false;
    hashvars = hashvars[1].split('&');
    if (hashvars.length > 0) {
        for (var i = 0; i < hashvars.length; i++) {
            var vars = hashvars[i].split("=", 2);
            if (typeof vars[1] === typeof undefined || vars[1].indexOf('undefin') > -1) continue;
            if (vars[0] == 'orderby') orderby = "&" + hashvars[i];
            else if (vars[0] != 'page') {
                vars[1] = decodeURIComponent(vars[1]);
                vars[1] = vars[1].replace('[', '');
                vars[1] = vars[1].replace(']', '');
                vars[1] = vars[1].replace(/"/g, '');
                if (typeof vars[1] == 'string' && typeof(searchFilter[vars[0]]) != 'string') searchFilter[vars[0]] = vars[1].split('::');
            }
        }
        return true;
    } else return false;
}

function updateHash() {
    var new_hash = '';
    for (var i in searchFilter) {
        if (typeof searchFilter[i][0] !== typeof undefined && searchFilter[i].length > 0) {
            if (i == 'certified') var tmp = searchFilter[i];
            else var tmp = searchFilter[i].join('::');
            if (typeof tmp !== typeof undefined) {
                if (i != 'certified') tmp = '[' + tmp + ']';
                new_hash += i + '=' + encodeURIComponent(tmp) + '&';
            }
        }
    }
    new_hash = new_hash.replace(/&$/, '');
    if (typeof orderby !== typeof undefined && orderby.length > 1) new_hash += "&" + orderby.replace('&', '');
//     var loc_tion = window.location.href;
    if (new_hash.length > 1) new_hash = "?" + new_hash;
//     loc_tion = loc_tion.split('?');
//     window.history.pushState({}, null, loc_tion[0] + new_hash);
}

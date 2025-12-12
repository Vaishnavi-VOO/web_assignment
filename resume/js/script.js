$(document).ready(function(){
    $("#exploreBtn").click(function(){
        $("html, body").animate({
            scrollTop: $(".navbar").offset().top
        }, 900);
    });
});

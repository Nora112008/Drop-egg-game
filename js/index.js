let $eggs = $(".egg"),
$brokenEggs = $(".brokenEgg"),
lifeScore = 5,
$basket = $("#Basket"),
score = 0
highestScore = localStorage.getItem("highestScore") || 0,
h4 = $("#Start h4");

$("#HighestScore").text(highestScore);

$(window).on("mousemove touchmove", function(e){
    let halfOfBasket = $("#Basket").outerWidth(true) / 2,
    clientX = e.pageX || (e.originalEvent.touches && e.originalEvent.touches[0].pageX);

    if(clientX >= halfOfBasket && clientX <= ($(window).outerWidth(true) - halfOfBasket)){
        $("#Basket").offset({
            left: clientX - halfOfBasket,
        });
    }

});

$("#Start").click(function(e){
    resetGame();
    $("#Start").slideUp(1000, function(){
        startGame();
    });
});
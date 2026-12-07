function startGame(){
    moveEgg($eggs[0], Math.random() * 10);
    moveEgg($eggs[1], Math.random() * 10);
    moveEgg($eggs[2], Math.random() * 10);

    isEggHunted($eggs[0]);
    isEggHunted($eggs[1]);
    isEggHunted($eggs[2]);

    let theGame = requestAnimationFrame(startGame);
    
    if(lifeScore <= 0){
    cancelAnimationFrame(theGame);
    $("#Start").slideDown(1000);
    h4.text("Game Over Try Again! ^-^")
    }
}

function resetGame(){
    backEgg($eggs[0]);
    backEgg($eggs[1]);
    backEgg($eggs[2]);
    lifeScore = 5;

    $("#LifeScore").text(lifeScore);
    score = 0;
    $(".score").text(score);
}

function moveEgg(egg, speed){
    let topOfEgg = $(egg).offset().top,
    distance = Math.random() * speed + 1,
    bottomOfBasket = $("#Basket").offset().top + $("#Basket").outerHeight(true),
    indexOfEgg = $eggs.index(egg);

    if(topOfEgg <= bottomOfBasket){
        $(egg).offset({
            top: topOfEgg + distance
        })
    }else{
        if(lifeScore > 0){
            backEgg(egg);
            
            $brokenEggs.eq(indexOfEgg).fadeIn(500).delay(500).fadeOut(500);
            $("#LifeScore").text(--lifeScore)
        }
    }

}

function backEgg(egg){
    $(egg).offset({
        top: 150
    });
}

function isEggHunted(egg){
    if(collision(egg, $basket)){
        $(".score").text(++score);
        if(score > highestScore){
            highestScore = score;
            $("#HighestScore").text(highestScore);
            localStorage.setItem("highestScore", highestScore)
        }
        backEgg(egg);
    }
}

function collision(item1, item2){
    let t1 = $(item1).offset().top,
        b1 = t1 + $(item1).outerHeight(true),
        l1 = $(item1).offset().left,
        r1 = l1 + $(item1).outerWidth(true),
        t2 = $(item2).offset().top,
        b2 = t2 + $(item2).outerHeight(true),
        l2 = $(item2).offset().left,
        r2 = l2 + $(item2).outerWidth(true);

        if(b1 < t2 || b2 < t1 || r1 < l2 || r2 < l1){
            return false;
        }

        return true;
}


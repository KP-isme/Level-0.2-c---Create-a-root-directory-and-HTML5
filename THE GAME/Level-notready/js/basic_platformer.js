//Declare my variables

var canvas;
var context;
var timer;
var interval;
var player;
var key = false;
var score = 0;


//setting camera 
var cameraX = 0;
var cameraY = 10000;

//enemy

//enemy variables
var enemy = {
    x: 600,
    y: 400,
    width: 100,
    height: 100,
    speed: 2,
    direction: 1,
    startX: 700,
    distance: 150
};

var gameOver = true;


canvas = document.getElementById("canvas");
context = canvas.getContext("2d");  

player = new GameObject({x:100, y:canvas.height/2-100});

platform0 = new GameObject();
    platform0.width = 10000;
    platform0.x = 10
    platform0.color = "#4f00ce";
    platform0.y = canvas.height-300;
    
platform1 = new GameObject();
    platform1.x = 500; 
    platform1.y = 300;
    platform1.height = 300;
    platform1.color = "#1e72a9";
    
platform2 = new GameObject();
    platform2.width = 100000;
    platform2.x = platform0.width/2;
    platform2.y = platform0.y-400;
    platform2.color = "#4f00ce";

platform3 = new GameObject();
    platform3.width = 10000;
    platform3.x = platform0.width/2;
    platform3.y = platform0.y+220;
    platform3.color = "#4f00ce";

goal = new GameObject({width:24, height:50, x:20, y:platform0.y-100, color:"#65fffa"}); 
coin = new GameObject({width:24, height:50, x:200, y:platform0.y-100, color:"#fde31c"}); 
    

var fX = .85;
var fY = .97;

var gravity = 1;


interval = 1000/60;
timer = setInterval(animate, interval);


function animate()
{
    //move enemy
    if (!gameOver) //stops it from moving after gameover
    {
        enemy.x += enemy.speed * enemy.direction;

        //Change direction
        if (enemy.x >= enemy.startX + enemy.distance)
        {
            enemy.direction = -1;
        }

        if (enemy.x <= enemy.startX)
        {
            enemy.direction = 1;
        }
    }

    //end of enemy code


    if(w && player.canJump && player.vy == 0)
    {
        player.canJump = false;
        player.vy += player.jumpHeight;
    }

    if(a)
    {
        player.vx += -player.ax * player.force;
    }

    if(d)
    {
        player.vx += player.ax * player.force;
    }


    player.vx *= fX;
    player.vy *= fY;
    
    player.vy += gravity;
    
    player.x += Math.round(player.vx);
    player.y += Math.round(player.vy);
    
    platform1.x += platform1.vx;


    while(platform0.hitTestPoint(player.bottom()) && player.vy >= 0)
    {
        player.y--;
        player.vy = 0;
        player.canJump = true;
    }

    while(platform0.hitTestPoint(player.left()) && player.vx <= 0)
    {
        player.x++;
        player.vx = 0;
    }

    while(platform0.hitTestPoint(player.right()) && player.vx >= 0)
    {
        player.x--;
        player.vx = 0;
    }

    while(platform0.hitTestPoint(player.top()) && player.vy <= 0)
    {
        player.y++;
        player.vy = 0;
    }

    while(platform2.hitTestPoint(player.top()) && player.vy <= 0)
    {
        player.y++;
        player.vy = 0;
    }

    while(platform2.hitTestPoint(player.bottom()) && player.vy >= 0)
    {
        player.y--;
        player.vy = 0;
        player.canJump = true;
    }

    while(platform2.hitTestPoint(player.left()) && player.vx <= 0)
    {
        player.x++;
        player.vx = 0;
    }

    while(platform2.hitTestPoint(player.right()) && player.vx >= 0)
    {
        player.x--;
        player.vx = 0;
    }


    while(platform3.hitTestPoint(player.top()) && player.vy <= 0)
    {
        player.y++;
        player.vy = 0;
    }

    while(platform3.hitTestPoint(player.bottom()) && player.vy >= 0)
    {
        player.y--;
        player.vy = 0;
        player.canJump = true;
    }

    while(platform3.hitTestPoint(player.left()) && player.vx <= 0)
    {
        player.x++;
        player.vx = 0;
    }

    while(platform3.hitTestPoint(player.right()) && player.vx >= 0)
    {
        player.x--;
        player.vx = 0;
    }


    //door      ----------------------------------
    if (player.hitTestObject(platform1))
    {
        if (s)
        {
            platform1.x = 10000;
        }
    }

    while(platform1.hitTestPoint(player.top()) && player.vy <= 0)
    {
        player.y++;
        player.vy = 0;
    }

    while(platform1.hitTestPoint(player.bottom()) && player.vy >= 0)
    {
        player.y--;
        player.vy = 0;
        player.canJump = true;
    }

    while(platform1.hitTestPoint(player.left()) && player.vx <= 0)
    {
        player.x++;
        player.vx = 0;
    }

    while(platform1.hitTestPoint(player.right()) && player.vx >= 0)
    {
        player.x--;
        player.vx = 0;
    }


    //---------Objective: Let Me Out!---------------------------------------------------------------------------------------------------- 
    //---------Run this program first.
    //---------Get the pearl to open the door--------------------------------------------------------------------------------------------
    //---------Hint: you'll need a new variable to keep track of the key-----------------------------------------------------------------
    // goal.y = 1000;

    if(player.hitTestObject(goal))
    {
        goal.y = 10000;
        key = true;
    }

    if(player.hitTestObject(coin))
    {
        coin.y = 10000;
        key = true;
        score++;
    }

    if (key && player.hitTestObject(platform1))
    {
        platform1.y = 10000;
    }


    //check collision with enemy
    if (!gameOver &&
        player.x - player.width / 2 < enemy.x + enemy.width / 2 &&
        player.x + player.width / 2 > enemy.x - enemy.width / 2 &&
        player.y - player.height / 2 < enemy.y + enemy.height / 2 &&
        player.y + player.height / 2 > enemy.y - enemy.height / 2)
    {
        gameOver = true;

        //Stop the game
        clearInterval(timer);
    }


    //new stuff for following camera \/ \/ \/
    if (!gameOver)
    {
        cameraX = player.x - canvas.width / 2;
        cameraY = player.y - canvas.height / 2;
    }
    //new stuff for following camera /\ /\ /\


    context.clearRect(0, 0, canvas.width, canvas.height); 

    context.fillStyle = "black";
    context.font = "30px Arial";
    context.textAlign = "left";
    //context.fillText("Score: " + score, 20, 40);


    context.save();

    context.translate(-cameraX, -cameraY); //this is for camera

    platform0.drawRect();
    platform2.drawRect();
    platform1.drawRect();
    platform3.drawRect();


    if (!gameOver)
    {
        player.drawRect();

        //show hit points
        player.drawDebug();
    }

    goal.drawCircle();
    coin.drawCircle();


    //draw enemy
    context.fillStyle = "red";
    context.fillRect(
        enemy.x - enemy.width / 2,
        enemy.y - enemy.height / 2,
        enemy.width,
        enemy.height
    );


    context.restore();


    //display Game Over
    if (gameOver)
    {
        context.fillStyle = "red";
        context.font = "50px Arial";
        context.textAlign = "center";

        context.fillText(
            "NOT READY YET",
            canvas.width / 2,
            canvas.height / 2
        );
    }
}
const canvas = document.getElementById("dino-canvas");
if(canvas){
    const ctx =canvas.getContext("2d");
    const scrtxt=document.getElementById("dino-score");
    const bsttxt=document.getElementById("dino-best");
    const discounttxt =document.getElementById("dino-discount");
    const dinostrt=docuemnt.getElementById("dino-start"
    );












    let Bscore=Number(localStorage.getItem("daorderz-best-score"))||0;
    let score=0;
    let running=false;
    let gameover=false;
    let lasttime=0;
    let spwntimer=0;
    let speed=[5];
    let obstacles=[];








    const gY=175;


    const dino={
        x:55,
        y:gY - 35,
        width:30,
        height:34,
        velocity:0,
        jumping:false,

    };











    //text system? i have to learn this part //
    //OH I FINISHED IT//
    

    bestText.textContent = bestScore;
    function updateDiscount(){
        const disc=Math.min(bestScore/100,20);
        discounttxt.textContent=discount.toFixed(1)+"%";







        const crtdiscount=document.getElementById("cart-discount");
        if(crtdiscount){
            crtdiscount.textContent=discount.toFixed(1)+"%";

        }
    }



    updateDiscount();








    // drawing the dino (might change to an svg or image later ) or even better ascii art :3


    function drawsc(){
        ctx.clearReact(0,0,canvas.width,canvas.height);




        ctx.strokestyl="#686a6b"
        ctx.beginpath();
        ctx.moveTo(0,gY);
        ctx.lineTi(canvas.width,gY);
        ctx.stroke();











        obstacles.forEach(obstacle=>{
            ctx.fillstyle="#999191";
            ctx.fillRect(
                obstacle.x,
                gY-obstacle.height,
                obstacle.width,
                obstacle.height,
            );
        });



        drawdino();



        if(!running && !gameover){
            ctx.fillstyle="#dfdede"
            ctx.font="16px monospace";
            ctx.fillText("Press start to play", 300,95);
            ctx.textAlign="center";
            ctx.fillText("game over",400,90);
            ctx.font="14px monospace";
            ctx.fillText("press start to try again",400,120);
            ctx.textAlign="left";
        }

    }

}
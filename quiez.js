//Maryam Mohebbe//
//12/06/2026//
//Animal quiz game//
"use strict";
//select the variables from HTML for quiz//
const startButton= document.querySelector("#start-button");
const nextButton=document. querySelector("#next-button");
const answerButton=document.querySelectorAll(".quiz-button");
const quizImage=document.querySelector(".quiz-image");
const questionNumber=document.querySelector("#counter");
const quizTitle=document.querySelector("h3");
const quizHeading=document.querySelector("h2");
const answerContainer=document.querySelector(".answer-container");

//storing question and answers//
const question=[
    {image:"./Armadilo.jpg",
    answer:"Armadillo",
    options:["Tiger","Pangolin","Hedgehog","Armadillo"]
},
    {image:"./Bighorn sheep.jpg",
    answer:"Bighorn sheep",
    options:["Tiger","Chital","Bighorn sheep","Rhinoceros"]
},
 {image:"./chital.jpg",
    answer:"Chital",
    options:["Tiger","Chital","Bighorn sheep","Goat"]
},
 {image:"./Hedgehog.jpg",
    answer:"Hedgehog",
    options:["Hedgehog","Raccoon","Mouse","Rhinoceros"]
},
 {image:"./Indian peafowl.jpg",
    answer:"Indian peafowl",
    options:["Falcon","Indian peafowl","Eagle","Owl"]
},
 {image:"./Meerkat.jpg",
    answer:"Meerkat",
    options:["Raccoon","Meerkat","Hedgehog","Rhinoceros"]
},
 {image:"./Koala.jpg",
    answer:"Koala",
    options:["Hedgehog","Raccon","Koala","Red panda"]
},
 {image:"./Red panda.jpg",
    answer:"Red panda",
    options:["Red panda","Chital","Koala","Rhinoceros"]
},
 {image:"./turkey.jpg",
    answer:"Turkey",
    options:["Owl","Peafowl","Turkey","Eagle"]
},
 {image:"./White tiger.jpg",
    answer:"White tiger",
    options:["White tiger","Chital","Bighorn sheep","Lion"]
},
];
 //track the players'score and current question and answer//
 let currentQuestion = 0;
 let score = 0;
 let answered=false;
 //hide the qustion's options and next button at the beginning//
 answerContainer.style.display="none";
 nextButton.style.display="none";
 //display the first question on screen//
 function showQuestion(){
    const current=question[currentQuestion];
    quizImage.src=current.image;
    quizImage.style.display="block"
    questionNumber.textContent=
        "Question " + (currentQuestion + 1) + " of 10";

    quizTitle.textContent="Name this animals!";
    answered=false;
    nextButton.style.display="none";
    //display the question's option//
    answerButton.forEach(function(button,index){
        button.textContent=current.options[index];
        button.disabled=false;
        button.style.backgroundColor="#123F36";   
    });
 }
 //check if selected answer is true or not//
 function checkAnswer(button){
    if (answered===true){
        return;
    }
    answered=true;
    if(button.textContent===question[currentQuestion].answer){
        quizTitle.textContent="correct!";
        button.style.backgroundColor = "#75b776";
        score++;
    }else{
        quizTitle.textContent="Incorrect,the correct answer is "+question[currentQuestion].answer;
        button.style.backgroundColor="#6b1717";
    }
    //disable all answer buttons after selection//
    answerButton.forEach(function (button){
        button.disabled=true;  
    });
    nextButton.style.display="block";
 }
 //listen for clicks on asnwer buttons//
 answerButton.forEach(function (button){button.addEventListener("click",function(){ checkAnswer(button);
          });
    });
    //start the quiz//
    startButton.addEventListener("click",function(){
        startButton.style.display="none";
        answerContainer.style.display="grid";
        showQuestion();
    });

        //showing the next question'buttons//
        nextButton.addEventListener("click", function() {

    if (currentQuestion < question.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        //display the final score//
        quizImage.style.display = "none";
        answerContainer.style.display = "none";
        nextButton.style.display = "none";

        quizHeading.textContent = "Your score: " + score + "/10";

        quizTitle.textContent = "Quiz completed!";

        questionNumber.textContent = "Do you want to play again?";
           
    }

});
    
    
 
 


    

    
 
   
   
   
   
   
   
   
   
   

   

    



    
 
   
   
   
   
   
   
   
   
   

   

    



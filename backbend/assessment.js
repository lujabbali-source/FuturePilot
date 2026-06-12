// FuturePilot Assessment Engine

let questions = [];
let currentQuestion = 0;

let results = {
    careerScores: {},
    learningStyle: null,
    mathScore: 0,
    englishScore: 0,
    universityGoal: null
};

const questionContainer =
document.getElementById("question-container");

const progressText =
document.getElementById("progress-text");

const progressFill =
document.getElementById("progress-fill");

async function loadQuestions(){

    const response =
    await fetch("/backbend/questions.json");

    questions =
    await response.json();

    showQuestion();
}

function showQuestion(){

    if(
        currentQuestion === 19 ||
        currentQuestion === 39 ||
        currentQuestion === 59 ||
        currentQuestion === 79
    ){
        showFlightTransition();
        return;
    }

    const q =
    questions[currentQuestion];

    const progress =
    ((currentQuestion + 1) / questions.length) * 100;

    progressFill.style.width =
    progress + "%";

    let flightName = "";

    if(currentQuestion < 20){

        flightName =
        "Flight 1 — Discover Your Path";

    }else if(currentQuestion < 40){

        flightName =
        "Flight 2 — Explore Your Interests";

    }else if(currentQuestion < 60){

        flightName =
        "Flight 3 — Understand Your Strengths";

    }else if(currentQuestion < 80){

        flightName =
        "Flight 4 — Build Your Profile";

    }else{

        flightName =
        "Flight 5 — Prepare For Takeoff";

    }

    let section = "";

    if(q.type === "interest"){

        section =
        "Career Discovery";

    }else if(q.type === "personality"){

        section =
        "Personality Mapping";

    }else{

        section =
        "Student Profile";

    }

    progressText.innerHTML = `

        <div class="flight-title">
            ${flightName}
        </div>

        <div class="flight-section">
            ${section}
        </div>

        <div class="question-progress">
            Question ${currentQuestion + 1}
            of
            ${questions.length}
        </div>

    `;

    let html = `

        <div class="question-card fade-in">

            <h2>${q.question}</h2>

            <div class="answers">

    `;

    q.answers.forEach((answer,index)=>{

        html += `

            <button
                class="answer-btn"
                onclick="selectAnswer(this, ${index})">

                ${answer.text}

            </button>

        `;

    });

    html += `

            </div>

            <button
                class="skip-btn"
                onclick="skipQuestion()">

                Not Sure

            </button>

        </div>

    `;

    questionContainer.innerHTML =
    html;
}

function selectAnswer(button,index){

    button.style.borderColor =
    "#00FFB3";

    button.style.boxShadow =
    "0 0 25px rgba(0,255,179,.8)";

    button.style.background =
    "rgba(0,255,179,.15)";

    button.classList.add("selected");

    const q =
    questions[currentQuestion];

    const answer =
    q.answers[index];

    if(answer.scores){

        Object.keys(answer.scores)
        .forEach(career=>{

            if(!results.careerScores[career]){

                results.careerScores[career] = 0;

            }

            results.careerScores[career] +=
            answer.scores[career];

        });

    }

    if(answer.learningStyle){

        results.learningStyle =
        answer.learningStyle;

    }

    if(answer.math){

        results.mathScore +=
        answer.math;

    }

    if(answer.english){

        results.englishScore +=
        answer.english;

    }

    if(answer.universityGoal){

        results.universityGoal =
        answer.universityGoal;

    }

    setTimeout(()=>{

        currentQuestion++;

        if(
            currentQuestion <
            questions.length
        ){

            showQuestion();

        }else{

            finishAssessment();

        }

    },500);
}

function skipQuestion(){

    currentQuestion++;

    if(
        currentQuestion <
        questions.length
    ){

        showQuestion();

    }else{

        finishAssessment();

    }
}

function showFlightTransition(){

    const flightNumber =
    Math.floor(currentQuestion / 20) + 1;

    questionContainer.innerHTML = `

<div class="flight-complete">

    <div class="radar-bg"></div>

    <div class="radar-sweep"></div>

    <div class="stars"></div>

    <div class="flight-header">

        <div class="flight-label">
            FLIGHT ${flightNumber}
        </div>

        <h1>COMPLETED</h1>

        <p>
            Great job! You've completed this stage of your journey.
        </p>

    </div>

    <div class="flight-dot"></div>

    <button
        class="answer-btn"
        onclick="continueFlight()">

        Continue Journey →

    </button>

</div>

`;
}

function continueFlight(){

    console.log(
        "CONTINUE CLICKED",
        currentQuestion
    );

    currentQuestion++;

    showQuestion();
}

function finishAssessment(){

    const sortedCareers =
    Object.entries(
        results.careerScores
    )
    .sort((a,b)=>b[1]-a[1]);

    const topCareer =
    sortedCareers[0];

    const total =
    topCareer[1];

    const matches =
    sortedCareers.slice(0,5)
    .map(career=>{

        return {

            career:career[0],

            score:Math.round(
                (career[1]/total)*100
            )

        };

    });

    let mathLevel =
    "Beginner";

    if(results.mathScore >= 4)
        mathLevel = "Intermediate";

    if(results.mathScore >= 5)
        mathLevel = "Advanced";

    let englishLevel =
    "Beginner";

    if(results.englishScore >= 3)
        englishLevel = "Intermediate";

    if(results.englishScore >= 5)
        englishLevel = "Advanced";

    const assessmentResult = {

        topCareer:
        topCareer[0],

        careerMatches:
        matches,

        learningStyle:
        results.learningStyle,

        mathLevel:
        mathLevel,

        englishLevel:
        englishLevel,

        universityGoal:
        results.universityGoal

    };

    localStorage.setItem(
        "futurePilotResults",
        JSON.stringify(
            assessmentResult
        )
    );

    localStorage.setItem(
        "selectedCareer",
        topCareer[0]
    );

    localStorage.setItem(
        "academicLevel",
        `${mathLevel} / ${englishLevel}`
    );

    window.location.href =
    "/flightplan";
}

loadQuestions();
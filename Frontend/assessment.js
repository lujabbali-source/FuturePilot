// FuturePilot Assessment Engine
const careerMap = {

    TECH: [
        "Software Engineering",
        "Artificial Intelligence",
        "Data Science",
        "Cybersecurity",
        "Computer Science",
        "UX/UI Design",
        "Game Development",
        "Cloud Engineering"
    ],

    HEALTH: [
        "Medicine",
        "Nursing",
        "Dentistry",
        "Psychology",
        "Veterinary Medicine",
        "Physiotherapy"
    ],

    SOCIAL: [
        "Law",
        "Political Science",
        "International Relations",
        "Journalism",
        "Education"
    ],

    BUSINESS: [
        "Business Administration",
        "Finance",
        "Economics",
        "Marketing",
        "Accounting"
    ],

    SCIENCE: [
        "Biology",
        "Chemistry",
        "Physics",
        "Mathematics",
        "Astronomy"
    ],

    ARTS: [
        "Graphic Design",
        "Industrial Design",
        "Music",
        "Literature",
        "History"
    ],

    ENVIRONMENT: [
        "Environmental Engineering",
        "Agronomy",
        "Agroindustry"
    ]

};
let questions = [];
let currentQuestion = 0;

let results = {

   clusters: {
    TECH: 0,
    HEALTH: 0,
    BUSINESS: 0,
    SCIENCE: 0,
    ARTS: 0,
    SOCIAL: 0,
    ENVIRONMENT: 0
},

    learningStyle: null,

    mathScore: 0,

    englishScore: 0,

    teamwork: 0,

    creativity: 0,

    problemSolving: 0,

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
    await fetch("/Frontend/questions.json");

    questions =
    await response.json();

    showQuestion();
}

function showQuestion(){

    if(
        currentQuestion === 9 ||
        currentQuestion === 19 ||
        currentQuestion === 29 ||
        currentQuestion === 39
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

    if(currentQuestion < 10){

        flightName =
        "Flight 1 — Discover Your Path";

    }else if(currentQuestion < 20){

        flightName =
        "Flight 2 — Explore Your Interests";

    }else if(currentQuestion < 30){

        flightName =
        "Flight 3 — Understand Your Strengths";

    }else if(currentQuestion < 40){

        flightName =
        "Flight 4 — Build Your Profile";

    }else if(currentQuestion < 50){

        flightName =
        "Flight 5 — You have reached your destination!";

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

if(answer.cluster){

    const cluster =
    answer.cluster.toUpperCase();

    if(results.clusters[cluster] !== undefined){

        results.clusters[cluster]++;

    }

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
    Math.floor(currentQuestion / 10) + 1;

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

    const sortedClusters =
Object.entries(results.clusters)
.sort((a,b)=>b[1]-a[1]);

const strongestCluster =
sortedClusters[0][0];

const recommendedCareers =
careerMap[strongestCluster];

const topCareer =
recommendedCareers[0];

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

    topCareer,

    cluster:
    strongestCluster,

    recommendedCareers,

    learningStyle:
    results.learningStyle,

    mathLevel,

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
    topCareer
);

    localStorage.setItem(
        "academicLevel",
        `${mathLevel} / ${englishLevel}`
    );

    window.location.href =
    "/flightplan";
}

loadQuestions();
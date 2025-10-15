const quizData = [
    {
        type: "identification",
        question: "What economic measure represents the output of goods and services produced by a nation in a given time?",
        answer: "gross national product",
        acceptableAnswers: ["gross national product", "gnp"]
    },
    {
        type: "identification",
        question: "What term describes physical objects that we can touch, feel, or see?",
        answer: "goods",
        acceptableAnswers: ["goods", "good"]
    },
    {
        type: "identification",
        question: "What process converts raw materials into a form of more value for consumers?",
        answer: "manufacturing",
        acceptableAnswers: ["manufacturing", "production"]
    },
    {
        type: "identification",
        question: "What management function works in a complex environment affected by government regulation, economy, competition, and quality?",
        answer: "operations management",
        acceptableAnswers: ["operations management", "operations"]
    },
    {
        type: "identification",
        question: "What term describes businesses that perform useful functions like banking and medical care?",
        answer: "services",
        acceptableAnswers: ["services", "service"]
    },
    {
        question: "List the 5 basic manufacturing strategies:",
        answer: "engineer-to-order, make-to-order, configure-to-order, assemble-to-order, make-to-stock",
        acceptableAnswers: ["engineer-to-order make-to-order configure-to-order assemble-to-order make-to-stock"]
    },
    {
        question: "Name the 8 wastes (DOWNTIME):",
        answer: "defects, overproduction, waiting time, non-utilized talent, transportation, inventory excess, motion waste, excess processing",
        acceptableAnswers: ["defects overproduction waiting time non-utilized talent transportation inventory excess motion waste excess processing"]
    },
    {
        question: "List the 4 main objectives for maximum profit:",
        answer: "best customer service, lowest production costs, lowest inventory investment, lowest distribution costs",
        acceptableAnswers: ["best customer service lowest production costs lowest inventory investment lowest distribution costs"]
    },
    {
        question: "List the 5 characteristics customers expect in products and services:",
        answer: "fair price, higher quality products and services, delivery lead time, better presale and after-sale service, product and volume flexibility",
        acceptableAnswers: ["fair price higher quality products and services delivery lead time better presale and after-sale service product and volume flexibility"]
    },
    {
        question: "List the 6 major challenges in today's production control environment:",
        answer: "customers that are rarely satisfied, supply chain that is large and must be managed, product life cycle that is getting shorter and shorter, vast amount of data, emphasis on profit margins that are more squeezed, increasing number of alternatives",
        acceptableAnswers: ["customers that are rarely satisfied supply chain that is large and must be managed product life cycle that is getting shorter and shorter vast amount of data emphasis on profit margins that are more squeezed increasing number of alternatives"]
    },
    {
        question: "List the 4 basic strategies used in developing a production plan:",
        answer: "chase strategy, production leveling, subcontracting, hybrid strategy",
        acceptableAnswers: ["chase strategy production leveling subcontracting hybrid strategy"]
    },
    {
        question: "Name the 2 key characteristics of the Chase Strategy:",
        answer: "producing amounts demanded at any given time, inventory levels remain stable while production varies",
        acceptableAnswers: ["producing amounts demanded at any given time inventory levels remain stable while production varies"]
    },
    {
        question: "List the 4 main types of forecasting techniques mentioned:",
        answer: "qualitative techniques, quantitative techniques, extrinsic forecasting techniques, intrinsic forecasting techniques",
        acceptableAnswers: ["qualitative techniques quantitative techniques extrinsic forecasting techniques intrinsic forecasting techniques"]
    },
    {
        question: "Name the 3 elements that qualitative techniques are based on:",
        answer: "judgment, intuition, informed opinions",
        acceptableAnswers: ["judgment intuition informed opinions"]
    },
    {
        question: "List the 2 types of data used in Moving Averages example:",
        answer: "three periods, six periods",
        acceptableAnswers: ["three periods six periods"]
    },
    {
        question: "Name the 2 key characteristics of Intrinsic Forecasting Techniques:",
        answer: "uses historical data, data recorded in company",
        acceptableAnswers: ["uses historical data data recorded in company"]
    },
    {
        question: "List the 4 types of demand patterns mentioned:",
        answer: "trend, seasonality, random variation, cycle",
        acceptableAnswers: ["trend seasonality random variation cycle"]
    },
    {
        question: "Name the 2 classifications of demand pattern shapes:",
        answer: "stable, dynamic",
        acceptableAnswers: ["stable dynamic"]
    },
    {
        question: "List the 2 types of demand relationships:",
        answer: "dependent demand, independent demand",
        acceptableAnswers: ["dependent demand independent demand"]
    },
    {
        question: "Name the 3 characteristics of cyclical demand pattern:",
        answer: "spans several years, wavelike increases, wavelike decreases",
        acceptableAnswers: ["spans several years wavelike increases wavelike decreases"]
    },
    {
        type: "identification",
        question: "What area of regulation deals with ensuring safe working conditions and product safety?",
        answer: "safety",
        acceptableAnswers: ["safety", "safety regulation"]
    },
    {
        type: "identification",
        question: "What type of economic condition causes demand for many products to decrease?",
        answer: "recession",
        acceptableAnswers: ["recession", "economic recession"]
    },
    {
        type: "identification",
        question: "What business practice involves obtaining materials or products from international suppliers?",
        answer: "worldwide sourcing",
        acceptableAnswers: ["worldwide sourcing", "global sourcing"]
    },
    {
        type: "identification",
        question: "What two types of customers are mentioned as becoming more demanding?",
        answer: "consumers and industrial customers",
        acceptableAnswers: ["consumers and industrial customers", "industrial and consumers"]
    },
    {
        type: "identification",
        question: "What regulatory aspect deals with companies' financial obligations to the government?",
        answer: "taxation",
        acceptableAnswers: ["taxation", "tax"]
    },
    {
        type: "identification",
        question: "What is the preliminary step that must be done before planning?",
        answer: "forecasting",
        acceptableAnswers: ["forecasting", "forecast"]
    },
    {
        type: "identification",
        question: "What function recognizes and manages all demands for products and services?",
        answer: "demand management",
        acceptableAnswers: ["demand management"]
    },
    {
        type: "identification",
        question: "What process begins when a customer's order is received?",
        answer: "order processing",
        acceptableAnswers: ["order processing"]
    },
    {
        type: "identification",
        question: "What approach establishes a relationship between trading partners in supply chain?",
        answer: "collaborative planning forecasting and replenishment",
        acceptableAnswers: ["collaborative planning forecasting and replenishment", "cpfr"]
    },
    {
        type: "identification",
        question: "What type of forecasting must be made for the strategic plan, business plan, and master production schedule?",
        answer: "demand forecasting",
        acceptableAnswers: ["demand forecasting", "demand forecast"]
    },
    {
        question: "List the 3 key concepts related to seasonal demand patterns:",
        answer: "seasonal pattern, seasonal index, deseasonalized demand",
        acceptableAnswers: ["seasonal pattern seasonal index deseasonalized demand"]
    },
    {
        question: "Name the 2 characteristics of deseasonalized demand:",
        answer: "average demand, averages out seasonality",
        acceptableAnswers: ["average demand averages out seasonality"]
    },
    {
        question: "List the 2 types of demand patterns mentioned in seasonality:",
        answer: "seasonal demand, periodic demand",
        acceptableAnswers: ["seasonal demand periodic demand"]
    },
    {
        type: "identification",
        question: "What type of variation occurs when actual demand varies around the average demand in a given period?",
        answer: "random variation",
        acceptableAnswers: ["random variation", "random"]
    },
    {
        type: "identification",
        question: "When random variation shows an average error of zero, what does this indicate about the forecast?",
        answer: "average forecast was correct",
        acceptableAnswers: ["average forecast was correct", "forecast was correct", "no bias"]
    },
    {
        type: "identification",
        question: "What term describes products that show little variation in their demand pattern?",
        answer: "stable demand",
        acceptableAnswers: ["stable demand", "stable"]
    },
    {
        type: "truefalse",
        question: "A Tracking Signal monitors the quality of the forecast by comparing cumulative sum of forecast errors to mean absolute deviation.",
        answer: "true",
        acceptableAnswers: ["true", "t"]
    },
    {
        type: "truefalse",
        question: "There is only one procedure for calculating Tracking Signal in forecasting.",
        answer: "false",
        acceptableAnswers: ["false", "f"]
    },
    {
        type: "truefalse",
        question: "The simplest Tracking Signal calculation uses mean absolute deviation.",
        answer: "true",
        acceptableAnswers: ["true", "t"]
    },
    {
        type: "truefalse",
        question: "Backlog represents orders that are late or past due for delivery.",
        answer: "false",
        acceptableAnswers: ["false", "f"]
    },
    {
        type: "truefalse",
        question: "Backlog orders are normally meant for future delivery.",
        answer: "true",
        acceptableAnswers: ["true", "t"]
    },
    {
        type: "truefalse",
        question: "WIP inventory must be purchased at the end of production.",
        answer: "false",
        acceptableAnswers: ["false", "f"]
    },
    {
        type: "truefalse",
        question: "The value of WIP is estimated to be one half the final value.",
        answer: "true",
        acceptableAnswers: ["true", "t"]
    },
    {
        type: "truefalse",
        question: "Reducing inventory time in production helps reduce costs associated with WIP investment.",
        answer: "true",
        acceptableAnswers: ["true", "t"]
    },
    {
        type: "truefalse",
        question: "Labor, materials and overhead are applied to goods only at specific points during production.",
        answer: "false",
        acceptableAnswers: ["false", "f"]
    }
    // Add more enumeration questions here
];

let currentQuestion = 0;
let score = {
    identification: 0,
    truefalse: 0,
    enumeration: 0
};

function loadQuestion() {
    const question = quizData[currentQuestion];
    const questionElement = document.getElementById('question');
    const answerInput = document.getElementById('answer-input');
    const typeElement = document.getElementById('type');
    const hintElement = document.getElementById('hint');
    
    // Set question type display
    typeElement.textContent = getQuestionTypeDisplay(question.type);
    
    // Update input placeholder and hint based on type
    if (question.type === "truefalse") {
        answerInput.placeholder = "Type 'true' or 'false' (or 't' or 'f')";
        hintElement.textContent = "Answer with 'true/false' or 't/f'";
    } else if (question.type === "identification") {
        answerInput.placeholder = "Type your answer here...";
        hintElement.textContent = "Enter the specific term";
    } else {
        answerInput.placeholder = "Separate multiple answers with commas";
        hintElement.textContent = "List all items, separated by commas";
    }
    
    // Show question number within its type category
    const typeQuestions = quizData.filter(q => q.type === question.type);
    const currentTypeIndex = typeQuestions.findIndex(q => q === question) + 1;
    const totalTypeQuestions = typeQuestions.length;
    
    questionElement.textContent = `${currentTypeIndex}. ${question.question}`;
    document.getElementById('current').textContent = currentQuestion + 1;
    document.getElementById('total').textContent = quizData.length;
    document.getElementById('type-progress').textContent = `${currentTypeIndex}/${totalTypeQuestions}`;
    
    answerInput.value = '';
}

function getQuestionTypeDisplay(type) {
    switch(type) {
        case "identification": return "IDENTIFICATION";
        case "truefalse": return "TRUE OR FALSE";
        default: return "ENUMERATION";
    }
}

function showResults() {
    const container = document.getElementById('quiz-container');
    const totalScore = score.identification + score.truefalse + score.enumeration;
    const totalQuestions = quizData.length;
    const percentage = (totalScore / totalQuestions) * 100;
    
    container.innerHTML = `
        <h2>Quiz Complete!</h2>
        <div class="results">
            <div class="score-breakdown">
                <p>Identification: ${score.identification} out of ${quizData.filter(q => q.type === "identification").length}</p>
                <p>True/False: ${score.truefalse} out of ${quizData.filter(q => q.type === "truefalse").length}</p>
                <p>Enumeration: ${score.enumeration} out of ${quizData.filter(q => !q.type || q.type === "enumeration").length}</p>
                <p class="total">Total Score: ${totalScore} out of ${totalQuestions} (${percentage.toFixed(2)}%)</p>
            </div>
            <p class="message">
                ${getScoreMessage(percentage)}
            </p>
        </div>
        <button id="retry" onclick="resetQuiz()">Try Again</button>
    `;
}

function getScoreMessage(percentage) {
    if (percentage === 100) return 'Perfect! Excellent work! 🎉';
    if (percentage >= 80) return 'Great job! Almost there! 💪';
    if (percentage >= 60) return 'Good effort! Keep practicing! 📚';
    return 'Keep studying! You can do better! 💡';
}

function checkAnswer() {
    const question = quizData[currentQuestion];
    const userAnswer = document.getElementById('answer-input').value.trim().toLowerCase();
    let isCorrect = false;

    switch(question.type) {
        case "truefalse":
            isCorrect = question.acceptableAnswers.includes(userAnswer);
            if (isCorrect) score.truefalse++;
            break;
        case "identification":
            isCorrect = question.acceptableAnswers.includes(userAnswer);
            if (isCorrect) score.identification++;
            break;
        default:
            const userAnswers = userAnswer.split(',').map(item => item.trim());
            const requiredAnswers = question.acceptableAnswers[0].split(' ');
            isCorrect = requiredAnswers.every(answer => 
                userAnswers.some(userAns => userAns.toLowerCase() === answer.toLowerCase())
            );
            if (isCorrect) score.enumeration++;
    }

    showFeedback(isCorrect, question.answer);
}

function showFeedback(isCorrect, correctAnswer) {
    const feedbackElement = document.createElement('div');
    feedbackElement.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    feedbackElement.innerHTML = `
        <p>${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</p>
        ${!isCorrect ? `<p>Correct answer: ${correctAnswer}</p>` : ''}
    `;
    
    document.body.appendChild(feedbackElement);
    
    setTimeout(() => {
        document.body.removeChild(feedbackElement);
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 2000);
}

function resetQuiz() {
    currentQuestion = 0;
    score = {
        identification: 0,
        truefalse: 0,
        enumeration: 0
    };
    window.location.reload();
}

// Event Listeners
document.getElementById('submit').addEventListener('click', checkAnswer);
document.getElementById('answer-input').addEventListener('keyup', (e) => {
    if (e.key === 'Enter') checkAnswer();
});

// Start the quiz
loadQuestion();
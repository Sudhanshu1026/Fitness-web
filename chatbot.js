/* ================= FIT HUB CHATBOT ================= */

const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotWindow = document.getElementById("chatbot-window");
const chatbotClose = document.getElementById("chatbot-close");
const chatbotMessages = document.getElementById("chatbot-messages");
const chatbotOptions = document.getElementById("chatbot-options");


// ======================================================
// FAQ DATA
// ======================================================

const faq = {

  "About FitHub": {

    "What is FitHub?":
      "FitHub is a fitness platform focused on smart, science-based and result-driven fitness.",

    "What does FitHub offer?":
      "FitHub offers membership plans, fitness classes and guidance from fitness professionals.",

    "Why should I join FitHub?":
      "FitHub is designed to make fitness accessible, enjoyable and transformational.",

    "Who are the fitness experts at FitHub?":
      "FitHub features Gaurav Taneja, Saket Gokhale and Namrata Purohit."
  },


  "Membership Plans": {

    "What membership plans are available?":
      "FitHub offers 1 Month, 3 Month, 6 Month, 8 Month, 12 Month, 16 Month and Lifetime VIP memberships.",

    "What is the 1 Month plan?":
      "The 1 Month Basic Fitness plan is an entry-level fitness package. Price: ₹1,500.",

    "What is the 3 Month plan?":
      "The 3 Month Silver Strength plan is designed for moderate fitness. Price: ₹4,200.",

    "What is the 6 Month plan?":
      "The 6 Month Comprehensive Plan provides an extended fitness package. Price: ₹7,800.",

    "What is the 8 Month plan?":
      "The 8 Month Platinum Performance plan is a top-tier fitness regimen. Price: ₹10,000.",

    "What is the 12 Month plan?":
      "The 12 Month Flexible Access plan provides customizable gym visits. Price: ₹13,500.",

    "What is the 16 Month plan?":
      "The 16 Month Family Fitness plan is designed as a group membership option. Price: ₹17,000.",

    "What is the Lifetime plan?":
      "The LIFE TIME VIP Elite plan provides an exclusive fitness experience. Price: ₹25,000.",

    "Which plan is the cheapest?":
      "The 1 Month Basic Fitness plan costs ₹1,500.",

    "How much is the Lifetime membership?":
      "The LIFE TIME VIP Elite membership costs ₹25,000."
  },


  "Fitness Classes": {

    "What classes are available?":
      "FitHub offers Strength Training, HIIT, Yoga Flow, Cross Training and Cardio Blast.",

    "What is Strength Training?":
      "Strength Training focuses on building muscle and power. It is scheduled Monday, Wednesday and Friday.",

    "What is HIIT?":
      "HIIT means High Intensity Fat Burn. It is scheduled Tuesday, Thursday and Saturday.",

    "What is Yoga Flow?":
      "Yoga Flow focuses on flexibility and mindfulness. It is available daily in the morning.",

    "What is Cross Training?":
      "Cross Training focuses on full-body conditioning. It is scheduled Monday and Thursday.",

    "What is Cardio Blast?":
      "Cardio Blast focuses on endurance and stamina and is scheduled in the evenings.",

    "When is Strength Training?":
      "Strength Training is available Monday, Wednesday and Friday.",

    "When is HIIT?":
      "HIIT is available Tuesday, Thursday and Saturday.",

    "When is Yoga Flow?":
      "Yoga Flow is available every morning.",

    "When is Cross Training?":
      "Cross Training is available Monday and Thursday.",

    "When is Cardio Blast?":
      "Cardio Blast is available in the evenings."
  },


  "Trainers": {

    "Who is Gaurav Taneja?":
      "Gaurav Taneja is featured at FitHub as a 2019 Weight Lifting Champion.",

    "Who is Saket Gokhale?":
      "Saket Gokhale is featured at FitHub as a 2022 BodyBuilding Champion.",

    "Who is Namrata Purohit?":
      "Namrata Purohit is featured at FitHub as a Professional Fitness Coach.",

    "Who are the FitHub trainers?":
      "The trainers featured on FitHub are Gaurav Taneja, Saket Gokhale and Namrata Purohit."
  },


  "Fitness Goals": {

    "What fitness goals are supported?":
      "The membership form supports Weight Loss, Muscle Gain, Strength and General Fitness.",

    "Can I join for weight loss?":
      "Yes. Weight Loss is one of the fitness goals available during registration.",

    "Can I join for muscle gain?":
      "Yes. Muscle Gain is one of the fitness goals available during registration.",

    "Can I join for strength training?":
      "Yes. Strength is one of the fitness goals available during registration.",

    "Can I join for general fitness?":
      "Yes. General Fitness is one of the available fitness goals."
  },


  "Experience Levels": {

    "Which experience levels are available?":
      "The registration form supports Beginner, Intermediate and Advanced experience levels.",

    "Can beginners join FitHub?":
      "Yes. Beginner is one of the experience levels available during registration.",

    "Can intermediate users join?":
      "Yes. Intermediate is one of the available experience levels.",

    "Can advanced users join?":
      "Yes. Advanced is one of the available experience levels."
  },


  "Registration & Payment": {

    "How can I register?":
      "Choose a membership plan or class, open the membership form, enter your details, complete the payment information and submit the form.",

    "What information is required for registration?":
      "The form asks for your full name, age, phone, email, height, weight, gender, BMI, fitness goal and experience level.",

    "Do I need to select a membership plan?":
      "Yes. You need to select a membership plan during registration.",

    "Can I select a fitness class?":
      "Yes. You can select a class from the available FitHub classes.",

    "How do I make the payment?":
      "The membership form provides a QR code for payment. After payment, enter your Transaction ID and upload the payment proof.",

    "What is a Transaction ID?":
      "It is the transaction reference associated with your payment. Enter it in the Transaction ID field in the membership form.",

    "Do I need payment proof?":
      "Yes. The membership form requires payment proof along with the Transaction ID before submission.",

    "What happens after payment?":
      "Enter your Transaction ID and upload your payment proof. Once the required payment information is provided, you can proceed with verification and submission.",

    "Where can I register?":
      "You can register through the Membership section of the FitHub website."
  },


  "Contact & Help": {

    "How can I contact FitHub?":
      "You can use the contact form available in the Contact section of the FitHub website.",

    "Where is the contact form?":
      "The contact form is available in the Contact section of the FitHub website.",

    "What can I ask this assistant?":
      "I can answer questions about FitHub, membership plans, classes, trainers, fitness goals, experience levels and registration.",

    "Can you answer questions outside FitHub?":
      "I'm a FitHub-focused assistant, so I can only help with FitHub-related information."
  }

};


// ======================================================
// OPEN / CLOSE
// ======================================================

chatbotToggle.addEventListener("click", () => {

  chatbotWindow.classList.toggle("active");

});


chatbotClose.addEventListener("click", () => {

  chatbotWindow.classList.remove("active");

});


// ======================================================
// ADD MESSAGE
// ======================================================

function addMessage(message, type = "bot") {

  const messageDiv = document.createElement("div");

  messageDiv.classList.add(
    type === "user"
      ? "user-message"
      : "bot-message"
  );

  messageDiv.innerHTML = message;

  chatbotMessages.appendChild(messageDiv);

  chatbotMessages.scrollTop =
    chatbotMessages.scrollHeight;
}


// ======================================================
// TYPING INDICATOR
// ======================================================

function showTyping(callback) {

  const typingMessage =
    document.createElement("div");

  typingMessage.classList.add("bot-message");

  typingMessage.id =
    "typing-indicator";

  typingMessage.innerHTML = `
    FitHub Assistant is typing...
    <br>
    <span class="typing-dots">● ● ●</span>
  `;

  chatbotMessages.appendChild(typingMessage);

  chatbotMessages.scrollTop =
    chatbotMessages.scrollHeight;


  setTimeout(() => {

    typingMessage.remove();

    callback();

  }, 1000);

}


// ======================================================
// MAIN CATEGORIES
// ======================================================

function showCategories() {

  chatbotOptions.innerHTML = "";


  Object.keys(faq).forEach(category => {

    const button =
      document.createElement("button");

    button.classList.add(
      "chatbot-option"
    );

    button.textContent =
      category;


    button.addEventListener(
      "click",
      () => {

        showQuestions(category);

      }
    );


    chatbotOptions.appendChild(button);

  });


  addNavigationButtons();

}


// ======================================================
// QUESTIONS
// ======================================================

function showQuestions(category) {

  chatbotOptions.innerHTML = "";


  const questions =
    faq[category];


  Object.keys(questions).forEach(question => {

    const button =
      document.createElement("button");


    button.classList.add(
      "chatbot-option"
    );


    button.textContent =
      question;


    button.addEventListener(
      "click",
      () => {

        addMessage(
          question,
          "user"
        );


        showTyping(() => {

          addMessage(
            questions[question],
            "bot"
          );

        });

      }
    );


    chatbotOptions.appendChild(button);

  });


  // Back button

  const backButton =
    document.createElement("button");

  backButton.classList.add(
    "chatbot-option"
  );

  backButton.textContent =
    "← Back to Categories";


  backButton.addEventListener(
    "click",
    () => {

      showCategories();

    }
  );


  chatbotOptions.appendChild(
    backButton
  );

}


// ======================================================
// WEBSITE NAVIGATION
// ======================================================

function addNavigationButtons() {

  const navTitle =
    document.createElement("div");

  navTitle.style.color =
    "#f6ba53";

  navTitle.style.fontSize =
    "11px";

  navTitle.style.marginTop =
    "5px";

  navTitle.textContent =
    "Quick Navigation";

  chatbotOptions.appendChild(
    navTitle
  );


  createNavigationButton(
    "💳 View Membership Plans",
    "membership-id"
  );


  createNavigationButton(
    "🏋️ View Classes",
    "classes-id"
  );


  createNavigationButton(
    "👤 View Trainers",
    "Trainers-id"
  );


  createNavigationButton(
    "ℹ️ About FitHub",
    "Aboutus-id"
  );


  createNavigationButton(
    "📩 Contact Us",
    "contact-id"
  );

}


// ======================================================
// CREATE NAVIGATION BUTTON
// ======================================================

function createNavigationButton(
  text,
  sectionId
) {

  const button =
    document.createElement("button");


  button.classList.add(
    "chatbot-option",
    "chatbot-nav-button"
  );


  button.textContent =
    text;


  button.addEventListener(
    "click",
    () => {

      chatbotWindow.classList.remove(
        "active"
      );


      const section =
        document.getElementById(
          sectionId
        );


      if (section) {

        section.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    }
  );


  chatbotOptions.appendChild(
    button
  );

}


// ======================================================
// INITIALIZE
// ======================================================

showCategories();


/* ================= END FIT HUB CHATBOT ================= */
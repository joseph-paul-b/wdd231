// ---------- Learning Topic Descriptions ----------

const learningTopic = document.querySelector("#learning-topic");
const topicDescription = document.querySelector("#topic-description");

learningTopic.addEventListener("change", function () {

    if (learningTopic.value === "Human Body") {
        topicDescription.textContent = "Learn about the major systems of the human body and how they work together.";

    } else if (learningTopic.value === "Diseases") {
        topicDescription.textContent = "Learn about disease causes, symptoms, risk factors, and their effects on the body.";

    } else if (learningTopic.value === "Prevention") {
        topicDescription.textContent = "Explore healthy habits, hygiene, and general ways to reduce disease risks.";

    } else {
        topicDescription.textContent = "";
    }

});
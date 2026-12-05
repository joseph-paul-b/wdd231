// ---------- Form Submission ----------

const urlParams = new URLSearchParams(window.location.search);

const name = urlParams.get("name");
const email = urlParams.get("email");
const topic = urlParams.get("topic");
const message = urlParams.get("message");

const formResults = document.querySelector("#form-results");

// Display submitted information

const nameParagraph = document.createElement("p");
nameParagraph.textContent = "Name: " + name;
formResults.appendChild(nameParagraph);

const emailParagraph = document.createElement("p");
emailParagraph.textContent = "Email: " + email;
formResults.appendChild(emailParagraph);

const topicParagraph = document.createElement("p");
topicParagraph.textContent = "Learning Topic: " + topic;
formResults.appendChild(topicParagraph);

const messageParagraph = document.createElement("p");
messageParagraph.textContent = "Message: " + message;
formResults.appendChild(messageParagraph);
const WEBHOOK = "https://msmx9013.tail50d2b2.ts.net/webhook/ai-chat";

// const WEBHOOK = "https://msmx9013.tail50d2b2.ts.net/webhook-test/ai-chat";

let mode = "chat";

const chatBtn = document.getElementById("chatBtn");
const codeBtn = document.getElementById("codeBtn");
const sendBtn = document.getElementById("sendBtn");
const message = document.getElementById("message");
const chatBox = document.getElementById("chatBox");

const fileInput = document.getElementById("fileInput");

let selectedFile = null;

// =========================
// File Upload
// =========================

fileInput.addEventListener("change", () => {

    selectedFile = fileInput.files[0];

    if (selectedFile) {

        addMessage(
            "📎 " + selectedFile.name,
            "user"
        );

    }

});

// =========================
// Model Buttons
// =========================

chatBtn.onclick = () => {

    mode = "chat";

    chatBtn.classList.add("active");

    codeBtn.classList.remove("active");

};

codeBtn.onclick = () => {

    mode = "code";

    codeBtn.classList.add("active");

    chatBtn.classList.remove("active");

};

// =========================
// Add Chat Bubble
// =========================

function addMessage(text, type) {

    const div = document.createElement("div");

    div.className = "message " + type;

    div.innerHTML = `<div class="bubble">${text}</div>`;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;

}

// =========================
// Send Message
// =========================

async function sendMessage() {

    const text = message.value.trim();

    if (text === "" && !selectedFile)
        return;

    if (text !== "") {

        addMessage(text, "user");

    }

    message.value = "";

    addMessage("Thinking...", "ai");

    const thinking = document.querySelectorAll(".ai");

    const current = thinking[thinking.length - 1];

    try {

        const formData = new FormData();

        formData.append("mode", mode);

        formData.append("message", text);

        if (selectedFile) {

            formData.append("file", selectedFile);

        }

        const response = await fetch(WEBHOOK, {

            method: "POST",

            body: formData

        });

        const data = await response.json();

        current.querySelector(".bubble").innerText =
            data.output || data.message || JSON.stringify(data);

    }
    catch (err) {

        current.querySelector(".bubble").innerText =
            "❌ Connection Failed";

        console.error(err);

    }

    selectedFile = null;

    fileInput.value = "";

}

// =========================
// Events
// =========================

sendBtn.onclick = sendMessage;

message.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        sendMessage();

    }

});
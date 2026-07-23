let input = document.getElementById("messageInput");
let addBtn = document.getElementById("addBtn");
let clearBtn = document.getElementById("clearBtn");
let count = document.getElementById("count");
let status = document.getElementById("status");
let messageBox = document.getElementById("messageBox");

let messages = [];
input.addEventListener("input", function () {

    count.textContent =
        "Character Count: " + input.value.length;

});
addBtn.addEventListener("click", function () {

    let msg = input.value;

    let promise = new Promise(function (resolve, reject) {

        if (msg.length >= 3) {
            resolve(msg);
        }
        else {
            reject("Message must contain at least 3 characters");
        }

    });


    promise
        .then(function (data) {

            status.textContent =
                "Message Added Successfully";

            messages.push(data);

            displayMessages();

            input.value = "";
            count.textContent =
                "Character Count: 0";

        })

        .catch(function (error) {

            status.textContent = error;

        });

});

function displayMessages() {

    messageBox.innerHTML = "";

    messages.forEach(function (msg, index) {

        let div = document.createElement("div");

        div.className = "message";

        div.textContent = msg;

        messageBox.appendChild(div);

        setTimeout(function () {

            if (messages.includes(msg)) {

                messages.splice(index, 1);

                displayMessages();

                status.textContent =
                    "Message Expired";
            }

        }, 10000);

    });

}-
clearBtn.addEventListener("click", function () {

    messages = [];

    messageBox.innerHTML = "";

    status.textContent =
        "All Messages Cleared";

});
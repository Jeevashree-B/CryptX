
// =====================================
// INTERACTIVE HYBRID WORKFLOW
// =====================================

const workflowSteps = [

    {
        icon: "📝",
        title: "Original Plaintext",
        description:
            "Plaintext is the original readable message entered by the sender.",
        example:
            "Example: Hello CryptX. This message is readable before encryption."
    },

    {
        icon: "🔐",
        title: "AES-256-GCM Encryption",
        description:
            "A randomly generated AES-256 secret key encrypts the actual message using authenticated encryption.",
        example:
            "The plaintext is converted into ciphertext. A unique 12-byte IV is also generated."
    },

    {
        icon: "🔑",
        title: "RSA-2048 Key Protection",
        description:
            "The AES secret key is encrypted using the receiver's RSA public key with RSA-OAEP and SHA-256.",
        example:
            "Only the corresponding RSA private key can recover the protected AES key."
    },

    {
        icon: "🛡️",
        title: "Secure Encrypted Package",
        description:
            "The encrypted message, initialization vector and RSA-encrypted AES key are combined.",
        example:
            "The receiver uses the RSA private key to recover the AES key, then uses AES-GCM to decrypt and authenticate the message."
    }

];

let currentWorkflowStep = 0;


function displayWorkflowStep(index) {

    const step = workflowSteps[index];

    document.getElementById("workflow-icon").textContent =
        step.icon;

    document.getElementById("workflow-label").textContent =
        "STAGE " + String(index + 1).padStart(2, "0");

    document.getElementById("workflow-title").textContent =
        step.title;

    document.getElementById("workflow-description").textContent =
        step.description;

    document.getElementById("workflow-example").textContent =
        step.example;

    document.getElementById("workflow-progress").textContent =
        (index + 1) + " / " + workflowSteps.length;


    document.querySelectorAll(".workflow-tab").forEach(
        (tab, tabIndex) => {

            tab.classList.toggle(
                "active",
                tabIndex === index
            );

        }
    );


    document.getElementById("workflow-prev").disabled =
        index === 0;

    document.getElementById("workflow-next").disabled =
        index === workflowSteps.length - 1;

}


// Next button

document.getElementById("workflow-next").addEventListener(
    "click",
    function () {

        if (currentWorkflowStep < workflowSteps.length - 1) {

            currentWorkflowStep++;

            displayWorkflowStep(currentWorkflowStep);

        }

    }
);


// Previous button

document.getElementById("workflow-prev").addEventListener(
    "click",
    function () {

        if (currentWorkflowStep > 0) {

            currentWorkflowStep--;

            displayWorkflowStep(currentWorkflowStep);

        }

    }
);


// Direct stage selection

document.querySelectorAll(".workflow-tab").forEach(
    (tab) => {

        tab.addEventListener("click", function () {

            currentWorkflowStep = Number(this.dataset.step);

            displayWorkflowStep(currentWorkflowStep);

        });

    }
);


// Initial display

displayWorkflowStep(0);

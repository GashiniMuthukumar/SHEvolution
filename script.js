
// SHEvolution - Community Discussion

const COMMENT_KEY = "shevolution_demo_comments";

// Read saved comments
function readData(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

// Save comments
function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        return false;
    }
}

// Create HTML elements safely
function makeElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

// Display community comments
function renderComments() {
    const comments = readData(COMMENT_KEY);
    const list = document.getElementById("comments-list");

    if (!list) return;

    list.replaceChildren();

    if (comments.length === 0) {
        list.appendChild(
            makeElement(
                "p",
                "empty-message",
                "No opinions shared yet. Start the conversation!"
            )
        );
        return;
    }

    comments.slice().reverse().forEach(function(comment) {
        const card = makeElement("article", "comment-card");

        card.appendChild(
            makeElement("h3", "", comment.name)
        );

        card.appendChild(
            makeElement("small", "", comment.topic)
        );

        card.appendChild(
            makeElement("p", "", comment.text)
        );

        list.appendChild(card);
    });
}

// Share an opinion
const commentForm = document.getElementById("comment-form");

if (commentForm) {

    commentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("comment-name").value.trim();

        const topic = document.getElementById("comment-topic").value;

        const commentText = document.getElementById("comment-text").value.trim();

        const message = document.getElementById("comment-message");

        if (!name || !commentText) {
            message.textContent = "Please enter your name and opinion.";
            return;
        }

        const comments = readData(COMMENT_KEY);

        comments.push({
            name: name,
            topic: topic,
            text: commentText
        });

        if (!saveData(COMMENT_KEY, comments)) {
            message.textContent = "Unable to save your opinion.";
            return;
        }

        message.textContent = "Your opinion has been shared!";

        this.reset();

        renderComments();

    });
}

// Load comments when page opens
renderComments();

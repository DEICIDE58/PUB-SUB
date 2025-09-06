class PubSub {
  constructor() {
    this.events = {};
  }

  subscribe(event, callback) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(callback);
  }

  publish(event, data) {
    if (this.events[event]) {
      this.events[event].forEach(callback => callback(data));
    }
  }
}

const pubsub = new PubSub();

// Elements
const subscribeBtn = document.getElementById('subscribeBtn');
const emailInput = document.getElementById('email');
const publishBtn = document.getElementById('publishBtn');
const newPostElement = document.getElementById('newPost');
const subscribersList = document.getElementById('subscribers');
const subscribers = [];

// Function to display new post
function displayNewPost(post) {
  newPostElement.textContent = `New blog post published: ${post.title}`;
}

// Subscribe functionality
subscribeBtn.addEventListener('click', () => {
  const email = emailInput.value.trim();

  if (email && !subscribers.includes(email)) {
    subscribers.push(email);
    pubsub.subscribe("newPost", (post) => {
      alert(`New post for ${email}! Title: ${post.title}`);
    });
    updateSubscribersList();
    emailInput.value = ''; // Clear input
  }
});

// Publish a new post
publishBtn.addEventListener('click', () => {
  const newPost = { title: "Learn JavaScript Pub-Sub Pattern", content: "Exploring the Publish-Subscribe pattern in JavaScript..." };
  pubsub.publish("newPost", newPost);
});

// Update the list of subscribers
function updateSubscribersList() {
  subscribersList.innerHTML = ''; // Clear previous list
  subscribers.forEach(email => {
    const listItem = document.createElement('li');
    listItem.textContent = email;
    subscribersList.appendChild(listItem);
  });
}


// ========== Form Submission ==========
const form = document.getElementById("reportForm");
const outputContainer = document.getElementById("outputContainer");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  // Get form values
  const type = document.getElementById("type").value;
  const item = document.getElementById("item").value;
  const desc = document.getElementById("desc").value;
  const contact = document.getElementById("contact").value;
  const photoInput = document.getElementById("photo");
  

  // Create card container
  const itemCard = document.createElement("div");
  itemCard.classList.add("item-card");
  itemCard.classList.add(type.toLowerCase()); // 'lost' or 'found' for border color

  // Info container
  const infoDiv = document.createElement("div");
  infoDiv.classList.add("item-info");
  infoDiv.innerHTML = `
    <h3>${item} (${type})</h3>
    <p><strong>Description:</strong> ${desc}</p>
    <p><strong>Contact:</strong> ${contact}</p>
  `;

  // Handle photo preview
  if(photoInput.files && photoInput.files[0]){
    const reader = new FileReader();
    reader.onload = function(e){
      const img = document.createElement("img");
      img.src = e.target.result;
      img.alt = "Item Photo";
      img.classList.add("item-photo");
      itemCard.appendChild(img);
      itemCard.appendChild(infoDiv);
    }
    reader.readAsDataURL(photoInput.files[0]);
  } else {
    itemCard.appendChild(infoDiv);
  }

  outputContainer.appendChild(itemCard);

  // Reset form
  form.reset();
});

// ========== Dynamic Success Stories ==========
const storiesContainer = document.getElementById("storiesContainer");

const successStories = [
  {
    title: "📱 Found Mobile Phone",
    text: "Harshdeep lost his smartphone on campus. Thanks to our portal, it was found and returned within 2 days!"
  },
  {
    title: "🎒 Lost Backpack",
    text: "Amin misplaced her backpack with important notes. A kind student reported it here, and she got it back safely."
  },
  {
    title: "💳 Wallet Returned",
    text: "Yash lost his wallet during an event. It was reported on the portal, and we helped him recover it the same evening."
  }
];

// Render success story cards dynamically
successStories.forEach(story => {
  const card = document.createElement("div");
  card.classList.add("story-card");
  card.innerHTML = `
    <h3>${story.title}</h3>
    <p>${story.text}</p>
  `;
  storiesContainer.appendChild(card);
});
  
// Configuration Firebase (avec TES clés)
const firebaseConfig = {
  apiKey: "AIzaSyDhPWM4FZMOiRAka_8Rmw2GxdwlWyRlXcY",
  authDomain: "notation-cdi-33957.firebaseapp.com",
  databaseURL: "https://notation-cdi-33957-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "notation-cdi-33957",
  storageBucket: "notation-cdi-33957.appspot.com",
  messagingSenderId: "114107084049",
  appId: "1:114107084049:web:d1c91aae10de9d04d370b0"
};

// Initialiser Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// Variables DOM
const stars = document.querySelectorAll('.rating i');
const commentInput = document.getElementById('comment');
const nameInput = document.getElementById('name');
const submitBtn = document.getElementById('submit');
const avisContainer = document.getElementById('avis');

let selectedRating = 0;

// Animation des étoiles au survol
stars.forEach(star => {
  star.addEventListener('mouseover', () => {
    const value = parseInt(star.getAttribute('data-value'));
    stars.forEach((s, index) => {
      if (index < value) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });
  });

  star.addEventListener('click', () => {
    selectedRating = parseInt(star.getAttribute('data-value'));
    stars.forEach((s, index) => {
      if (index < selectedRating) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });
  });

  star.addEventListener('mouseout', () => {
    stars.forEach((s, index) => {
      if (index < selectedRating) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });
  });
});

// Envoi de l'avis avec animation
submitBtn.addEventListener('click', () => {
  if (selectedRating === 0) {
    alert("Veuillez sélectionner une note !");
    return;
  }
  if (commentInput.value.trim() === "") {
    alert("Veuillez laisser un commentaire !");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';

  const avis = {
    rating: selectedRating,
    comment: commentInput.value.trim(),
    name: nameInput.value.trim() || "Anonyme",
    date: new Date().toLocaleString('fr-FR')
  };

  database.ref('avis').push(avis)
    .then(() => {
      commentInput.value = "";
      nameInput.value = "";
      selectedRating = 0;
      stars.forEach(s => s.classList.remove('active'));
      submitBtn.innerHTML = '<span>Envoyer</span><i class="fas fa-paper-plane"></i>';
      submitBtn.disabled = false;
      alert("Merci pour ton avis ! ✅");
    })
    .catch(error => {
      console.error("Erreur : ", error);
      submitBtn.innerHTML = '<span>Envoyer</span><i class="fas fa-paper-plane"></i>';
      submitBtn.disabled = false;
      alert("Erreur lors de l'envoi, réessaye plus tard.");
    });
});

// Afficher les avis en temps réel avec animation
database.ref('avis').on('value', snapshot => {
  avisContainer.innerHTML = "";
  snapshot.forEach(childSnapshot => {
    const avis = childSnapshot.val();
    const avisElement = document.createElement('div');
    avisElement.className = 'avis-item';
    avisElement.innerHTML = `
      <div class="name">${avis.name}</div>
      <div class="rating">${'★'.repeat(avis.rating)}${'☆'.repeat(5 - avis.rating)}</div>
      <div class="comment">${avis.comment}</div>
      <div class="date">${avis.date}</div>
    `;
    avisContainer.appendChild(avisElement);
  });
});

// ==== COURSE DATA ====
    const courses = [
      {id:1, title:"Python Full Stack Developer", instructor:"John Doe", price:"Paid", category:"Tech", level:"Beginner", rating:4, image:"Image/python.jpg",video: "https://www.w3schools.com/html/mov_bbb.mp4"},
      {id:2, title:"UI/UX Design Basics", instructor:"Jane Smith", price:"Free", category:"Design", level:"Beginner", rating:5, image:"Image/design.jpg",video: "https://www.w3schools.com/html/mov_bbb.mp4"},
      {id:3, title:"JavaScript Advanced", instructor:"Mark Lee", price:"Paid", category:"Tech", level:"Intermediate", rating:3, image:"Image/javascript.jpg",video: "https://www.w3schools.com/html/mov_bbb.mp4" },
      {id:4, title:"Java Full Stack Developer", instructor:"John Doe", price:"Paid", category:"Tech", level:"Beginner", rating:4, image:"Image/java.jpg",video: "https://www.w3schools.com/html/mov_bbb.mp4"},
      {id:5, title:"Asp.Net Developer", instructor:"John Doe", price:"Paid", category:"Tech", level:"Beginner", rating:4, image:"Image/Asp.net.jpeg",video: "https://www.w3schools.com/html/mov_bbb.mp4"},
    ];

    const container = document.getElementById("courseContainer");
    // store all courses globally
localStorage.setItem("allCourses", JSON.stringify(courses));

    // ==== RENDER COURSES ====
    function renderCourses(list) {
  const username = localStorage.getItem("loggedInUser");
  let enrolled = JSON.parse(localStorage.getItem("enrolledCourses")) || {};
  let userEnrolled = enrolled[username] || [];

  // Get saved progress for this user
  const storageKey = `courseProgress_${username}`;
  const progress = JSON.parse(localStorage.getItem(storageKey)) || {};

  container.innerHTML = "";
  list.forEach(course => {
    const card = document.createElement("div");
    card.classList.add("course-card");

    // Check states
    const isLoggedIn = !!username;
    const isEnrolled = userEnrolled.includes(course.id);

    // Determine progress text and % bar
    let courseStatus = progress[course.id] || 0;
    let statusText = "";
    let barWidth = 0;

    if (courseStatus === "completed") {
      statusText = "✅ Completed";
      barWidth = 100;
    } else if (typeof courseStatus === "number" && courseStatus > 0) {
      statusText = `⏳ ${courseStatus}% Completed`;
      barWidth = courseStatus;
    } else {
      statusText = isEnrolled ? "Not Started" : "";
      barWidth = 0;
    }

    card.innerHTML = `
      <img src="${course.image}" alt="${course.title}">
      <div class="course-info">
        <h3>${course.title}</h3>
        <p>By ${course.instructor}</p>
        <p>Price: ${course.price}</p>
        <p class="stars">${"★".repeat(course.rating)}${"☆".repeat(5-course.rating)}</p>

        <div class="progress-bar">
          <div class="progress" style="width:${barWidth}%"></div>
        </div>
        <p>${statusText}</p>

        <!-- Buttons -->
        <button class="btn enroll-btn" 
          onclick="enrollCourse(${course.id})" 
          ${!isLoggedIn || isEnrolled ? "disabled" : ""}>
          ${isEnrolled ? "Enrolled" : "Enroll Now"}
        </button>

        <button class="btn view-btn" 
          onclick="viewCourse(${course.id})" 
          ${!isEnrolled ? "disabled" : ""}>
          View Course
        </button>

        <button class="btn cart-btn" 
          onclick="addToCart(${course.id})" 
          ${!isEnrolled ? "disabled" : ""}>
          Add to Cart
        </button>
      </div>
    `;

    container.appendChild(card);
  });
}
    
// function renderCourses(list) {
//   const username = localStorage.getItem("loggedInUser");
//   let enrolled = JSON.parse(localStorage.getItem("enrolledCourses")) || {};
//   let userEnrolled = enrolled[username] || [];

//   container.innerHTML = "";
//   list.forEach(course => {
//     const card = document.createElement("div");
//     card.classList.add("course-card");

//     // Check states
//     const isLoggedIn = !!username;
//     const isEnrolled = userEnrolled.includes(course.id);

//     card.innerHTML = `
//       <img src="${course.image}" alt="${course.title}">
//       <div class="course-info">
//         <h3>${course.title}</h3>
//         <p>By ${course.instructor}</p>
//         <p>Price: ${course.price}</p>
//         <p class="stars">${"★".repeat(course.rating)}${"☆".repeat(5-course.rating)}</p>

//         <div class="progress-bar">
//           <div class="progress" style="width:${course.progress || 0}%"></div>
//         </div>

//         <!-- Buttons -->
//         <button class="btn enroll-btn" 
//           onclick="enrollCourse(${course.id})" 
//           ${!isLoggedIn || isEnrolled ? "disabled" : ""}>
//           ${isEnrolled ? "Enrolled" : "Enroll Now"}
//         </button>

//         <button class="btn view-btn" 
//           onclick="viewCourse(${course.id})" 
//           ${!isEnrolled ? "disabled" : ""}>
//           View Course
//         </button>

//         <button class="btn cart-btn" 
//           onclick="addToCart(${course.id})" 
//           ${!isEnrolled ? "disabled" : ""}>
//           Add to Cart
//         </button>
//       </div>
//     `;
//     container.appendChild(card);
//   });
// }
    // ==== AUTHENTICATION ====
// Signup
function signup(username, password) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find(u => u.username === username)) {
    alert("User already exists!");
    return;
  }
  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Signup successful! Please login.");
}

// Login
function login(username, password) {
 // let username = document.getElementById("username").value;
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.username === username && u.password === password);
  if (user) {
    localStorage.setItem("loggedInUser", username);
    alert("Login successful!");
    renderCourses(courses); // refresh buttons
  } else {
    alert("Invalid credentials!");
  }
}

// Logout
function logout() {
  localStorage.removeItem("loggedInUser");
  alert("Logged out!");
  renderCourses(courses);
}
     // Store course in localStorage and navigate
     function viewCourse(id) {
  const course = courses.find(c => c.id === id); 
  if (course) {
    localStorage.setItem("selectedCourse", JSON.stringify(course));
    window.location.href = "coursevideo.html";
  } else {
    console.error("Course not found!");
  }
}    

 // ==== ENROLL FUNCTION ====   
  function enrollCourse(id) {
  const username = localStorage.getItem("loggedInUser");
  if (!username) {
    alert("Please login to enroll!");
    return;
  }
  let enrolled = JSON.parse(localStorage.getItem("enrolledCourses")) || {};
  if (!enrolled[username]) enrolled[username] = [];

  if (!enrolled[username].includes(id)) {
    enrolled[username].push(id);
    localStorage.setItem("enrolledCourses", JSON.stringify(enrolled));
    alert("Course enrolled!");
    renderCourses(courses); // refresh
  } else {
    alert("Already enrolled!");
  }
}

// ==== ADD TO CART (restricted) ====

function addToCart(id) {
  const username = localStorage.getItem("loggedInUser");
  if (!username) { alert("Please login!"); return; }

  let enrolled = JSON.parse(localStorage.getItem("enrolledCourses")) || {};
  if (!enrolled[username] || !enrolled[username].includes(id)) {
    alert("Enroll first!");
    return;
  }

  let cart = JSON.parse(localStorage.getItem("cart")) || {};
  if (!cart[username]) cart[username] = [];

  if (!cart[username].includes(id)) {
    cart[username].push(id); // ✅ store only the ID
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Course added to cart!");
  } else {
    alert("Already in cart!");
  }
}
function goToCart() {
  window.location.href = "cart.html";
}



    // ==== SEARCH FUNCTION ====
    document.getElementById("searchBar").addEventListener("input", e => {
      const val = e.target.value.toLowerCase();
      const filtered = courses.filter(c => c.title.toLowerCase().includes(val));
      renderCourses(filtered);
    });

    // ==== FILTER FUNCTION ====
    function applyFilters(){
      const cat = document.getElementById("categoryFilter").value;
      const lvl = document.getElementById("levelFilter").value;
      const price = document.getElementById("priceFilter").value;
      const filtered = courses.filter(c =>
        (cat==="all" || c.category===cat) &&
        (lvl==="all" || c.level===lvl) &&
        (price==="all" || c.price===price)
      );
      renderCourses(filtered);
    }
    document.querySelectorAll("select").forEach(sel => sel.addEventListener("change", applyFilters));

    // ==== DARK MODE TOGGLE ====
    const toggleBtn = document.getElementById("toggleBtn");

    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");

      if (document.body.classList.contains("dark")) {
        toggleBtn.textContent = "☀️ Light Mode";
      } else {
        toggleBtn.textContent = "🌙 Dark Mode";
      }
    });
    

    // ==== INITIAL RENDER ====
    renderCourses(courses);
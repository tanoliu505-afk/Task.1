// Add this to your existing JavaScript
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Update your existing theme toggle to handle scrolled state
document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.querySelector('.dark-mode-toggle');
    const navbar = document.querySelector('.navbar');
    
    // Check for saved user preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
    }
    
    // Toggle between light and dark
    toggleButton.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        let newTheme = 'light';
        
        if (currentTheme === 'light' || !currentTheme) {
            newTheme = 'dark';
        }
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Update navbar background if scrolled
        if (navbar.classList.contains('scrolled')) {
            navbar.style.backgroundColor = ''; // Reset to let CSS handle it
        }
    });
    
    // Initialize navbar state
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }
});
 const animateOnScroll = () => {
    const elements = document.querySelectorAll('[data-animate]');
    
    elements.forEach((element) => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementPosition < windowHeight - 100) {
            element.classList.add('animate');
        }
    });
};


window.addEventListener('load', () => {
    animateOnScroll();
});


window.addEventListener('scroll', animateOnScroll);
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');

navToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
});

  $(document).ready(function () {
  $("form").submit(function (e) {
    e.preventDefault(); 

    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let message = $("#message").val().trim();

    let isValid = true;
    let namePattern = /^[A-Za-z\s]+$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    $(".form-control").removeClass("is-invalid");

    // Name: Required and only letters
    if (name === "" || !namePattern.test(name)) {
      $("#name").addClass("is-invalid");
      isValid = false;
    }

    // Email: Required and valid format
    if (email === "" || !emailPattern.test(email)) {
      $("#email").addClass("is-invalid");
      isValid = false;
    }

    // Message: Required
    if (message === "") {
      $("#message").addClass("is-invalid");
      isValid = false;
    }

    // If valid, show success and reset
    if (isValid) {
      alert("Thank you! Your message has been sent.");
      $(this).trigger("reset");
    }
  });
});


  document.getElementById("year").innerText = new Date().getFullYear();
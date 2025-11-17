// Mobile Navigation for Home Page Style
const hamburgerMenu = document.getElementById("hamburgerMenu");
const sidebar = document.getElementById("sidebarMenu");
const sidebarLinks = document.querySelectorAll("#sidebarMenu a");

// Toggle mobile menu
if (hamburgerMenu && sidebar) {
  hamburgerMenu.addEventListener("click", () => {
    sidebar.classList.toggle("active");
  });

  // Close mobile menu when clicking on a link
  sidebarLinks.forEach(link => {
    link.addEventListener("click", () => {
      sidebar.classList.remove("active");
    });
  });
}

// Search functionality
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

if (searchBtn && searchInput) {
  searchBtn.addEventListener("click", handleSearch);
  searchInput.addEventListener("keypress", function(e){
    if(e.key === "Enter") handleSearch();
  });

  function handleSearch() {
    const query = searchInput.value.trim().toLowerCase();

    switch(query) {
      case "home":
        window.location.href = "home.html"; break;
      case "service":
        window.location.href = "service.html"; break;
      case "about":
      case "about us":
        window.location.href = "about.html"; break;
      case "menu":
        window.location.href = "menu.html"; break;
      case "reservation":
      case "table reservation":
        window.location.href = "reservation.html"; break;
      case "cancellation":
      case "cancel":
        window.location.href = "cancellation.html"; break;
      case "contact":
      case "contact us":
        window.location.href = "contact.html"; break;
      default:
        alert("Page not found. Please enter a valid option.");
        break;
    }
  }
}

// Logout functionality
const logoutPopup = document.getElementById("logoutPopup");
const userIcon = document.getElementById("user-lap");
const closeLogout = document.getElementById("closeLogout");
const cancelLogout = document.getElementById("cancelLogout");
const confirmLogout = document.getElementById("confirmLogout");

if (userIcon && logoutPopup) {
  userIcon.addEventListener("click", () => {
    logoutPopup.classList.add("active");
  });

  if (closeLogout) {
    closeLogout.addEventListener("click", () => {
      logoutPopup.classList.remove("active");
    });
  }

  if (cancelLogout) {
    cancelLogout.addEventListener("click", () => {
      logoutPopup.classList.remove("active");
    });
  }

  if (confirmLogout) {
    confirmLogout.addEventListener("click", () => {
      localStorage.clear();
      window.location.href = "index.html";
    });
  }

  // Close popup when clicking outside
  logoutPopup.addEventListener("click", (e) => {
    if (e.target === logoutPopup) {
      logoutPopup.classList.remove("active");
    }
  });
}

// Logo click functionality
const logoBtn = document.getElementById("logoBtn");
if (logoBtn) {
  logoBtn.addEventListener("click", () => {
    window.location.href = "home.html";
  });
}

// Carousel Functionality
class Carousel {
  constructor() {
    this.track = document.getElementById('carouselTrack');
    this.indicators = document.querySelectorAll('.indicator');
    this.prevBtn = document.getElementById('prevBtn');
    this.nextBtn = document.getElementById('nextBtn');
    this.slides = document.querySelectorAll('.dish-card');
    this.currentSlide = 0;
    this.totalSlides = this.slides.length;
    
    if (this.track && this.prevBtn && this.nextBtn) {
      this.init();
    }
  }
  
  init() {
    // Add event listeners
    this.prevBtn.addEventListener('click', () => this.prevSlide());
    this.nextBtn.addEventListener('click', () => this.nextSlide());
    
    // Add indicator click events
    this.indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => this.goToSlide(index));
    });
    
    // Auto-advance carousel
    this.startAutoSlide();
    
    // Pause auto-slide on hover
    if (this.track) {
      this.track.addEventListener('mouseenter', () => this.stopAutoSlide());
      this.track.addEventListener('mouseleave', () => this.startAutoSlide());
    }
  }
  
  updateCarousel() {
    if (this.track) {
      // Move track
      this.track.style.transform = `translateX(-${this.currentSlide * 100}%)`;
      
      // Update indicators
      this.indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === this.currentSlide);
      });
    }
  }
  
  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
    this.updateCarousel();
  }
  
  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
    this.updateCarousel();
  }
  
  goToSlide(index) {
    this.currentSlide = index;
    this.updateCarousel();
  }
  
  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }
  
  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  try {
    // Initialize carousel
    const carousel = new Carousel();
    // Make carousel globally available
    window.carousel = carousel;
  } catch (error) {
    console.log('Carousel not available on this page:', error);
  }
});
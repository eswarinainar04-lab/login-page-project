document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // DOM Elements
  // ==========================================
  const loginForm = document.getElementById('login-form');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const rememberCheckbox = document.getElementById('remember-me');
  
  const groupEmail = document.getElementById('group-email');
  const groupPassword = document.getElementById('group-password');
  
  const errorTextEmail = document.querySelector('#error-email .error-text');
  const errorTextPassword = document.querySelector('#error-password .error-text');
  
  const passwordToggle = document.getElementById('password-toggle');
  const eyeOpenIcon = document.getElementById('eye-open-icon');
  const eyeClosedIcon = document.getElementById('eye-closed-icon');
  
  const btnSubmit = document.getElementById('btn-submit');
  const btnGoogle = document.getElementById('btn-google');
  const successOverlay = document.getElementById('success-overlay');
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  // ==========================================
  // 1. Password Visibility Toggle
  // ==========================================
  passwordToggle.addEventListener('click', () => {
    const isPassword = passwordInput.getAttribute('type') === 'password';
    if (isPassword) {
      passwordInput.setAttribute('type', 'text');
      eyeOpenIcon.style.display = 'none';
      eyeClosedIcon.style.display = 'block';
    } else {
      passwordInput.setAttribute('type', 'password');
      eyeOpenIcon.style.display = 'block';
      eyeClosedIcon.style.display = 'none';
    }
    // Maintain focus on password input
    passwordInput.focus();
  });
  // ==========================================
  // 2. Real-time Live Field Validation
  // ==========================================
  // Regular expression for email validation
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const validateEmailField = () => {
    const emailValue = emailInput.value.trim();
    if (!emailValue) {
      setError(groupEmail, errorTextEmail, 'Email address is required.');
      return false;
    } else if (!emailRegex.test(emailValue)) {
      setError(groupEmail, errorTextEmail, 'Please enter a valid email address.');
      return false;
    } else {
      clearError(groupEmail);
      return true;
    }
  };
  const validatePasswordField = () => {
    const passwordValue = passwordInput.value;
    if (!passwordValue) {
      setError(groupPassword, errorTextPassword, 'Password is required.');
      return false;
    } else if (passwordValue.length < 8) {
      setError(groupPassword, errorTextPassword, 'Password must be at least 8 characters.');
      return false;
    } else {
      clearError(groupPassword);
      return true;
    }
  };
  // Helper function to set error states
  const setError = (formGroup, textContainer, message) => {
    textContainer.textContent = message;
    formGroup.classList.add('error');
  };
  // Helper function to clear error states
  const clearError = (formGroup) => {
    formGroup.classList.remove('error');
  };
  // Trigger real-time checks on input and blur events
  emailInput.addEventListener('input', () => {
    if (groupEmail.classList.contains('error')) {
      validateEmailField();
    }
  });
  emailInput.addEventListener('blur', validateEmailField);
  passwordInput.addEventListener('input', () => {
    if (groupPassword.classList.contains('error')) {
      validatePasswordField();
    }
  });
  passwordInput.addEventListener('blur', validatePasswordField);
  // ==========================================
  // 3. Form Submission Handling
  // ==========================================
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Perform final validations
    const isEmailValid = validateEmailField();
    const isPasswordValid = validatePasswordField();
    // Check if validation passed
    if (!isEmailValid || !isPasswordValid) {
      // Apply shaking error response
      if (!isEmailValid) triggerShake(groupEmail);
      if (!isPasswordValid) triggerShake(groupPassword);
      return;
    }
    // Success State flow: mock API login call
    executeMockLogin(emailInput.value);
  });
  // Shake animation helper
  const triggerShake = (formGroup) => {
    formGroup.classList.add('shake');
    setTimeout(() => {
      formGroup.classList.remove('shake');
    }, 400);
  };
  // Simulation loading transitions
  const executeMockLogin = (email) => {
    btnSubmit.classList.add('loading');
    // Simulate 2 seconds API server response time
    setTimeout(() => {
      btnSubmit.classList.remove('loading');
      
      // Update and show success modal overlay
      const successMessage = document.querySelector('.success-message');
      successMessage.textContent = `Authenticated as ${email}. Welcome back!`;
      successOverlay.classList.add('active');
      // Print credentials object details to console
      console.log('Login Payload Submitted:', {
        email: email,
        rememberMe: rememberCheckbox.checked,
        timestamp: new Date().toISOString()
      });
    }, 2000);
  };
  // ==========================================
  // 4. Social Integration (Google Mock State)
  // ==========================================
  btnGoogle.addEventListener('click', () => {
    btnGoogle.style.pointerEvents = 'none';
    btnGoogle.style.opacity = '0.7';
    
    // Add text loading indicator
    const btnText = btnGoogle.querySelector('span');
    const originalText = btnText.textContent;
    btnText.textContent = 'Connecting...';
    setTimeout(() => {
      btnGoogle.style.pointerEvents = 'auto';
      btnGoogle.style.opacity = '1';
      btnText.textContent = originalText;
      
      // Open success modal
      const successMessage = document.querySelector('.success-message');
      successMessage.textContent = 'Connected successfully via Google Account!';
      successOverlay.classList.add('active');
    }, 1500);
  });
  // ==========================================
  // 5. Interactive Promotional Showcase Carousel
  // ==========================================
  let currentSlide = 0;
  let carouselInterval;
  const showSlide = (index) => {
    slides.forEach((slide) => {
      slide.classList.remove('active');
    });
    dots.forEach((dot) => {
      dot.classList.remove('active');
    });
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  };
  const nextSlide = () => {
    let nextIndex = currentSlide + 1;
    if (nextIndex >= slides.length) {
      nextIndex = 0;
    }
    showSlide(nextIndex);
  };
  // Set automatic transition timer (5 seconds)
  const startCarouselTimer = () => {
    carouselInterval = setInterval(nextSlide, 5000);
  };
  const resetCarouselTimer = () => {
    clearInterval(carouselInterval);
    startCarouselTimer();
  };
  // Click handler for dots navigation indicators
  dots.forEach((dot) => {
    dot.addEventListener('click', (e) => {
      const slideIndex = parseInt(e.target.dataset.slide);
      showSlide(slideIndex);
      resetCarouselTimer();
    });
  });
  // Start carousel
  startCarouselTimer();
  // ==========================================
  // 6. Inline links helper mock alerts
  // ==========================================
  const forgotPasswordLink = document.getElementById('forgot-password');
  const signUpLink = document.getElementById('link-signup');
  const triggerMockToast = (message) => {
    // Create a temporary toast node
    const toast = document.createElement('div');
    toast.className = 'mock-toast';
    toast.style.cssText = `
      position: absolute;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%) translateY(100px);
      background: rgba(15, 11, 32, 0.9);
      border: 1px solid var(--primary);
      padding: 12px 24px;
      border-radius: 100px;
      font-size: 13px;
      color: #fff;
      backdrop-filter: blur(10px);
      z-index: 100;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
      transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      text-align: center;
      white-space: nowrap;
    `;
    toast.textContent = message;
    
    // Mount toast inside login-card wrapper
    document.querySelector('.login-card').appendChild(toast);
    
    // Force browser layout repaint then animate
    setTimeout(() => {
      toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 50);
    // Tear down toast after 3 seconds
    setTimeout(() => {
      toast.style.transform = 'translateX(-50%) translateY(100px)';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  };
  forgotPasswordLink.addEventListener('click', (e) => {
    e.preventDefault();
    triggerMockToast('Password recovery instructions sent to your email.');
  });
  signUpLink.addEventListener('click', (e) => {
    e.preventDefault();
    triggerMockToast('Redirecting to the Registration Portal...');
  });
});

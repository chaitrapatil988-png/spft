document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form");
  forms.forEach(form => {
    form.addEventListener("submit", (e) => {
      // 1. Name validation: Only alphabetic characters and spaces
      const nameInputs = form.querySelectorAll("input[placeholder*='Name']:not([type='email']), input[placeholder*='name']:not([type='email']), input[id*='name']:not([type='email'])");
      for (let input of nameInputs) {
        if (input.value && !/^[a-zA-Z\s]+$/.test(input.value)) {
          alert("The Name field should accept only alphabetic characters. Numbers and special characters should not be allowed.");
          e.preventDefault();
          return false;
        }
      }

      // 2. Number validation: numeric values only, <= 10 digits
      const phoneInputs = form.querySelectorAll("input[type='tel'], input[placeholder*='Phone'], input[placeholder*='Number']");
      for (let input of phoneInputs) {
        if (input.value && !/^\d{1,10}$/.test(input.value)) {
          alert("The Number field should accept only numeric values and should not allow more than 10 digits.");
          e.preventDefault();
          return false;
        }
      }

      // 3. Email validation: example john@.com should not be accepted
      const emailInputs = form.querySelectorAll("input[type='email']");
      for (let input of emailInputs) {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (input.value && !emailRegex.test(input.value)) {
          alert("Please enter a valid email address.");
          e.preventDefault();
          return false;
        }
      }

      // 4. Password validation: min 8, 1 upper, 1 lower, 1 num, 1 special
      const passInputs = form.querySelectorAll("input[type='password']");
      for (let input of passInputs) {
        if (input.value) {
          const pass = input.value;
          if (pass.length < 8 || !/[A-Z]/.test(pass) || !/[a-z]/.test(pass) || !/\d/.test(pass) || !/[^A-Za-z0-9]/.test(pass)) {
            alert("Password must meet the following requirements:\n- Minimum 8 characters\n- At least one uppercase letter\n- At least one lowercase letter\n- At least one numeric digit\n- At least one special character");
            e.preventDefault();
            return false;
          }
        }
      }

      // 5. Dashboard integration for email and role
      const isSignup = window.location.pathname.includes("signup.html");
      const isLogin = window.location.pathname.includes("login.html");
      
      if (isSignup || isLogin) {
        const emailEl = form.querySelector('input[type="email"]');
        const roleEl = form.querySelector('select');
        
        if (emailEl) {
          localStorage.setItem('dashEmail', emailEl.value.trim());
        }
        if (roleEl) {
          localStorage.setItem('dashRole', roleEl.value);
        } else if (isSignup) {
          // Default role for signup if no select is present
          localStorage.setItem('dashRole', 'developer');
        }

        // If signup or login, redirect to dashboard manually
        if (isSignup || isLogin) {
          e.preventDefault();
          window.location = "dashboard.html";
        }
      }
    });
  });
});

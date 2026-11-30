/**
 * SMIU Events Portal - Client-Side Form Validation (form.js)
 * Sindh Madressatul Islam University
 * Handles validation for Event Registration, Contact Inquiries, and Society Membership.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Event Registration Form (registration.html)
  initRegistrationForm();

  // 2. Initialize Contact Form (contact.html)
  initContactForm();

  // 3. Initialize Society Join Modal Form (societies.html)
  initSocietyModal();
});

/* ==========================================================================
   1. EVENT REGISTRATION FORM (registration.html)
   ========================================================================== */
function initRegistrationForm() {
  const form = document.getElementById('eventRegistrationForm');
  if (!form) return;

  // Auto-select event from URL query parameter e.g. ?event=2
  const urlParams = new URLSearchParams(window.location.search);
  const eventParam = urlParams.get('event');
  const eventSelect = document.getElementById('eventSelect');
  if (eventParam && eventSelect) {
    eventSelect.value = eventParam;
  }

  // Real-time validation listeners on input / blur
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        validateField(input);
      }
    });
  });

  // Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isFormValid = true;

    // Validate all individual inputs
    inputs.forEach(input => {
      if (!validateField(input)) {
        isFormValid = false;
      }
    });

    // Validate Academic Year (Radio Group)
    const academicYearRadios = form.querySelectorAll('input[name="academicYear"]');
    const academicYearValid = Array.from(academicYearRadios).some(r => r.checked);
    const radioFeedback = document.getElementById('academicYearFeedback');
    if (!academicYearValid) {
      isFormValid = false;
      if (radioFeedback) radioFeedback.style.display = 'block';
    } else {
      if (radioFeedback) radioFeedback.style.display = 'none';
    }

    // Validate Interests (At least one checkbox)
    const interestCheckboxes = form.querySelectorAll('input[name="interests"]:checked');
    const interestFeedback = document.getElementById('interestFeedback');
    if (interestCheckboxes.length === 0) {
      isFormValid = false;
      if (interestFeedback) interestFeedback.style.display = 'block';
    } else {
      if (interestFeedback) interestFeedback.style.display = 'none';
    }

    // If all validation passes
    if (isFormValid) {
      showRegistrationSuccess(form);
    } else {
      // Scroll to first invalid element
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstInvalid.focus();
      }
    }
  });
}

/**
 * Validates a single form field based on ID, pattern, and requirements
 */
function validateField(field) {
  const value = field.value.trim();
  let isValid = true;

  // Check required
  if (field.hasAttribute('required') && !value) {
    isValid = false;
  }

  // Field-specific validation
  if (isValid && value) {
    switch (field.id) {
      case 'regFullName':
        isValid = value.length >= 3 && /^[a-zA-Z\s.]+$/.test(value);
        break;

      case 'regRollNumber':
        // Matches university formats like BSE-23S-088, CS-24F-012, or general alphanumeric
        isValid = /^[a-zA-Z0-9\-_]{5,15}$/.test(value);
        break;

      case 'regEmail':
        // Standard email regex
        isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        break;

      case 'regPhone':
        // Allows Pakistani phone formats e.g. 03001234567 or +923001234567 or 10-14 digits
        isValid = /^(\+92|0)?[0-9]{10,12}$/.test(value.replace(/[-\s]/g, ''));
        break;

      case 'regDepartment':
      case 'eventSelect':
        isValid = value !== '' && value !== 'choose';
        break;

      case 'regTerms':
        isValid = field.checked;
        break;

      default:
        isValid = true;
    }
  }

  // Apply UI classes
  if (isValid) {
    field.classList.remove('is-invalid');
    field.classList.add('is-valid');
  } else {
    field.classList.remove('is-valid');
    field.classList.add('is-invalid');
  }

  return isValid;
}

/**
 * Renders the confirmed registration receipt on registration.html
 */
function showRegistrationSuccess(form) {
  const fullName = document.getElementById('regFullName').value.trim();
  const rollNumber = document.getElementById('regRollNumber').value.trim().toUpperCase();
  const email = document.getElementById('regEmail').value.trim();
  const eventSelect = document.getElementById('eventSelect');
  const eventText = eventSelect.options[eventSelect.selectedIndex].text;
  const departmentSelect = document.getElementById('regDepartment');
  const departmentText = departmentSelect.options[departmentSelect.selectedIndex].text;
  const regId = 'SMIU-' + Math.floor(100000 + Math.random() * 900000);

  const confirmationContainer = document.getElementById('registrationConfirmation');
  const formCard = document.getElementById('registrationFormCard');

  if (confirmationContainer && formCard) {
    formCard.style.display = 'none';
    confirmationContainer.classList.remove('d-none');

    confirmationContainer.innerHTML = `
      <div class="card border-0 shadow-lg text-center p-4 p-md-5">
        <div class="mb-3">
          <div class="d-inline-flex p-3 rounded-circle bg-success text-white">
            <i class="bi bi-check-circle-fill fs-1"></i>
          </div>
        </div>
        <h2 class="text-primary fw-bold mb-2">Registration Confirmed!</h2>
        <p class="text-muted mb-4">
          Congratulations <strong>${fullName}</strong>, your seat for <strong>${eventText}</strong> has been secured.
        </p>

        <div class="bg-light border rounded-3 p-4 text-start mb-4 mx-auto" style="max-width: 550px;">
          <div class="d-flex justify-content-between border-bottom pb-2 mb-2">
            <span class="text-muted">Registration Pass ID:</span>
            <span class="fw-bold text-primary font-monospace">${regId}</span>
          </div>
          <div class="d-flex justify-content-between border-bottom pb-2 mb-2">
            <span class="text-muted">Student Name:</span>
            <span class="fw-semibold">${fullName}</span>
          </div>
          <div class="d-flex justify-content-between border-bottom pb-2 mb-2">
            <span class="text-muted">Roll Number:</span>
            <span class="fw-semibold">${rollNumber}</span>
          </div>
          <div class="d-flex justify-content-between border-bottom pb-2 mb-2">
            <span class="text-muted">Department:</span>
            <span class="fw-semibold">${departmentText}</span>
          </div>
          <div class="d-flex justify-content-between border-bottom pb-2 mb-2">
            <span class="text-muted">Registered Email:</span>
            <span class="fw-semibold">${email}</span>
          </div>
          <div class="d-flex justify-content-between">
            <span class="text-muted">Event Date:</span>
            <span class="badge bg-primary text-white">Confirmed Status</span>
          </div>
        </div>

        <div class="d-flex justify-content-center gap-3 flex-wrap">
          <button class="btn btn-outline-custom" onclick="window.print()">
            <i class="bi bi-printer me-1"></i> Print Registration Slip
          </button>
          <a href="events.html" class="btn btn-primary-custom">
            <i class="bi bi-calendar-event me-1"></i> Browse More Events
          </a>
          <button class="btn btn-link text-decoration-none" onclick="location.reload()">
            Submit Another Registration
          </button>
        </div>
      </div>
    `;

    confirmationContainer.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ==========================================================================
   2. CONTACT FORM (contact.html)
   ========================================================================== */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  const contactInputs = contactForm.querySelectorAll('input, textarea');
  contactInputs.forEach(input => {
    input.addEventListener('blur', () => validateContactInput(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        validateContactInput(input);
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    contactInputs.forEach(input => {
      if (!validateContactInput(input)) {
        isValid = false;
      }
    });

    if (isValid) {
      const successAlert = document.getElementById('contactSuccessAlert');
      if (successAlert) {
        successAlert.classList.remove('d-none');
        contactForm.reset();
        contactInputs.forEach(input => input.classList.remove('is-valid'));
        successAlert.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
}

function validateContactInput(input) {
  const val = input.value.trim();
  let valid = true;

  if (input.hasAttribute('required') && !val) {
    valid = false;
  } else if (input.type === 'email') {
    valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  } else if (input.id === 'contactMessage') {
    valid = val.length >= 10;
  }

  if (valid) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
  } else {
    input.classList.remove('is-valid');
    input.classList.add('is-invalid');
  }

  return valid;
}

/* ==========================================================================
   3. SOCIETY MEMBERSHIP MODAL FORM (societies.html)
   ========================================================================== */
function initSocietyModal() {
  const societyModalEl = document.getElementById('joinSocietyModal');
  if (!societyModalEl) return;

  // Listen to modal opening to set society name
  societyModalEl.addEventListener('show.bs.modal', (event) => {
    const button = event.relatedTarget;
    if (button) {
      const societyName = button.getAttribute('data-society-name');
      const targetInput = document.getElementById('modalSocietyNameInput');
      const targetDisplay = document.getElementById('modalSocietyTitleDisplay');
      if (targetInput) targetInput.value = societyName || 'SMIU Student Society';
      if (targetDisplay) targetDisplay.textContent = societyName || 'SMIU Student Society';
    }
  });

  const societyForm = document.getElementById('joinSocietyForm');
  if (!societyForm) return;

  societyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('modalStudentName');
    const emailInput = document.getElementById('modalStudentEmail');
    const rollInput = document.getElementById('modalStudentRoll');
    const deptInput = document.getElementById('modalStudentDept');

    let valid = true;

    [nameInput, emailInput, rollInput, deptInput].forEach(inp => {
      if (inp && !inp.value.trim()) {
        inp.classList.add('is-invalid');
        valid = false;
      } else if (inp) {
        inp.classList.remove('is-invalid');
        inp.classList.add('is-valid');
      }
    });

    if (valid) {
      const modalAlert = document.getElementById('societyModalSuccessAlert');
      if (modalAlert) {
        modalAlert.classList.remove('d-none');
        societyForm.reset();
        setTimeout(() => {
          modalAlert.classList.add('d-none');
          const modalInstance = bootstrap.Modal.getInstance(societyModalEl);
          if (modalInstance) modalInstance.hide();
        }, 2500);
      }
    }
  });
}

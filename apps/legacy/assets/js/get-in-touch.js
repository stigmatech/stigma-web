(function () {
  var form = document.getElementById('enquiry-form');
  if (!form) return;

  var flow = document.getElementById('enquiry-flow');
  var success = document.getElementById('enquiry-success');
  var steps = Array.prototype.slice.call(form.querySelectorAll('[data-step]'));
  var stepButtons = Array.prototype.slice.call(document.querySelectorAll('[data-go-step]'));
  var back = document.getElementById('enquiry-back');
  var submit = document.getElementById('enquiry-continue');
  var submitLabel = submit && submit.querySelector('.btn-bubble-arrow__content-text');
  var count = document.getElementById('step-count');
  var status = document.getElementById('enquiry-status');
  var engagement = document.getElementById('engagement');
  var budgetWraps = Array.prototype.slice.call(form.querySelectorAll('[data-budget]'));
  var guidanceNote = document.getElementById('budget-guidance');
  var current = 1;
  var maxVisited = 1;

  function stepEl(n) {
    return form.querySelector('[data-step="' + n + '"]');
  }

  function setError(name, message) {
    var field = form.querySelector('[data-field="' + name + '"]');
    var error = document.getElementById('error-' + name);
    if (error) error.textContent = message || '';
    var control = form.elements[name];
    if (control && control.setAttribute) {
      if (message) control.setAttribute('aria-invalid', 'true');
      else control.removeAttribute('aria-invalid');
      if (control.type === 'checkbox') {
        if (message) control.setAttribute('aria-invalid', 'true');
      }
    }
    if (field) field.classList.toggle('is-invalid', !!message);
  }

  function clearErrors() {
    Array.prototype.forEach.call(form.querySelectorAll('.enquiry__error'), function (el) {
      el.textContent = '';
    });
    Array.prototype.forEach.call(form.querySelectorAll('[aria-invalid]'), function (el) {
      el.removeAttribute('aria-invalid');
    });
    Array.prototype.forEach.call(form.querySelectorAll('.is-invalid'), function (el) {
      el.classList.remove('is-invalid');
    });
    if (status) status.textContent = '';
  }

  function updateBudget() {
    var value = engagement ? engagement.value : '';
    budgetWraps.forEach(function (wrap) {
      var kind = wrap.getAttribute('data-budget');
      wrap.hidden = !(kind === 'project' && (value === 'project' || value === 'both')) &&
        !(kind === 'monthly' && (value === 'monthly' || value === 'both'));
    });
    updateGuidance();
  }

  function updateGuidance() {
    if (!guidanceNote) return;
    var visible = budgetWraps.filter(function (w) { return !w.hidden; });
    guidanceNote.hidden = !visible.some(function (w) {
      var select = w.querySelector('select');
      return select && select.value === 'guidance';
    });
  }

  function validateStep(n) {
    clearErrors();
    var first = null;
    function invalid(name, message) {
      setError(name, message);
      var el = form.elements[name];
      if (!first && el) first = el;
    }

    if (n === 1) {
      var fullName = form.elements.fullName.value.trim();
      var email = form.elements.email.value.trim();
      var company = form.elements.company.value.trim();
      var website = form.elements.website.value.trim();
      if (!fullName) invalid('fullName', 'Enter your full name.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) invalid('email', 'Enter a valid email address.');
      if (!company) invalid('company', 'Enter your company name.');
      if (website) {
        try {
          var url = new URL(/^[a-z][a-z\d+.-]*:/i.test(website) ? website : 'https://' + website);
          if (!['http:', 'https:'].includes(url.protocol) || url.hostname.indexOf('.') === -1 || url.username || url.password) throw new Error();
        } catch (e) {
          invalid('website', 'Enter a website address, such as company.com.');
        }
      }
    }

    if (n === 2) {
      if (!engagement.value) invalid('engagement', 'Choose the type of support you need.');
      var services = Array.prototype.filter.call(form.querySelectorAll('input[name="services"]'), function (input) { return input.checked; });
      if (!services.length) invalid('services', 'Choose at least one service, or Help me decide.');
      if (services.length > 1 && services.some(function (input) { return input.value === 'guidance'; })) {
        invalid('services', 'Choose services or Help me decide.');
      }
    }

    if (n === 3) {
      budgetWraps.forEach(function (wrap) {
        if (wrap.hidden) return;
        var select = wrap.querySelector('select');
        if (select && !select.value) {
          invalid(select.name, select.name === 'projectBudget' ? 'Choose a project budget, or ask for guidance.' : 'Choose a monthly budget, or ask for guidance.');
        }
      });
      if (!form.elements.companySize.value) invalid('companySize', 'Choose your company size.');
      if (!form.elements.industry.value) invalid('industry', 'Choose your industry.');
      if (!form.elements.timing.value) invalid('timing', 'Choose when you would like to start.');
    }

    if (first) {
      if (status) status.textContent = 'Please check the highlighted fields.';
      first.focus();
      return false;
    }
    return true;
  }

  function updateControls() {
    stepButtons.forEach(function (button) {
      var n = Number(button.getAttribute('data-go-step'));
      button.disabled = n > maxVisited;
      if (n === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    if (count) count.textContent = 'Step ' + current + ' of 3';
    if (back) back.hidden = current === 1;
    if (submitLabel) submitLabel.textContent = current === 3 ? 'Send enquiry' : 'Continue';
    updateBudget();
  }

  function showStep(n, focusHeading) {
    current = Math.max(1, Math.min(3, n));
    steps.forEach(function (step) {
      step.hidden = Number(step.getAttribute('data-step')) !== current;
    });
    updateControls();
    if (focusHeading) {
      var heading = stepEl(current).querySelector('.enquiry__step-title');
      if (heading) heading.focus();
    }
  }

  function showSuccess() {
    if (!success) return;
    if (flow) flow.hidden = true;
    success.hidden = false;
    var heading = success.querySelector('h2');
    if (heading) heading.focus();
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!validateStep(current)) return;
    if (current < 3) {
      current += 1;
      maxVisited = Math.max(maxVisited, current);
      showStep(current, true);
      return;
    }
    showSuccess();
  });

  if (back) {
    back.addEventListener('click', function () {
      clearErrors();
      showStep(current - 1, true);
    });
  }

  stepButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var n = Number(button.getAttribute('data-go-step'));
      if (n > maxVisited || n === current) return;
      clearErrors();
      showStep(n, true);
    });
  });

  if (engagement) {
    engagement.addEventListener('change', updateBudget);
  }

  budgetWraps.forEach(function (wrap) {
    var select = wrap.querySelector('select');
    if (select) select.addEventListener('change', updateGuidance);
  });

  form.querySelectorAll('input[name="services"]').forEach(function (input) {
    input.addEventListener('change', function () {
      if (input.value === 'guidance' && input.checked) {
        form.querySelectorAll('input[name="services"]').forEach(function (other) {
          if (other !== input) other.checked = false;
        });
      } else if (input.value !== 'guidance' && input.checked) {
        var guidance = form.querySelector('input[name="services"][value="guidance"]');
        if (guidance) guidance.checked = false;
      }
    });
  });

  form.querySelectorAll('input, select, textarea').forEach(function (control) {
    var eventName = control.tagName === 'SELECT' ? 'change' : 'input';
    control.addEventListener(eventName, function () {
      var name = control.name;
      if (name) setError(name, '');
      if (status) status.textContent = '';
    });
  });

  showStep(1, false);
})();

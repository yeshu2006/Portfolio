/* ===== EMAILJS INIT ===== */
emailjs.init({
  publicKey: "x0J2povdbG-1hiieh"
});

/* ===== SMOOTH SCROLL (Native Alternative) ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    if (this.getAttribute('href') !== "#") {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

/* ===== CUSTOM CURSOR (PRO SMOOTHING) ===== */
const cursor = document.querySelector(".custom-cursor");
if (cursor && window.innerWidth > 768) {
  // Use lerp for smooth trailing
  let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  
  window.addEventListener("mousemove", e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  const renderCursor = () => {
    // Lerp formula
    pos.x += (mouse.x - pos.x) * 0.15;
    pos.y += (mouse.y - pos.y) * 0.15;
    
    // Offset by roughly center of the SVG icon (custom cursor is large, but icon is top left)
    cursor.style.transform = `translate(${pos.x - 20}px, ${pos.y - 10}px)`;
    requestAnimationFrame(renderCursor);
  };
  requestAnimationFrame(renderCursor);

  // Hover states
  const interactables = document.querySelectorAll('a, button, input, .magnetic-btn, .term-radio-group label, .menu-toggle');
  interactables.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });
}

/* ===== MAGNETIC BUTTONS ===== */
const magneticEls = document.querySelectorAll(".magnetic-btn, .magnetic-wrap");
if (window.innerWidth > 768) {
  magneticEls.forEach((btn) => {
    btn.addEventListener("mousemove", function(e) {
      const position = btn.getBoundingClientRect();
      const x = e.pageX - position.left - position.width / 2;
      const y = e.pageY - window.scrollY - position.top - position.height / 2;
      
      const strength = btn.dataset.strength || 20;
      
      btn.style.transform = `translate(${x * (strength / 100)}px, ${y * (strength / 100)}px)`;
    });

    btn.addEventListener("mouseleave", function() {
      btn.style.transform = "translate(0px, 0px)";
      btn.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
    });
    
    btn.addEventListener("mouseenter", function() {
      btn.style.transition = "none";
    });
  });
}

/* ===== 3D TILT EFFECT ON PROJECT CARDS ===== */
const tiltEls = document.querySelectorAll(".tilt-effect");
if (window.innerWidth > 768) {
  tiltEls.forEach(el => {
    const browser = el.querySelector('.pro-browser');
    
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xRot = 15 * ((y - rect.height / 2) / (rect.height / 2));
      const yRot = -15 * ((x - rect.width / 2) / (rect.width / 2));
      
      if(browser) {
        browser.style.transform = `perspective(1000px) rotateX(${xRot}deg) rotateY(${yRot}deg) scale3d(1.02, 1.02, 1.02)`;
      }
    });

    el.addEventListener("mouseleave", () => {
      if(browser) {
        browser.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      }
    });
  });
}

/* ===== PARALLAX IMAGES ===== */
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const parallaxImgs = document.querySelectorAll('.parallax-img');
  
  parallaxImgs.forEach(img => {
    const parent = img.closest('.project-visual');
    if(!parent) return;
    const rect = parent.getBoundingClientRect();
    
    // Only animate if in viewport
    if(rect.top < window.innerHeight && rect.bottom > 0) {
      const yPos = (rect.top / window.innerHeight) * 15; // 15% shift
      img.style.transform = `translateY(${yPos}%) scale(1.1)`;
    }
  });

  // Header scroll effect
  const header = document.querySelector('.header');
  if(scrolled > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

/* ===== INTERSECTION OBSERVER FOR REVEALS ===== */
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      // observer.unobserve(entry.target); // keep it observed if want to re-trigger, but usually one-time is better for performance. we'll leave it to trigger once.
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => {
  observer.observe(el);
});

/* ===== TYPEWRITER ===== */
const words = ["Digital Platforms.", "Seamless APIs.", "Premium Experiences.", "Scalable Architectures."];
let wIdx = 0, cIdx = 0, isDel = false;
const typeEl = document.getElementById("typewriter");

if (typeEl) {
  function type() {
    const word = words[wIdx];
    cIdx = isDel ? cIdx - 1 : cIdx + 1;
    typeEl.textContent = word.substring(0, cIdx);

    let speed = isDel ? 30 : 60;

    if (!isDel && cIdx === word.length) {
      speed = 1500; // Pause at end of word
      isDel = true;
    } else if (isDel && cIdx === 0) {
      isDel = false;
      wIdx = (wIdx + 1) % words.length;
    }

    setTimeout(type, speed);
  }
  type();
}

/* ===== MOBILE MENU ===== */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-item");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("nav-active");
  });

  navItems.forEach(item => {
    item.addEventListener("click", () => {
      navLinks.classList.remove("nav-active");
      
      // Handle Active Class
      document.querySelector(".nav-item.active")?.classList.remove("active");
      item.classList.add("active");
    });
  });
}

/* ===== TERMINAL LOGIC ===== */
const form = document.getElementById("contactForm");
const output = document.getElementById("terminalOutput");
const responseEl = document.getElementById("formResponse");
const submitBtn = document.querySelector(".term-exec-btn");
const steps = document.querySelectorAll(".term-step");

function logTerm(text, type = "info") {
  const line = document.createElement("div");
  line.className = "term-line";
  
  if(type === "error") line.innerHTML = `<span style="color:#ff5f56">[ERR] ${text}</span>`;
  else if(type === "success") line.innerHTML = `<span style="color:#27c93f">[SYS] ${text}</span>`;
  else line.innerHTML = `<span class="info">[SYS] ${text}</span>`;
  
  output.appendChild(line);
  output.parentElement.scrollTop = output.parentElement.scrollHeight;
}

function typeLogTerm(text, speed = 15) {
  return new Promise(resolve => {
    const line = document.createElement("div");
    line.className = "term-line";
    line.style.color = "#a0aec0";
    output.appendChild(line);
    let i = 0;
    function t() {
      if (i < text.length) { 
        line.textContent += text[i]; 
        i++; 
        setTimeout(t, speed); 
      } else { 
        output.parentElement.scrollTop = output.parentElement.scrollHeight; 
        resolve(); 
      }
    }
    t();
  });
}

function goToStep(n) {
  steps.forEach(s => s.classList.remove("active"));
  const target = document.querySelector(`.term-step[data-step="${n}"]`);
  if (target) {
    target.classList.add("active");
    const inp = target.querySelector(".t-input");
    if (inp) setTimeout(() => inp.focus(), 100);
  }
}

function validateTerm(n) {
  const step = document.querySelector(`.term-step[data-step="${n}"]`);
  if(!step) return false;
  
  const input = step.querySelector(".t-input");
  if (input) {
    if (!input.value.trim()) { logTerm("Input required. Aborting.", "error"); input.focus(); return false; }
    if (input.type === "email" && !input.validity.valid) { logTerm("Invalid email format.", "error"); input.focus(); return false; }
    if (input.type === "tel" && (input.value.replace(/\D/g, "").length < 10)) { logTerm("Invalid phone vector.", "error"); input.focus(); return false; }
    return true;
  }
  
  if (n === 4) {
    const sel = document.querySelector('input[name="confirm"]:checked');
    if (!sel) { logTerm("Confirmation required.", "error"); return false; }
    if (sel.value === "no") {
      logTerm("Transmission aborted by user.", "error");
      responseEl.style.color = "#ff5f56";
      responseEl.textContent = "// Session aborted.";
      setTimeout(() => { responseEl.textContent = ""; goToStep(4); }, 2000);
      return false;
    }
    return true;
  }
  return true;
}

async function nextTermStep(n) {
  if (!validateTerm(n)) return;
  const input = steps[n-1].querySelector(".t-input");
  const val = input ? input.value.trim() : document.querySelector('input[name="confirm"]:checked').value;
  
  const mask = n === 1 ? "ID" : n === 2 ? "EMAIL" : n === 3 ? "PHONE" : "CONFIRM";
  await typeLogTerm(`> Parsing ${mask}: VERIFIED`);
  
  if (n < 5) goToStep(n + 1);
}

if (form) {
  document.querySelectorAll(".t-input").forEach((inp, i) => {
    inp.addEventListener("keypress", e => { 
      if (e.key === "Enter") { 
        e.preventDefault(); 
        nextTermStep(i + 1); 
      } 
    });
  });

  document.querySelectorAll('input[name="confirm"]').forEach(r => {
    r.addEventListener("change", () => { 
      if (r.checked && r.value === "yes") setTimeout(() => nextTermStep(4), 300); 
    });
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.style.opacity = "0.5";
    responseEl.textContent = "";

    const name = document.getElementById("user_name").value.trim();
    const email = document.getElementById("user_email").value.trim();
    const phone = document.getElementById("user_phone").value.trim();

    try {
      await typeLogTerm("> Encrypting payload with RSA-4096...");
      await typeLogTerm("> Opening secure socket to gateway...");
      await typeLogTerm("> Executing transmission...");
      
      const res = await emailjs.send("service_mf99dtn", "template_svhueif", {
        user_name: name, user_email: email, user_phone: phone,
        sent_at: new Date().toLocaleString()
      });

      if (res.status === 200) {
        logTerm("Transmission successful. Connection terminated.", "success");
        responseEl.style.color = "#27c93f";
        responseEl.innerHTML = `> MESSAGE DEPLOYED SUCCESSFULLY. <br>> Await response within 24 standard hours.`;
        setTimeout(() => { form.reset(); goToStep(1); logTerm("Session reset. Awaiting new input."); }, 6000);
      }
    } catch (err) {
      logTerm(`Transmission failure: ${err.text || err.message}`, "error");
      responseEl.style.color = "#ff5f56";
      responseEl.innerHTML = `> FATAL ERROR: DELIVERY FAILED.`;
    } finally {
      submitBtn.disabled = false; 
      submitBtn.style.opacity = "1";
    }
  });
}

document.getElementById("viewResume")?.addEventListener("click", () => {
  window.open("https://drive.google.com/file/d/1C1m8m5V8ohO5Ma6_KYKHslWkGtvidg5R/view?usp=sharing", "_blank");
});
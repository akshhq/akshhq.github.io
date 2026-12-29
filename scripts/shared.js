/* ==========================================================================
   Aksh Kumar & AkshHQ Studio — Interactive Scripts
   ========================================================================== */

document.documentElement.classList.add('js-ready');

// 1. Subtle entrance reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

// 2. Sticky header elevation + active section indicator
const siteHeader = document.getElementById('site-header');
const navToggle = document.getElementById('nav-toggle');
const navLinksWrap = document.getElementById('nav-links');
const anchorLinks = document.querySelectorAll('.links a[href^="#"]');
const trackedSections = Array.from(anchorLinks)
  .map((link) => {
    const id = link.getAttribute('href').slice(1);
    return id ? document.getElementById(id) : null;
  })
  .filter(Boolean);

const updateHeaderAndNav = () => {
  if (siteHeader) {
    siteHeader.classList.toggle('scrolled', window.scrollY > 12);
  }

  if (!trackedSections.length) return;
  const scrollPos = window.scrollY + 140;
  let activeId = '';

  trackedSections.forEach((sec) => {
    if (scrollPos >= sec.offsetTop) {
      activeId = sec.id;
    }
  });

  anchorLinks.forEach((link) => {
    const targetId = link.getAttribute('href').slice(1);
    link.classList.toggle('active', Boolean(activeId) && targetId === activeId);
  });
};

window.addEventListener('scroll', updateHeaderAndNav, { passive: true });
updateHeaderAndNav();

// Mobile navigation drawer
if (navToggle && navLinksWrap) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinksWrap.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinksWrap.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinksWrap.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinksWrap.classList.contains('open')) {
      navLinksWrap.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.focus();
    }
  });
}

// 3. Native <dialog> Resume Preview (mobile only; desktop opens in new tab via target="_blank")
const resumeDialog = document.getElementById('resume-modal');
const resumeCloseBtn = document.getElementById('resume-close');
const resumeTriggers = document.querySelectorAll('[data-resume-trigger]');

const isMobileUser = () =>
  window.matchMedia('(max-width: 820px)').matches ||
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

if (resumeDialog) {
  resumeTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      if (!isMobileUser() || typeof resumeDialog.showModal !== 'function') {
        return; // Let native target="_blank" open the PDF in a new tab on desktop
      }
      e.preventDefault();
      resumeDialog.showModal();
    });
  });

  if (resumeCloseBtn) {
    resumeCloseBtn.addEventListener('click', () => resumeDialog.close());
  }

  resumeDialog.addEventListener('click', (e) => {
    if (e.target === resumeDialog) {
      resumeDialog.close();
    }
  });
}

// 4. Category Filter Chips (shared across index.html & akshhq.html)
const filterChips = document.querySelectorAll('.filters .chip[data-filter]');
const projectCards = document.querySelectorAll('.proj-card[data-categories]');

if (filterChips.length && projectCards.length) {
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const selected = chip.getAttribute('data-filter');

      filterChips.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn === chip));
      });

      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-categories') || '').split(/\s+/);
        const matches = selected === 'all' || categories.includes(selected);
        card.classList.toggle('hidden', !matches);
        if (matches) {
          card.classList.add('in');
        }
      });
    });
  });
}

// 5. Interactive Skill-to-Project Highlighting (index.html)
const skillToProjectMap = {
  'Full-Stack Development': ['Himroots Wellness - Himalayan Food & Wellness Storefront', 'Maurice Appliances — Official Website', 'ResQNet'],
  'HTML5': ['Boat Link Medical Equipment Website', 'Maurice Solar — Clean-Tech Energy Solutions'],
  'CSS3': ['Boat Link Medical Equipment Website', 'Maurice Solar — Clean-Tech Energy Solutions'],
  'JavaScript': ['Boat Link Medical Equipment Website', 'College Fest Website', 'Maurice Solar — Clean-Tech Energy Solutions'],
  'React': ['Himroots Wellness - Himalayan Food & Wellness Storefront'],
  'Node.js': ['Himroots Wellness - Himalayan Food & Wellness Storefront'],
  'REST APIs': ['Himroots Wellness - Himalayan Food & Wellness Storefront', 'ResQNet'],
  'Python': ['ActivityProfiler-Desktop', 'ResQNet'],
  'SQL': ['ActivityProfiler-Desktop'],
  'MySQL': [],
  'Git': ['ActivityProfiler-Desktop', 'ResQNet', 'College Fest Website'],
  'GitHub': ['ActivityProfiler-Desktop', 'ResQNet', 'College Fest Website'],
  'Responsive UI': ['Himroots Wellness - Himalayan Food & Wellness Storefront', 'Boat Link Medical Equipment Website', 'College Fest Website', 'Maurice Appliances — Official Website', 'Maurice Solar — Clean-Tech Energy Solutions'],
  'Mobile-First': ['Himroots Wellness - Himalayan Food & Wellness Storefront', 'Boat Link Medical Equipment Website', 'Maurice Appliances — Official Website'],
  'SEO Basics': ['Boat Link Medical Equipment Website', 'Maurice Appliances — Official Website', 'Himroots Wellness - Himalayan Food & Wellness Storefront'],
  'Product UI': ['Himroots Wellness - Himalayan Food & Wellness Storefront', 'Maurice Appliances — Official Website', 'Boat Link Medical Equipment Website'],
  'Logo Design': ['Boat Link Medical Equipment Website']
};

const skillTags = document.querySelectorAll('.skill-tag');
const skillsJump = document.getElementById('skills-jump');
let pinnedSkill = null;

const updateSkillJumpHint = (skillName, targets) => {
  if (!skillsJump) return;
  if (!skillName || !targets) {
    skillsJump.innerHTML = '';
    return;
  }
  skillsJump.innerHTML = `<a href="#projects">Jump to ${targets.length} matching project${targets.length > 1 ? 's' : ''} ↓</a>`;
};

const applyProjectHighlight = (targetTitles) => {
  if (!targetTitles) {
    projectCards.forEach((card) => card.classList.remove('highlighted', 'faded'));
    return;
  }

  projectCards.forEach((card) => {
    const titleEl = card.querySelector('.proj-title');
    const cardTitle = titleEl ? titleEl.textContent.trim() : '';
    const isMatch = targetTitles.includes(cardTitle);
    card.classList.toggle('highlighted', isMatch);
    card.classList.toggle('faded', !isMatch);
  });
};

skillTags.forEach((tag) => {
  const skillName = tag.textContent.trim();
  const targets = skillToProjectMap[skillName];
  if (!targets || !targets.length) return;

  tag.setAttribute('data-interactive', 'true');
  tag.setAttribute('role', 'button');
  tag.setAttribute('tabindex', '0');

  tag.addEventListener('mouseenter', () => {
    if (!pinnedSkill) applyProjectHighlight(targets);
  });

  tag.addEventListener('mouseleave', () => {
    if (!pinnedSkill) applyProjectHighlight(null);
  });

  const togglePin = () => {
    if (pinnedSkill === skillName) {
      pinnedSkill = null;
      tag.classList.remove('active');
      applyProjectHighlight(null);
      updateSkillJumpHint(null, null);
    } else {
      skillTags.forEach((t) => t.classList.remove('active'));
      pinnedSkill = skillName;
      tag.classList.add('active');
      applyProjectHighlight(targets);
      updateSkillJumpHint(skillName, targets);
    }
  };

  tag.addEventListener('click', togglePin);
  tag.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      togglePin();
    }
  });
});

// Optional filter trigger links (e.g. capability cards jumping to filtered projects)
document.querySelectorAll('[data-set-filter]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const targetFilter = trigger.getAttribute('data-set-filter');
    const chip = document.querySelector(`.filters .chip[data-filter="${targetFilter}"]`);
    if (chip) chip.click();
  });
});

// 6. Studio Project Brief Builder (akshhq.html)
const briefType = document.getElementById('brief-type');
const briefNotes = document.getElementById('brief-notes');
const briefWhatsapp = document.getElementById('brief-whatsapp');
const briefEmail = document.getElementById('brief-email');
const briefCopy = document.getElementById('brief-copy');
const briefStatus = document.getElementById('brief-status');

if (briefType && briefNotes) {
  const buildBriefText = () => {
    const business = document.getElementById('brief-business');
    const website = document.getElementById('brief-website');
    const email = document.getElementById('brief-email-address');
    const features = document.getElementById('brief-features');
    const timeline = document.getElementById('brief-timeline');
    const budget = document.getElementById('brief-budget');
    if (business) business.setCustomValidity(business.value.trim() ? '' : 'Please enter your business name.');
    briefNotes.setCustomValidity(briefNotes.value.trim().length >= 5 ? '' : 'Please describe your project objective.');
    if (website) {
      let valid = true;
      if (website.value.trim()) {
        try { const url = new URL(website.value.trim()); valid = ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password; }
        catch { valid = false; }
      }
      website.setCustomValidity(valid ? '' : 'Please enter a valid http or https website URL.');
    }
    for (const field of [business, website, email, briefNotes, features, timeline, budget].filter(Boolean)) {
      if (!field.reportValidity()) return null;
    }
    const lines = [
      "Hi Aksh, I'd like to discuss a project with AkshHQ.",
      "", "Solution: " + briefType.value,
      business?.value.trim() && "Business: " + business.value.trim(),
      website?.value.trim() && "Website: " + website.value.trim(),
      email?.value.trim() && "Reply email: " + email.value.trim(),
      "Objective: " + briefNotes.value.trim(),
      features?.value.trim() && "Requirements: " + features.value.trim(),
      timeline?.value && "Timeline: " + timeline.value,
      budget?.value && "Budget: " + budget.value
    ];
    return lines.filter(line => line !== undefined && line !== false && line !== null && line !== "").join("\n");
  };

  if (briefWhatsapp) {
    briefWhatsapp.addEventListener('click', () => {
      const text = buildBriefText();
      if (text === null) return;
      const msg = encodeURIComponent(text);
      window.open(`https://wa.me/919811252080?text=${msg}`, '_blank', 'noopener,noreferrer');
    });
  }

  if (briefEmail) {
    briefEmail.addEventListener('click', () => {
      const subject = encodeURIComponent(`AkshHQ Inquiry — ${briefType.value}`);
      const text = buildBriefText();
      if (text === null) return;
      const body = encodeURIComponent(text);
      window.location.href = `mailto:akshkworks@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  if (briefCopy) {
    briefCopy.addEventListener('click', async () => {
      const text = buildBriefText();
      if (text === null) return;
      try {
        await navigator.clipboard.writeText(text);
        if (briefStatus) briefStatus.textContent = 'Brief copied to clipboard.';
      } catch {
        if (briefStatus) briefStatus.textContent = 'Could not copy automatically — please use Email or WhatsApp.';
      }
    });
  }
}

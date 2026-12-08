// Site navigation and utilities
document.addEventListener('DOMContentLoaded', function() {
  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
      siteNav.classList.toggle('mobile-open');
    });

    // Close mobile menu when a link is clicked
    const navLinks = siteNav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        navToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('mobile-open');
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
      if (!event.target.closest('.site-nav') && !event.target.closest('.nav-toggle')) {
        navToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('mobile-open');
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function(event) {
      if (event.key === 'Escape') {
        navToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('mobile-open');
      }
    });
  }

  // Set active navigation link
  setActiveNavLink();
  window.addEventListener('hashchange', setActiveNavLink);

  // Add copy button to code blocks
  addCopyButtons();

  // Calculate reading time
  calculateReadingTime();
});

function setActiveNavLink() {
  const navLinks = document.querySelectorAll('.site-nav a, .footer-nav a');
  const currentPath = window.location.pathname;

  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    
    // Check if current path matches link
    if (href === currentPath || (currentPath.endsWith('/') && href === currentPath.slice(0, -1)) || (currentPath + '/' === href)) {
      link.classList.add('active');
    }
  });
}

function addCopyButtons() {
  const codeBlocks = document.querySelectorAll('pre');
  
  codeBlocks.forEach(codeBlock => {
    // Create wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block-wrapper';
    
    // Insert wrapper before code block
    codeBlock.parentNode.insertBefore(wrapper, codeBlock);
    
    // Move code block into wrapper
    wrapper.appendChild(codeBlock);
    
    // Create copy button
    const copyButton = document.createElement('button');
    copyButton.className = 'copy-code-btn';
    copyButton.textContent = 'Copy';
    copyButton.setAttribute('aria-label', 'Copy code to clipboard');
    
    // Add copy functionality
    copyButton.addEventListener('click', function() {
      const code = codeBlock.textContent;
      
      // Use modern clipboard API
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => {
          showCopyFeedback(this);
        }).catch(err => {
          // Fallback for browsers that don't support clipboard API
          fallbackCopy(code, this);
        });
      } else {
        // Fallback for older browsers
        fallbackCopy(code, this);
      }
    });
    
    wrapper.appendChild(copyButton);
  });
}

function showCopyFeedback(button) {
  button.classList.add('copied');
  button.textContent = 'Copied!';
  
  setTimeout(() => {
    button.classList.remove('copied');
    button.textContent = 'Copy';
  }, 2000);
}

function fallbackCopy(text, button) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-999999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  
  try {
    document.execCommand('copy');
    showCopyFeedback(button);
  } catch (err) {
    console.error('Failed to copy:', err);
  }
  
  document.body.removeChild(textArea);
}

// Calculate and display reading time
function calculateReadingTime() {
  const article = document.querySelector('article');
  if (!article) return;

  const text = article.textContent;
  const wordsPerMinute = 200;
  const wordCount = text.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / wordsPerMinute);

  const readingTimeElement = document.querySelector('.reading-time');
  if (readingTimeElement) {
    readingTimeElement.textContent = `${readingTime} min read`;
  }
}

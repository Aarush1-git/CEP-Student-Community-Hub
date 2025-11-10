/* ======================================================
   Student Community Hub - Shared JavaScript Functions
   ====================================================== */

// 🌐 Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// 💬 Modal Management
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // prevent background scroll
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// Close modal when clicking outside content
document.addEventListener('click', (e) => {
  const modal = document.querySelector('.modal-overlay.active');
  if (modal && !e.target.closest('.modal-content')) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
});

// 🧭 Active Nav Link Highlight
document.querySelectorAll('.nav-link').forEach(link => {
  if (window.location.pathname.endsWith(link.getAttribute('href'))) {
    link.classList.add('active');
  }
});

// ✨ Utility: Filter Items (used for News & Surveys)
function filterItems(categoryClass, itemSelector, activeClass) {
  const buttons = document.querySelectorAll(categoryClass);
  const items = document.querySelectorAll(itemSelector);

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach(b => b.classList.remove(activeClass));
      btn.classList.add(activeClass);

      items.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hidden');
          item.classList.add('fade-in');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

// Add fade-in animation dynamically
const style = document.createElement('style');
style.innerHTML = `
  .fade-in {
    animation: fadeIn 0.4s ease-in-out;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

// 💡 Sample Alert Actions for Mockup Buttons
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.mock-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      alert('This is a frontend mockup. Backend functionality not implemented yet!');
    });
  });
});
// 📤 Upload Material Popup Logic
const uploadForm = document.getElementById('uploadForm');
if (uploadForm) {
  uploadForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simulate success animation
    const modal = document.getElementById('uploadModal');
    const content = modal.querySelector('.modal-content');
    content.innerHTML = `
      <div class="text-center py-8">
        <div class="text-5xl mb-4">✅</div>
        <h3 class="text-2xl font-bold text-teal-600 mb-2">Upload Successful!</h3>
        <p class="text-gray-600 mb-6">Your material has been submitted for review.</p>
        <button onclick="closeModal('uploadModal')" class="bg-gradient-to-r from-teal-500 to-blue-600 text-white px-5 py-2 rounded-lg font-semibold shadow hover:opacity-90 transition">
          Close
        </button>
      </div>
    `;

    // Automatically close after a delay
    setTimeout(() => closeModal('uploadModal'), 2500);
  });
}

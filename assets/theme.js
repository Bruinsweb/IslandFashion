const header = document.getElementById('header');
const menuToggle = document.querySelector('[data-menu-toggle]');

if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('nav-open');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

const initialInputs = document.querySelectorAll('.initial-input');
const letterLeft = document.getElementById('letterLeft');
const letterCenter = document.getElementById('letterCenter');
const letterRight = document.getElementById('letterRight');
const previewFlag = document.getElementById('previewFlag');

const updateMonogram = () => {
  if (!letterLeft || !letterCenter || !letterRight) return;
  const leftValue = document.getElementById('initial1')?.value.toUpperCase() || letterLeft.textContent.trim();
  const centerValue = document.getElementById('initial2')?.value.toUpperCase() || letterCenter.textContent.trim();
  const rightValue = document.getElementById('initial3')?.value.toUpperCase() || letterRight.textContent.trim();

  letterLeft.textContent = leftValue || letterLeft.textContent;
  letterCenter.textContent = centerValue || letterCenter.textContent;
  letterRight.textContent = rightValue || letterRight.textContent;
};

initialInputs.forEach((input) => {
  input.addEventListener('input', updateMonogram);
  input.addEventListener('keypress', (event) => {
    if (!/[a-zA-Z]/.test(event.key)) {
      event.preventDefault();
    }
  });
});

const flagOptions = document.querySelectorAll('.flag-option');
flagOptions.forEach((flag) => {
  flag.addEventListener('click', () => {
    flagOptions.forEach((option) => option.classList.remove('selected'));
    flag.classList.add('selected');
    if (previewFlag) {
      previewFlag.textContent = flag.dataset.flag;
    }
  });
});

const sizeButtons = document.querySelectorAll('.size-btn');
sizeButtons.forEach((size) => {
  size.addEventListener('click', () => {
    sizeButtons.forEach((option) => option.classList.remove('selected'));
    size.classList.add('selected');
  });
});

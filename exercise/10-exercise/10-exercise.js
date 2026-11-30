function gaming(classButton) {
  const button = document.querySelector
    (classButton);
    
  if (!button.classList.contains('is-toggled')) {
    button.classList.add('is-toggled');
  } else {
    button.classList.remove('is-toggled');
  }
}
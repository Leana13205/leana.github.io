document.addEventListener('DOMContentLoaded', function() {

  const dialogElement = document.getElementById('my-dialog');
  const openButton = document.getElementById('open-dialog');
  const closeButton = document.getElementById('close-dialog');

  let lastFocusedElement;

  openButton.addEventListener('click', () => {
    lastFocusedElement = document.activeElement; 
    dialogElement.showModal(); 
    const firstInput = dialogElement.querySelector('input,select,textarea,button')?.focus();
  });

  if (closeButton) {
    closeButton.addEventListener('click', () => {
      dialogElement.close();
    });
  }

  dialogElement.addEventListener('close', () => {
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  });
});
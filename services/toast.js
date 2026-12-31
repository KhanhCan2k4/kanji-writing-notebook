const toast = document.getElementById('toast');
let toastTimer = null;
function showToast(message, type) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2300);
}
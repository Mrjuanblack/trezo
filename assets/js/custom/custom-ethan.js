//tipificaiones prospectos
document.querySelectorAll('.tipificaciones-toggle').forEach(checkbox => {
  checkbox.addEventListener('change', function () {
    const submenu = this.closest('li').querySelector('.tipificaciones-submenu-list');
    if (submenu) {
      submenu.style.display = this.checked ? 'block' : 'none';
    }
  });
});


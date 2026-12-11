
// Mantém apenas um submenu aberto por vez e fecha ao clicar fora.
document.querySelectorAll('.nav-group').forEach(group => {
 group.addEventListener('toggle', () => {
  if (!group.open) return;
  document.querySelectorAll('.nav-group').forEach(other => {if(other !== group) other.open=false;});
 });
});
document.addEventListener('click', e => {
 if (!e.target.closest('.nav-group')) document.querySelectorAll('.nav-group').forEach(group=>group.open=false);
});

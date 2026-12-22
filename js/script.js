const $ = id => document.getElementById(id);

const T = {
  en: { flag:'🇺🇸', name:'En', hello:'Hello!', lead:'To Log In To Your Account, Enter Your Email Address And Password.', email:'Your email address', password:'Your password', show:'Show', hide:'Hide', forgot:'Forgot Password?', next:'Next step', help:"Don't hesitate to contact us at", done:'Details accepted. This is a demo, so no account was opened.', back:'Back to log in', badEmail:'Enter an email like name@example.com', badPass:'Use at least 6 characters', needEmail:'Enter your email first, then choose Forgot Password.', sent:'Demo: a reset link would be sent to ',
    slides:[['Precision medicine is the new gold standard for cancer treatment','The resulting interactive report include update information about approved or investigational treatments for each patient.'],['Every patient has a unique molecular profile','Reports help care teams compare treatment options for each person.'],['Clear information supports better decisions','Review results and discuss next steps with your care team.']] },
  fr: { flag:'🇫🇷', name:'Fr', hello:'Bonjour !', lead:'Pour vous connecter, saisissez votre adresse e-mail et votre mot de passe.', email:'Votre adresse e-mail', password:'Votre mot de passe', show:'Voir', hide:'Masquer', forgot:'Mot de passe oublié ?', next:'Étape suivante', help:'N’hésitez pas à nous contacter à', done:'Informations acceptées. Ceci est une démo : aucun compte n’a été ouvert.', back:'Retour à la connexion', badEmail:'Saisissez un e-mail comme nom@exemple.com', badPass:'Utilisez au moins 6 caractères', needEmail:'Saisissez d’abord votre e-mail.', sent:'Démo : un lien serait envoyé à ',
    slides:[['La médecine de précision, nouvelle référence contre le cancer','Le rapport interactif présente les traitements approuvés ou à l’étude pour chaque patient.'],['Chaque patient a un profil moléculaire unique','Les rapports aident à comparer les options de traitement.'],['Une information claire aide à mieux décider','Discutez des résultats avec votre équipe soignante.']] },
  es: { flag:'🇪🇸', name:'Es', hello:'¡Hola!', lead:'Para entrar en su cuenta, introduzca su correo y contraseña.', email:'Su correo electrónico', password:'Su contraseña', show:'Ver', hide:'Ocultar', forgot:'¿Olvidó su contraseña?', next:'Siguiente paso', help:'No dude en escribirnos a', done:'Datos aceptados. Es una demo: no se ha abierto ninguna cuenta.', back:'Volver al inicio', badEmail:'Escriba un correo como nombre@ejemplo.com', badPass:'Use al menos 6 caracteres', needEmail:'Escriba primero su correo.', sent:'Demo: se enviaría un enlace a ',
    slides:[['La medicina de precisión es el nuevo estándar contra el cáncer','El informe interactivo muestra tratamientos aprobados o en investigación para cada paciente.'],['Cada paciente tiene un perfil molecular único','Los informes ayudan a comparar opciones de tratamiento.'],['La información clara ayuda a decidir','Comente los resultados con su equipo médico.']] }
};

let lang = 'en', index = 0, toastTimer, loginTimer;
const t = () => T[lang];

function renderSlide() {
  [$('title').textContent, $('text').textContent] = t().slides[index];
  [...$('dots').children].forEach((d, i) => d.classList.toggle('on', i === index));
}
function setLang(code) {
  lang = code;
  document.documentElement.lang = code;
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t()[el.dataset.t]);
  document.querySelectorAll('[data-p]').forEach(el => el.placeholder = t()[el.dataset.p]);
  $('flag').textContent = t().flag;
  $('langName').textContent = t().name;
  $('eye').textContent = $('password').type === 'password' ? t().show : t().hide;
  clearErrors();
  renderSlide();
}
function toast(message) {
  $('toast').textContent = message;
  $('toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('show'), 3000);
}

// Language menu
const menu = document.querySelector('.lang');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  $('langBtn').setAttribute('aria-expanded', open);
}
$('langBtn').onclick = () => toggleMenu(!menu.classList.contains('open'));
$('langMenu').onclick = e => {
  const b = e.target.closest('[data-lang]');
  if (b) { setLang(b.dataset.lang); toggleMenu(false); }
};
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });

// Form
const validEmail = () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('email').value.trim());
function setError(input, box, message) {
  const field = $(input).parentElement;
  field.classList.remove('bad');
  void field.offsetWidth; // restarts the shake
  field.classList.toggle('bad', !!message);
  $(box).textContent = message;
}
function clearErrors() { setError('email', 'emailErr', ''); setError('password', 'passErr', ''); }
$('email').oninput = () => setError('email', 'emailErr', '');
$('password').oninput = () => setError('password', 'passErr', '');

$('eye').onclick = () => {
  const hidden = $('password').type === 'password';
  $('password').type = hidden ? 'text' : 'password';
  $('eye').textContent = hidden ? t().hide : t().show;
};
$('forgot').onclick = () => {
  if (validEmail()) return toast(t().sent + $('email').value.trim());
  setError('email', 'emailErr', t().badEmail);
  $('email').focus();
  toast(t().needEmail);
};
$('submit').addEventListener('click', e => {
  const r = e.currentTarget.getBoundingClientRect();
  const dot = document.createElement('i');
  dot.className = 'ripple';
  dot.style.left = (e.clientX ? (e.clientX - r.left) / r.width * 100 : 50) + '%';
  dot.style.top = '50%';
  e.currentTarget.appendChild(dot);
  setTimeout(() => dot.remove(), 600);
});
$('form').onsubmit = e => {
  e.preventDefault();
  const emailOk = validEmail(), passOk = $('password').value.length >= 6;
  setError('email', 'emailErr', emailOk ? '' : t().badEmail);
  setError('password', 'passErr', passOk ? '' : t().badPass);
  if (!emailOk || !passOk) return;
  $('submit').classList.add('loading');
  clearTimeout(loginTimer);
  loginTimer = setTimeout(() => {
    $('submit').classList.remove('loading');
    $('form').hidden = true;
    $('done').hidden = false;
    $('password').value = '';
  }, 1400);
};
function reset() {
  clearTimeout(loginTimer);
  $('submit').classList.remove('loading');
  $('form').reset();
  clearErrors();
  $('form').hidden = false;
  $('done').hidden = true;
}
$('back').onclick = reset;
$('logo').onclick = e => { e.preventDefault(); reset(); };

// Glass card slideshow
function nextSlide() {
  $('slide').classList.add('out');
  setTimeout(() => {
    index = (index + 1) % t().slides.length;
    renderSlide();
    $('slide').classList.remove('out');
  }, 350);
}
let auto = setInterval(nextSlide, 6000);
$('glass').onclick = () => { clearInterval(auto); nextSlide(); auto = setInterval(nextSlide, 6000); };

// Scale the desktop layout to fit the screen
function fit() {
  document.documentElement.style.setProperty('--zoom', Math.min(1, (innerWidth - 32) / 1129, (innerHeight - 32) / 808).toFixed(3));
}
addEventListener('resize', fit);
fit();
setLang('en');

// Application de consultation des résultats des Olympiades de Mathématiques

// État de l'application
const appState = {
    currentStudent: null,
    allResults: [],
    establishments: [],
    selectedSuggestionIndex: -1
};

// Fonction pour normaliser les chaînes de caractères (pour comparaison)
function normalizeString(str) {
    if (!str) return '';
    return str
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Enlever les accents
        .trim();
}

// Fonction pour formater la date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('fr-FR', options);
}

// Fonction pour normaliser les noms composés (gérer tirets, espaces, double-tirets)
function normalizeCompositeName(name) {
    if (!name) return '';
    // Normaliser : enlever accents, mettre en minuscules
    let normalized = normalizeString(name);
    // Remplacer tous les séparateurs (tirets simples, doubles, espaces) par un caractère unique
    // pour permettre la comparaison flexible
    normalized = normalized.replace(/[\s\-–—]+/g, '');
    return normalized;
}

// Fonction pour trouver un élève dans les résultats
function findStudent(department, establishment, lastName, birthDate) {
    const normalizedEstablishment = normalizeString(establishment);
    const normalizedLastName = normalizeCompositeName(lastName);
    
    const student = appState.allResults.find(result => {
        const matchDepartment = result.department === department;
        const matchEstablishment = normalizeString(result.establishment) === normalizedEstablishment;
        
        // Extraire le nom de famille du studentName (format: "Prénom NOM")
        const nameParts = result.studentName.split(' ');
        const resultLastName = nameParts.length > 0 ? nameParts[nameParts.length - 1] : '';
        const matchLastName = normalizeCompositeName(resultLastName) === normalizedLastName;
        
        const matchBirthDate = result.birthDate === birthDate;
        
        return matchDepartment && matchEstablishment && matchLastName && matchBirthDate;
    });
    
    return student;
}

// Fonction pour afficher les résultats
function displayResults(student) {
    // Cacher la section d'authentification
    document.getElementById('auth-section').style.display = 'none';
    
    // Afficher la section des résultats
    const resultsSection = document.getElementById('results-section');
    resultsSection.style.display = 'block';
    
    // Remplir les informations de l'élève
    document.getElementById('student-info-name').textContent = student.studentName;
    document.getElementById('student-info-details').textContent = 
        `${student.establishment} - Département ${student.department} - ${formatDate(student.birthDate)}`;
    
    // Résultat individuel - afficher uniquement la mention
    const individualScore = student.individualResult || '--';
    document.getElementById('individual-score').textContent = individualScore;
    
    // Résultat d'équipe - afficher uniquement la mention
    const teamScore = student.teamResult || '--';
    document.getElementById('team-score').textContent = teamScore;
    
    // Faire défiler vers le haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Fonction pour afficher un message d'erreur
function showError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    
    // Cacher le message après 5 secondes
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 5000);
}

// Fonction pour gérer la soumission du formulaire
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Récupérer les valeurs du formulaire
    const department = document.getElementById('department').value;
    const establishment = document.getElementById('establishment').value.trim();
    const lastName = document.getElementById('student-name').value.trim().toUpperCase();
    const birthDate = document.getElementById('birth-date').value;
    
    // Vérifier que tous les champs sont remplis
    if (!department || !establishment || !lastName || !birthDate) {
        showError('Veuillez remplir tous les champs du formulaire.');
        return;
    }
    
    // Rechercher l'élève
    const student = findStudent(department, establishment, lastName, birthDate);
    
    if (student) {
        appState.currentStudent = student;
        displayResults(student);
    } else {
        showError('Aucun résultat trouvé. Veuillez vérifier vos informations (nom de famille, date de naissance, établissement, département).');
    }
}

// Fonction pour gérer le bouton de déconnexion
function handleLogout() {
    appState.currentStudent = null;
    
    // Réinitialiser le formulaire
    document.getElementById('auth-form').reset();
    
    // Cacher les résultats
    document.getElementById('results-section').style.display = 'none';
    
    // Afficher l'authentification
    document.getElementById('auth-section').style.display = 'flex';
    
    // Cacher le message d'erreur
    document.getElementById('error-message').style.display = 'none';
    
    // Faire défiler vers le haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Fonction pour initialiser l'autocomplétion des établissements
function initEstablishmentAutocomplete() {
    const input = document.getElementById('establishment');
    const suggestionsDiv = document.getElementById('establishment-suggestions');
    const departmentSelect = document.getElementById('department');
    
    if (!input || !suggestionsDiv) return;
    
    // Fonction pour filtrer et afficher les suggestions
    function showSuggestions(searchTerm, selectedDepartment) {
        const normalizedSearch = normalizeString(searchTerm);
        
        // Filtrer les établissements
        let filtered = appState.establishments.filter(est => {
            const matchesSearch = normalizeString(est.name).includes(normalizedSearch);
            const matchesDepartment = !selectedDepartment || est.department === selectedDepartment;
            return matchesSearch && matchesDepartment;
        });
        
        // Limiter à 10 résultats
        filtered = filtered.slice(0, 10);
        
        if (filtered.length === 0 && searchTerm.length > 0) {
            suggestionsDiv.innerHTML = '<div class="no-suggestions">Aucun établissement trouvé</div>';
            suggestionsDiv.classList.add('active');
        } else if (filtered.length > 0) {
            suggestionsDiv.innerHTML = filtered.map((est, index) => `
                <div class="suggestion-item" data-index="${index}" data-name="${est.name}">
                    <div>${est.name}</div>
                    <div class="suggestion-department">Département ${est.department}</div>
                </div>
            `).join('');
            suggestionsDiv.classList.add('active');
            appState.selectedSuggestionIndex = -1;
            
            // Ajouter les événements de clic sur chaque suggestion
            suggestionsDiv.querySelectorAll('.suggestion-item').forEach(item => {
                item.addEventListener('click', () => {
                    input.value = item.getAttribute('data-name');
                    suggestionsDiv.classList.remove('active');
                    suggestionsDiv.innerHTML = '';
                });
            });
        } else {
            suggestionsDiv.classList.remove('active');
            suggestionsDiv.innerHTML = '';
        }
    }
    
    // Fonction pour masquer les suggestions
    function hideSuggestions() {
        setTimeout(() => {
            suggestionsDiv.classList.remove('active');
            suggestionsDiv.innerHTML = '';
        }, 200);
    }
    
    // Événement sur la saisie
    input.addEventListener('input', (e) => {
        const searchTerm = e.target.value;
        const selectedDepartment = departmentSelect.value;
        
        if (searchTerm.length >= 2) {
            showSuggestions(searchTerm, selectedDepartment);
        } else {
            hideSuggestions();
        }
    });
    
    // Événement sur le focus
    input.addEventListener('focus', (e) => {
        if (e.target.value.length >= 2) {
            showSuggestions(e.target.value, departmentSelect.value);
        }
    });
    
    // Événement sur le blur
    input.addEventListener('blur', hideSuggestions);
    
    // Navigation au clavier
    input.addEventListener('keydown', (e) => {
        const items = suggestionsDiv.querySelectorAll('.suggestion-item');
        
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            appState.selectedSuggestionIndex = Math.min(
                appState.selectedSuggestionIndex + 1, 
                items.length - 1
            );
            updateSelectedSuggestion(items);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            appState.selectedSuggestionIndex = Math.max(
                appState.selectedSuggestionIndex - 1, 
                -1
            );
            updateSelectedSuggestion(items);
        } else if (e.key === 'Enter' && appState.selectedSuggestionIndex >= 0) {
            e.preventDefault();
            const selectedItem = items[appState.selectedSuggestionIndex];
            if (selectedItem) {
                input.value = selectedItem.getAttribute('data-name');
                hideSuggestions();
            }
        } else if (e.key === 'Escape') {
            hideSuggestions();
        }
    });
    
    // Mettre à jour la suggestion sélectionnée visuellement
    function updateSelectedSuggestion(items) {
        items.forEach((item, index) => {
            if (index === appState.selectedSuggestionIndex) {
                item.classList.add('selected');
                item.scrollIntoView({ block: 'nearest' });
            } else {
                item.classList.remove('selected');
            }
        });
    }
    
    // Mettre à jour les suggestions quand le département change
    departmentSelect.addEventListener('change', () => {
        if (input.value.length >= 2) {
            showSuggestions(input.value, departmentSelect.value);
        }
    });
}

// Fonction d'initialisation
function initializeApp() {
    // Vérifier que les données sont chargées
    if (typeof RESULTS_DATA === 'undefined') {
        console.error('Les données des résultats ne sont pas chargées.');
        showError('Erreur : Les données des résultats ne sont pas disponibles.');
        return;
    }
    
    // Charger les données dans l'état de l'application
    appState.allResults = RESULTS_DATA;
    
    // Extraire la liste unique des établissements avec leur département (clé = nom normalisé + département)
    const establishmentMap = new Map();
    RESULTS_DATA.forEach(result => {
        if (result.establishment && result.department) {
            const key = normalizeString(result.establishment) + '|' + result.department;
            if (!establishmentMap.has(key)) {
                establishmentMap.set(key, {
                    name: result.establishment,
                    department: result.department
                });
            }
        }
    });
    appState.establishments = Array.from(establishmentMap.values()).sort((a, b) => {
        // Tri par nom puis département
        const nameCmp = a.name.localeCompare(b.name);
        if (nameCmp !== 0) return nameCmp;
        return a.department.localeCompare(b.department);
    });
    
    console.log(`Application initialisée avec ${appState.allResults.length} résultats.`);
    console.log(`${appState.establishments.length} établissements distincts trouvés.`);
    
    // Ajouter l'événement de soumission du formulaire
    const authForm = document.getElementById('auth-form');
    if (authForm) {
        authForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Ajouter l'événement du bouton de déconnexion
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Initialiser l'autocomplétion pour les établissements
    initEstablishmentAutocomplete();
}

// Démarrer l'application quand le DOM est chargé
document.addEventListener('DOMContentLoaded', initializeApp);
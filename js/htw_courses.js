// Funktionen für die Filterung und Suche von Kursen
let allCourses = [];
let filteredCourses = [];

// Funktion zum dynamischen Laden der Kurse aus der JSON-Datei
function loadHTWCourses() {
  // Pfad zur JSON-Datei mit den HTW-Kursen
  const jsonPath = '../htw_courses.json';
  
  // Container für die Kurse auf der Seite
  const coursesSection = document.querySelector('.courses-container');
  
  // Lade die JSON-Datei
  fetch(jsonPath)
    .then(response => {
      if (!response.ok) {
        throw new Error('Netzwerkantwort war nicht ok');
      }
      return response.json();
    })
    .then(data => {
      // Sammle alle Kurse in ein flaches Array
      data.forEach(category => {
        category.courses.forEach(course => {
          course.category = category.category; // Kategorie zum Kurs hinzufügen
          allCourses.push(course);
        });
      });
      
      // Initialisiere die gefilterten Kurse mit allen Kursen
      filteredCourses = [...allCourses];
      
      // Initialisiere die Filter
      initializeFilters();
      
      // Zeige die Kurse an
      displayCourses(filteredCourses);
    })
    .catch(error => {
      console.error('Fehler beim Laden der HTW-Kurse:', error);
    });
}

// Funktion zum Initialisieren der Filter
function initializeFilters() {
  // Sammle alle einzigartigen Kategorien und Semester
  const categories = [...new Set(allCourses.map(course => course.category))];
  const semesters = [...new Set(allCourses.map(course => course.semester))].sort((a, b) => a - b);
  
  // Füge die Kategorien zum Filter hinzu
  const categoryFilter = document.getElementById('category-filter');
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
  
  // Füge die Semester zum Filter hinzu
  const semesterFilter = document.getElementById('semester-filter');
  semesters.forEach(semester => {
    const option = document.createElement('option');
    option.value = semester;
    option.textContent = `Semester ${semester}`;
    semesterFilter.appendChild(option);
  });
  
  // Event-Listener für die Filter
  document.getElementById('filter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    applyFilters();
  });
  
  // Event-Listener für die Suche
  document.getElementById('search-input').addEventListener('input', function() {
    applyFilters();
  });
  
  // Event-Listener für das Zurücksetzen der Filter
  document.getElementById('reset-filters').addEventListener('click', function() {
    document.getElementById('category-filter').value = '';
    document.getElementById('semester-filter').value = '';
    document.getElementById('search-input').value = '';
    applyFilters();
  });
}

// Funktion zum Anwenden der Filter
function applyFilters() {
  const categoryValue = document.getElementById('category-filter').value;
  const semesterValue = document.getElementById('semester-filter').value;
  const searchValue = document.getElementById('search-input').value.toLowerCase();
  
  // Filtere die Kurse basierend auf den ausgewählten Filtern
  filteredCourses = allCourses.filter(course => {
    // Kategorie-Filter
    if (categoryValue && course.category !== categoryValue) {
      return false;
    }
    
    // Semester-Filter
    if (semesterValue && course.semester !== parseInt(semesterValue)) {
      return false;
    }
    
    // Suche
    if (searchValue) {
      const titleMatch = course.title.toLowerCase().includes(searchValue);
      const codeMatch = course.code.toLowerCase().includes(searchValue);
      const descMatch = course.description.toLowerCase().includes(searchValue);
      
      if (!titleMatch && !codeMatch && !descMatch) {
        return false;
      }
    }
    
    return true;
  });
  
  // Zeige die gefilterten Kurse an
  displayCourses(filteredCourses);
}

// Funktion zum Anzeigen der Kurse
function displayCourses(courses) {
  const coursesContainer = document.querySelector('.courses-container');
  coursesContainer.innerHTML = ''; // Leere den Container
  
  // Wenn keine Kurse gefunden wurden
  if (courses.length === 0) {
    const noResults = document.createElement('div');
    noResults.className = 'no-results';
    noResults.textContent = 'Keine Kurse gefunden. Bitte passe deine Filter an.';
    coursesContainer.appendChild(noResults);
    return;
  }
  
  // Gruppiere die Kurse nach Semester
  const coursesBySemester = {};
  courses.forEach(course => {
    if (!coursesBySemester[course.semester]) {
      coursesBySemester[course.semester] = [];
    }
    coursesBySemester[course.semester].push(course);
  });
  
  // Sortiere die Semester
  const sortedSemesters = Object.keys(coursesBySemester).sort((a, b) => a - b);
  
  // Erstelle für jedes Semester einen Abschnitt
  sortedSemesters.forEach(semester => {
    const semesterSection = document.createElement('div');
    semesterSection.className = 'semester-section';
    
    // Erstelle den Semester-Titel
    const semesterTitle = document.createElement('h3');
    semesterTitle.className = 'semester-title';
    semesterTitle.textContent = `Semester ${semester}`;
    semesterSection.appendChild(semesterTitle);
    
    // Erstelle den Container für die Kurskarten
    const courseList = document.createElement('div');
    courseList.className = 'course-list';
    
    // Sortiere die Kurse nach Kategorie und Titel
    const sortedCourses = coursesBySemester[semester].sort((a, b) => {
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return a.title.localeCompare(b.title);
    });
    
    // Füge jeden Kurs in diesem Semester hinzu
    sortedCourses.forEach(course => {
      // Erstelle eine eindeutige ID für den Kurs
      const courseId = `htw-${course.code.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
      
      // Erstelle die Kurskarte
      const courseCard = document.createElement('div');
      courseCard.className = 'course-card';
      courseCard.dataset.category = course.category;
      
      // Füge die Kategorie-Badge hinzu
      const categoryBadge = document.createElement('div');
      categoryBadge.className = 'category-badge';
      categoryBadge.textContent = course.category;
      courseCard.appendChild(categoryBadge);
      
      // Füge den Kurstitel hinzu
      const courseTitle = document.createElement('h4');
      courseTitle.textContent = course.title;
      courseCard.appendChild(courseTitle);
      
      // Füge den Kurscode hinzu
      const courseCode = document.createElement('div');
      courseCode.className = 'course-code';
      courseCode.textContent = course.code;
      courseCard.appendChild(courseCode);
      
      // Füge die Kursbeschreibung hinzu
      const courseDesc = document.createElement('p');
      courseDesc.className = 'course-description';
      courseDesc.textContent = course.description;
      courseCard.appendChild(courseDesc);
      
      // Füge die ECTS-Punkte hinzu
      const courseEcts = document.createElement('div');
      courseEcts.className = 'course-ects';
      courseEcts.textContent = `${course.ects} ECTS`;
      courseCard.appendChild(courseEcts);
      
      // Füge den "Details anzeigen"-Button hinzu
      const detailsButton = document.createElement('button');
      detailsButton.className = 'btn details-btn';
      detailsButton.textContent = 'Details anzeigen';
      detailsButton.setAttribute('onclick', `toggleCourseDetails('${courseId}')`);
      courseCard.appendChild(detailsButton);
      
      // Erstelle den Details-Container
      const detailsDiv = document.createElement('div');
      detailsDiv.id = courseId;
      detailsDiv.className = 'course-details';
      
      // Füge Lernmaterialien hinzu
      const materialsTitle = document.createElement('h5');
      materialsTitle.textContent = 'Lernmaterialien';
      detailsDiv.appendChild(materialsTitle);
      
      const materialsList = document.createElement('ul');
      course.materials.forEach(material => {
        const listItem = document.createElement('li');
        listItem.textContent = material;
        materialsList.appendChild(listItem);
      });
      detailsDiv.appendChild(materialsList);
      
      // Füge Lerntipps hinzu
      const tipsTitle = document.createElement('h5');
      tipsTitle.textContent = 'Lerntipps';
      detailsDiv.appendChild(tipsTitle);
      
      const tipsPara = document.createElement('p');
      tipsPara.textContent = course.tips;
      detailsDiv.appendChild(tipsPara);
      
      // Füge den Details-Container zur Kurskarte hinzu
      courseCard.appendChild(detailsDiv);
      
      // Füge die Kurskarte zur Kursliste hinzu
      courseList.appendChild(courseCard);
    });
    
    // Füge die Kursliste zum Semester-Abschnitt hinzu
    semesterSection.appendChild(courseList);
    
    // Füge den Semester-Abschnitt zum Kursbereich hinzu
    coursesContainer.appendChild(semesterSection);
  });
}

// Funktion zum Ein-/Ausblenden der Kursdetails
function toggleCourseDetails(courseId) {
  const courseDetails = document.getElementById(courseId);
  
  if (courseDetails) {
    // Toggle-Funktionalität: Wenn sichtbar, dann ausblenden, sonst anzeigen
    if (courseDetails.style.display === 'block') {
      courseDetails.style.display = 'none';
      courseDetails.previousElementSibling.textContent = 'Details anzeigen';
    } else {
      courseDetails.style.display = 'block';
      courseDetails.previousElementSibling.textContent = 'Details ausblenden';
    }
  }
}

// Führe die Funktion aus, wenn das DOM geladen ist
document.addEventListener('DOMContentLoaded', function() {
  // Prüfe, ob wir auf der Kursseite sind
  if (window.location.pathname.includes('courses.html')) {
    loadHTWCourses();
  }
});

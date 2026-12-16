/**
 * Studentenhilfe Website - JavaScript-Funktionalität
 * Entwickelt von M.Ata Suleiman, Sherwan Diko, Mofadal Almanari und Yahya Elshekh Selo
 */

// Warte, bis das DOM vollständig geladen ist
document.addEventListener('DOMContentLoaded', function() {
    // Kontaktformular-Funktionalität
    const contactForm = document.getElementById('contactForm');
    const formConfirmation = document.getElementById('formConfirmation');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Verhindere das tatsächliche Absenden des Formulars
            
            // Einfache Formularvalidierung
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                // Verstecke das Formular und zeige die Bestätigungsnachricht
                contactForm.style.display = 'none';
                formConfirmation.style.display = 'block';
                
                // Formular zurücksetzen (für den Fall, dass der Benutzer zurückkehrt)
                contactForm.reset();
            }
        });
    }
    
    // Funktion zum Zurücksetzen des Formulars und Anzeigen des Formulars erneut
    window.resetForm = function() {
        if (contactForm && formConfirmation) {
            formConfirmation.style.display = 'none';
            contactForm.style.display = 'block';
        }
    };
    
    // Funktion zum Anzeigen/Ausblenden der Kursdetails
    window.showCourseDetails = function(courseId) {
        const courseDetails = document.getElementById(courseId);
        
        if (courseDetails) {
            // Toggle-Funktionalität: Wenn sichtbar, dann ausblenden, sonst anzeigen
            if (courseDetails.style.display === 'block') {
                courseDetails.style.display = 'none';
            } else {
                // Zuerst alle anderen Kursdetails ausblenden
                const allDetails = document.querySelectorAll('.course-details');
                allDetails.forEach(detail => {
                    detail.style.display = 'none';
                });
                
                // Dann die gewünschten Details anzeigen
                courseDetails.style.display = 'block';
            }
        }
    };
    
    // Funktion für responsive Navigation (für mobile Ansicht)
    const setupResponsiveNav = function() {
        const header = document.querySelector('header');
        const nav = document.querySelector('nav');
        
        // Füge einen Button für mobile Navigation hinzu, wenn die Bildschirmbreite klein ist
        if (window.innerWidth <= 768 && !document.querySelector('.mobile-nav-toggle')) {
            const mobileNavToggle = document.createElement('button');
            mobileNavToggle.className = 'mobile-nav-toggle';
            mobileNavToggle.innerHTML = '☰';
            mobileNavToggle.style.cssText = `
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                display: block;
                position: absolute;
                top: 1rem;
                right: 1rem;
                color: var(--primary-color);
            `;
            
            header.appendChild(mobileNavToggle);
            
            // Verstecke die Navigation standardmäßig auf mobilen Geräten
            nav.style.display = 'none';
            
            // Toggle-Funktionalität für die mobile Navigation
            mobileNavToggle.addEventListener('click', function() {
                if (nav.style.display === 'none') {
                    nav.style.display = 'block';
                    mobileNavToggle.innerHTML = '✕';
                } else {
                    nav.style.display = 'none';
                    mobileNavToggle.innerHTML = '☰';
                }
            });
        } else if (window.innerWidth > 768) {
            // Entferne den mobilen Navigationsbutton, wenn der Bildschirm groß genug ist
            const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
            if (mobileNavToggle) {
                mobileNavToggle.remove();
            }
            
            // Stelle sicher, dass die Navigation sichtbar ist
            nav.style.display = 'block';
        }
    };
    
    // Führe die responsive Navigation beim Laden und bei Größenänderungen aus
    setupResponsiveNav();
    window.addEventListener('resize', setupResponsiveNav);
    
    // Smooth Scrolling für Anker-Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Nur für tatsächliche Anker-Links, nicht für Links mit href="#"
            if (targetId !== '#') {
                e.preventDefault();
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Aktive Navigationslinks hervorheben
    const highlightCurrentPage = function() {
        const currentPage = window.location.pathname;
        const navLinks = document.querySelectorAll('nav a');
        
        navLinks.forEach(link => {
            // Entferne zuerst alle aktiven Klassen
            link.classList.remove('active');
            
            // Überprüfe, ob der Link zur aktuellen Seite passt
            const linkPath = link.getAttribute('href');
            if (currentPage.endsWith(linkPath) || 
                (currentPage.endsWith('/') && linkPath === 'index.html')) {
                link.classList.add('active');
            }
        });
    };
    
    // Führe die Hervorhebung beim Laden aus
    highlightCurrentPage();
});

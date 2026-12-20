// Global variables
let allPublications = [];
let showingSelected = true;
let allProjects = [];

// Fallback when i18n.js is not loaded
const translate = typeof t === 'function' ? t : key => ({
  'pubs.selected': 'Selected Publications',
  'pubs.all': 'All Publications',
  'pubs.showAll': 'Show All',
  'pubs.showSelected': 'Show Selected'
})[key] || key;

// Re-render language-dependent dynamic content
document.addEventListener('site:languagechange', () => {
  updatePublicationLabels();
  if (allProjects.length > 0) renderProjects(allProjects, true);
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
  // Load publications data
  loadPublications();
  loadProjects();

  // Initialize animation delays for sections
  const sections = document.querySelectorAll('section');
  sections.forEach((section, index) => {
    section.style.animationDelay = `${index * 0.1}s`;
  });

  // Add event listener for toggle button
  const toggleButton = document.getElementById('toggle-publications');
  if (toggleButton) {
    toggleButton.addEventListener('click', togglePublications);
  }

  // Highlight active nav link based on scroll position
  const navLinks = document.querySelectorAll('#site-nav ul li a[href^="#"]');
  if (navLinks.length > 0) {
    const sectionEls = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sectionEls.forEach(s => observer.observe(s));
  }
});

// Load publications from JSON file
function loadPublications() {
  fetch('publications.json')
    .then(response => {
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      console.log("Publications loaded successfully:", data);
      allPublications = data.publications;
      renderPublications(true);
    })
    .catch(error => {
      console.error('Error loading publications:', error);
      // Create fallback publications display if JSON loading fails
      displayFallbackPublications();
    });
}

// Load projects from JSON file
function loadProjects() {
  fetch('projects.json')
    .then(response => {
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      console.log("Projects loaded successfully:", data);
      allProjects = data.projects;
      renderProjects(allProjects, true);
    })
    .catch(error => {
      console.error('Error loading projects:', error);
      const container = document.getElementById('projects-container');
      if (container) {
          container.innerHTML = `Error loading projects.`;
      }
    });
}

// Render projects
function renderProjects(projects, selectedOnly) {
  const container = document.getElementById('projects-container');
  if (!container) return;
  
  container.innerHTML = '';
  
  const projectsToShow = selectedOnly ? 
    projects.filter(p => p.selected === 1) : 
    projects;
  
  projectsToShow.forEach(project => {
    const projectElement = createProjectElement(project);
    container.appendChild(projectElement);
  });
}

// Create HTML element for a project
function createProjectElement(project) {
  const projectItem = document.createElement('div');
  projectItem.className = 'project-item';
  
  // Header with title and years
  const header = document.createElement('div');
  header.className = 'project-header';
  
  const title = document.createElement('div');
  title.className = 'project-title';
  title.textContent = localizedField(project, 'title');
  header.appendChild(title);
  
  if (project.years) {
    const years = document.createElement('div');
    years.className = 'project-years';
    years.textContent = project.years;
    header.appendChild(years);
  }
  
  projectItem.appendChild(header);
  
  // Role
  if (project.role) {
    const role = document.createElement('div');
    role.className = 'project-role';
    role.textContent = localizedField(project, 'role');
    projectItem.appendChild(role);
  }
  
  // Major Project
  if (project.major_project) {
    const major = document.createElement('div');
    major.className = 'project-major';
    major.textContent = localizedField(project, 'major_project');
    projectItem.appendChild(major);
  }
  
  // Description
  if (project.description) {
    const desc = document.createElement('div');
    desc.className = 'project-desc';
    desc.textContent = localizedField(project, 'description');
    projectItem.appendChild(desc);
  }
  
  return projectItem;
}

// Fallback if JSON loading fails
function displayFallbackPublications() {
  const container = document.getElementById('publications-container');
  container.innerHTML = `Error loading publications.`;
}

// Toggle between showing all or selected publications
function togglePublications() {
  showingSelected = !showingSelected;
  renderPublications(showingSelected);
  
  updatePublicationLabels();
}

function updatePublicationLabels() {
  const toggleButton = document.getElementById('toggle-publications');
  if (toggleButton) toggleButton.textContent = translate(showingSelected ? 'pubs.showAll' : 'pubs.showSelected');
  const toggleHeader = document.getElementById('toggle-header');
  if (toggleHeader) toggleHeader.textContent = translate(showingSelected ? 'pubs.selected' : 'pubs.all');
}

// Pick the Chinese variant of a project field (e.g. title_zh) when available
function localizedField(item, field) {
  const isZh = document.documentElement.getAttribute('data-lang') === 'zh';
  return (isZh && item[field + '_zh']) || item[field];
}

// Render publications based on selection state
function renderPublications(selectedOnly) {
  const publicationsContainer = document.getElementById('publications-container');
  publicationsContainer.innerHTML = '';
  
  const pubsToShow = selectedOnly ? 
    allPublications.filter(pub => pub.selected === 1) : 
    allPublications;
  
  pubsToShow.forEach(publication => {
    const pubElement = createPublicationElement(publication);
    publicationsContainer.appendChild(pubElement);
  });
}

// Create HTML element for a publication
function createPublicationElement(publication) {
  const pubItem = document.createElement('div');
  pubItem.className = 'publication-item';
  
  // Create thumbnail when an image is available.
  if (publication.thumbnail) {
    const thumbnail = document.createElement('div');
    thumbnail.className = 'pub-thumbnail';
    thumbnail.onclick = () => openModal(publication.thumbnail);

    const thumbnailImg = document.createElement('img');
    thumbnailImg.src = publication.thumbnail;
    thumbnailImg.alt = `${publication.title} thumbnail`;
    thumbnail.appendChild(thumbnailImg);
    pubItem.appendChild(thumbnail);
  }
  
  // Create content container
  const content = document.createElement('div');
  content.className = 'pub-content';
  
  // Add title
  const title = document.createElement('div');
  title.className = 'pub-title';
  title.textContent = publication.title;
  content.appendChild(title);
  
  // Add authors with highlight
  const authors = document.createElement('div');
  authors.className = 'pub-authors';
  
  // Format authors with highlighting
  let authorsHTML = '';
  publication.authors.forEach((author, index) => {
    if (author.includes('Author 3')) { // TODO: Highlight specific author
      authorsHTML += `<span class="highlight-name">${author}</span>`;
    } else {
      authorsHTML += author;
    }
    
    if (index < publication.authors.length - 1) {
      authorsHTML += ', ';
    }
  });
  
  authors.innerHTML = authorsHTML;
  content.appendChild(authors);
  
  // Add venue with award if present
  const venueContainer = document.createElement('div');
  venueContainer.className = 'pub-venue-container';
  
  const venue = document.createElement('div');
  venue.className = 'pub-venue';
  venue.textContent = publication.venue;
  venueContainer.appendChild(venue);
  
  // Add award if it exists
  if (publication.award && publication.award.length > 0) {
    const award = document.createElement('div');
    award.className = 'pub-award';
    award.textContent = publication.award;
    venueContainer.appendChild(award);
  }
  
  content.appendChild(venueContainer);
  
  // Add links if they exist
  if (publication.links) {
    const links = document.createElement('div');
    links.className = 'pub-links';
    
    if (publication.links.pdf) {
      const pdfLink = document.createElement('a');
      pdfLink.href = publication.links.pdf;
      pdfLink.textContent = '[PDF]';
      links.appendChild(pdfLink);
    }
    
    if (publication.links.code) {
      const codeLink = document.createElement('a');
      codeLink.href = publication.links.code;
      codeLink.textContent = '[Code]';
      links.appendChild(codeLink);
    }
    
    if (publication.links.project) {
      const projectLink = document.createElement('a');
      projectLink.href = publication.links.project;
      projectLink.textContent = '[Project Page]';
      links.appendChild(projectLink);
    }

    if (publication.links.certificate) {
      const certificateLink = document.createElement('a');
      certificateLink.href = publication.links.certificate;
      certificateLink.textContent = '[Certificate]';
      links.appendChild(certificateLink);
    }

    content.appendChild(links);
  }
  
  // Assemble the publication item
  pubItem.appendChild(content);
  
  return pubItem;
}

// Modal functionality for viewing original images
function openModal(imageSrc) {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  modal.style.display = "block";
  setTimeout(() => {
    modal.classList.add('show');
  }, 10);
  modalImg.src = imageSrc;
}

function closeModal() {
  const modal = document.getElementById('imageModal');
  modal.classList.remove('show');
  setTimeout(() => {
    modal.style.display = "none";
  }, 300);
}

// Close modal when clicking outside the image
window.onclick = function(event) {
  const modal = document.getElementById('imageModal');
  if (event.target == modal) {
    closeModal();
  }
}

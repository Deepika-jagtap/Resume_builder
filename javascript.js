
        document.addEventListener('DOMContentLoaded', function() {
            // Toggle sections
            const toggles = document.querySelectorAll('.section-toggle');
            toggles.forEach(toggle => {
                toggle.addEventListener('click', () => {
                    const content = toggle.nextElementSibling;
                    content.classList.toggle('active');
                    const icon = toggle.querySelector('i');
                    icon.classList.toggle('fa-chevron-down');
                    icon.classList.toggle('fa-chevron-up');
                });
            });

            // Add experience
            const addExperienceBtn = document.getElementById('add-experience');
            let experienceCount = 1;
            
            addExperienceBtn.addEventListener('click', () => {
                experienceCount++;
                const newExperience = document.createElement('div');
                newExperience.className = 'experience-form';
                newExperience.innerHTML = `
                    <hr style="margin: 20px 0; border-top: 1px dashed #ddd;">
                    <div class="form-group">
                        <label for="jobTitle${experienceCount}">Job Title</label>
                        <input type="text" id="jobTitle${experienceCount}" placeholder="Job Title">
                    </div>
                    <div class="form-group">
                        <label for="company${experienceCount}">Company</label>
                        <input type="text" id="company${experienceCount}" placeholder="Company Name">
                    </div>
                    <div class="form-group">
                        <label for="jobDate${experienceCount}">Date</label>
                        <input type="text" id="jobDate${experienceCount}" placeholder="Jan 2020 - Present">
                    </div>
                    <div class="form-group">
                        <label for="jobLocation${experienceCount}">Location</label>
                        <input type="text" id="jobLocation${experienceCount}" placeholder="Location">
                    </div>
                    <div class="form-group">
                        <label for="jobDescription${experienceCount}">Description</label>
                        <textarea id="jobDescription${experienceCount}" placeholder="Responsibilities and achievements..."></textarea>
                    </div>
                    <button class="remove-btn remove-experience"><i class="fas fa-trash"></i> Remove</button>
                `;
                document.getElementById('experience-container').appendChild(newExperience);
                
                //remove button
                newExperience.querySelector('.remove-experience').addEventListener('click', function() {
                    this.parentElement.remove();
                    updatePreview();
                });
                
                // Add  new fields
                addInputListenersToNewElements(newExperience);
            });

            // Add education
            const addEducationBtn = document.getElementById('add-education');
            let educationCount = 1;
            
            addEducationBtn.addEventListener('click', () => {
                educationCount++;
                const newEducation = document.createElement('div');
                newEducation.className = 'education-form';
                newEducation.innerHTML = `
                    <hr style="margin: 20px 0; border-top: 1px dashed #ddd;">
                    <div class="form-group">
                        <label for="degree${educationCount}">Degree</label>
                        <input type="text" id="degree${educationCount}" placeholder="Degree">
                    </div>
                    <div class="form-group">
                        <label for="school${educationCount}">School</label>
                        <input type="text" id="school${educationCount}" placeholder="School Name">
                    </div>
                    <div class="form-group">
                        <label for="educationDate${educationCount}">Date</label>
                        <input type="text" id="educationDate${educationCount}" placeholder="2014 - 2018">
                    </div>
                    <div class="form-group">
                        <label for="educationLocation${educationCount}">Location</label>
                        <input type="text" id="educationLocation${educationCount}" placeholder="Location">
                    </div>
                    <button class="remove-btn remove-education"><i class="fas fa-trash"></i> Remove</button>
                `;
                document.getElementById('education-container').appendChild(newEducation);
                
               
                newEducation.querySelector('.remove-education').addEventListener('click', function() {
                    this.parentElement.remove();
                    updatePreview();
                });
   
                addInputListenersToNewElements(newEducation);
            });

          
            function addInputListeners() {
                const inputs = document.querySelectorAll('input, textarea');
                inputs.forEach(input => {
                    input.addEventListener('input', updatePreview);
                });
            }
            
            
            function addInputListenersToNewElements(container) {
                const inputs = container.querySelectorAll('input, textarea');
                inputs.forEach(input => {
                    input.addEventListener('input', updatePreview);
                });
            }

            // Update preview function
            function updatePreview() {
                // Update personal info
                document.getElementById('preview-name').textContent = document.getElementById('fullName').value || 'Deepika Jagtap';
                document.getElementById('preview-title').textContent = document.getElementById('jobTitle').value || 'Front End Developer ';
                document.getElementById('preview-email').textContent = document.getElementById('email').value || 'deepika@gmail.com';
                document.getElementById('preview-phone').textContent = document.getElementById('phone').value || '8888888888';
                document.getElementById('preview-location').textContent = document.getElementById('location').value || 'Indore, MP';
                document.getElementById('preview-summary').textContent = document.getElementById('summary').value || 'Experienced front end developement  with 2+ years of expertise in developing scalable web applications using modern JavaScript frameworks. Strong problem-solving skills and a passion for clean, efficient code.';
                
                // Update experience
                const experienceForms = document.querySelectorAll('.experience-form');
                let experienceHTML = '';
                
                experienceForms.forEach((form, index) => {
                    const jobTitle = form.querySelector(`#jobTitle${index+1}`).value || 'Job Title';
                    const company = form.querySelector(`#company${index+1}`).value || 'Company Name';
                    const jobDate = form.querySelector(`#jobDate${index+1}`).value || 'Date';
                    const jobLocation = form.querySelector(`#jobLocation${index+1}`).value || 'Location';
                    const jobDescription = form.querySelector(`#jobDescription${index+1}`).value || 'Responsibilities and achievements...';
                    
                    experienceHTML += `
                        <div class="experience-item">
                            <h4>${jobTitle}</h4>
                            <div class="date-location">${company} | ${jobDate} | ${jobLocation}</div>
                            <p>${jobDescription}</p>
                        </div>
                    `;
                });
                
                document.getElementById('preview-experience').innerHTML = experienceHTML || `
                    <div class="experience-item">
                        <h4>Senior Developer</h4>
                        <div class="date-location">New tech Solutions | Jan 2020 - Present | Remote</div>
                        <p>Lead development of customer portal application serving over 50,000 users. Implemented new features using React and Node.js that improved user engagement by 35%.</p>
                    </div>
                `;
                
                // Update education
                const educationForms = document.querySelectorAll('.education-form');
                let educationHTML = '';
                
                educationForms.forEach((form, index) => {
                    const degree = form.querySelector(`#degree${index+1}`).value || 'Degree';
                    const school = form.querySelector(`#school${index+1}`).value || 'School Name';
                    const educationDate = form.querySelector(`#educationDate${index+1}`).value || 'Date';
                    const educationLocation = form.querySelector(`#educationLocation${index+1}`).value || 'Location';
                    
                    educationHTML += `
                        <div class="education-item">
                            <h4>${degree}</h4>
                            <div class="date-location">${school} | ${educationDate} | ${educationLocation}</div>
                        </div>
                    `;
                });
                
                document.getElementById('preview-education').innerHTML = educationHTML || `
                    <div class="education-item">
                        <h4>Bachelor of Science in Computer Science</h4>
                        <div class="date-location">University of Technology | 2014 - 2018 | indore, MP</div>
                    </div>
                `;
                
                // Update skills
                const skillsText = document.getElementById('skills').value || 'JavaScript, React, Node.js, Python';
                const skillsArray = skillsText.split(',').map(skill => skill.trim());
                let skillsHTML = '';
                
                skillsArray.forEach(skill => {
                    if (skill) {
                        skillsHTML += `<div class="skill">${skill}</div>`;
                    }
                });
                
                document.getElementById('preview-skills').innerHTML = skillsHTML || `
                    <div class="skill">JavaScript</div>
                    <div class="skill">React</div>
                    <div class="skill">Node.js</div>
                    <div class="skill">Python</div>
                    <div class="skill">SQL</div>
                `;
            }
            
            // Set up export to PDF functionality
       document.getElementById('export-pdf').addEventListener('click', function () {
    const resumeElement = document.getElementById('resume-preview');

    const opt = {
        margin:       10,
        filename:     'my-resume.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, scrollY: 0 }, 
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak:    { mode: ['css', 'legacy'] }
    };

    html2pdf().set(opt).from(resumeElement).save();
});
            
            // Initialize listeners and preview
            addInputListeners();
            updatePreview();
        });
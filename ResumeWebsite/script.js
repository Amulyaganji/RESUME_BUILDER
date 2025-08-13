
document.getElementById('generateBtn').addEventListener('click', generateResume);
document.getElementById('downloadBtn').addEventListener('click', downloadResume);

function generateResume() {
    const theme = document.getElementById('theme').value;

    const content = `
        <h2>${document.getElementById('firstName').value} ${document.getElementById('lastName').value}</h2>
        <p><strong>Email:</strong> ${document.getElementById('email').value} | <strong>Phone:</strong> ${document.getElementById('phone').value}</p>
        <hr>
        <h3>About Me</h3><p>${document.getElementById('about').value}</p>
        <h3>Education</h3><p>${document.getElementById('education').value}</p>
        <h3>Experience</h3><p>${document.getElementById('experience').value}</p>
        <h3>Skills</h3><p>${document.getElementById('skills').value}</p>
        <h3>Projects</h3><p>${document.getElementById('projects').value}</p>
        <h3>Certifications</h3><p>${document.getElementById('certifications').value}</p>
    `;

    const resumeOutput = document.getElementById('resumeOutput');
    resumeOutput.className = `resume-container ${theme}`;
    document.getElementById('resumeContent').innerHTML = content;
    resumeOutput.style.display = 'block';
}

function downloadResume() {
    const resume = document.getElementById('resumeOutput');
    html2pdf().from(resume).save('My_Resume.pdf');
}


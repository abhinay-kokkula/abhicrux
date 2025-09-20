emailjs.init("Mp3f5HNLbYch7A0Ow");

function sendEmail() {
    const name = document.getElementById('name').value;
    const senderEmail = document.getElementById('senderEmail').value;
    const content = document.getElementById('emailContent').value;
    const status = document.getElementById('status');

    if (!name || !senderEmail || !content) {
        status.innerHTML = "Please fill all fields before sending.";
        return;
    }

    emailjs.send("service_m6obxdg", "template_107r178", {
        from_name: name,
        from_email: senderEmail,
        message: content,
        to_email: "abhinaykokkula386@gmail.com"
    })
        .then(() => {
            status.innerHTML = "Email sent successfully!";
            document.getElementById('name').value = '';
            document.getElementById('senderEmail').value = '';
            document.getElementById('emailContent').value = '';
        })
        .catch((error) => {
            status.innerHTML = "Failed to send email: " + error.text;
        });
}

function showCategory(category) {
    document.getElementById('category-buttons').style.display = 'none';
    document.getElementById('category-content').style.display = 'block';
    // Hide all lists
    ['internships','hackthons','certifications','projects','hostingsites'].forEach(cat => {
        document.getElementById(cat + '-list').style.display = 'none';
    });
    // Show selected list
    document.getElementById(category + '-list').style.display = 'block';
}

function showCategories() {
    document.getElementById('category-buttons').style.display = 'flex';
    document.getElementById('category-content').style.display = 'none';
    // Hide all lists when going back
    ['internships','hackthons','certifications','projects','hostingsites'].forEach(cat => {
        document.getElementById(cat + '-list').style.display = 'none';
    });
}

// Make functions available for inline onclick
window.showCategory = showCategory;
window.showCategories = showCategories;
window.sendEmail = sendEmail;
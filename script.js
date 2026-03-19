
$(document).ready(function(){

    // ----- mobile menu toggle -----
    $('#menu').click(function(){
        $('header').toggleClass('toggle');
        // change icon (optional)
        $(this).toggleClass('fa-bars fa-times');
    });

   
    $('header .navbar ul li a').click(function(){
        $('header').removeClass('toggle');
        $('#menu').removeClass('fa-times').addClass('fa-bars');
    });

   $('#download-cv').click(function(e){
    e.preventDefault();

    const driveLink = 'https://drive.google.com/file/d/1DC_vlKxIjFoFTs67f8wunRBoHYmZf966/view?usp=drive_link';
    const fileId = driveLink.match(/\/d\/([a-zA-Z0-9-_]+)/)?.[1];
    
    if (!fileId) {
        alert('Invalid Google Drive link');
        return;
    }
    
    const directUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
    
    const a = document.createElement('a');
    a.href = directUrl;
    a.download = 'Resume_Vikas_pawar.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    alert('CV download started');
});

  
    $(window).scroll(function(){
        if ($(this).scrollTop() > 100) {
            $('#scroll-top').fadeIn();
        } else {
            $('#scroll-top').fadeOut();
        }
    });

   // ----- contact form submission (Spring Boot) -----
$('#contact-form').submit(function(e){
    e.preventDefault();

    var formData = {
        name: $('input[name="name"]').val(),
        email: $('input[name="email"]').val(),
        project: $('input[name="project"]').val(),
        message: $('textarea[name="message"]').val()
    };

    var submitBtn = $(this).find('button[type="submit"]');
    submitBtn.prop('disabled', true).html('Sending...');

    $.ajax({
        type: 'POST',
        url: 'http://localhost:8080/api/contact',  // Spring Boot default port
        contentType: 'application/json',            // send as JSON
        data: JSON.stringify(formData),             // convert to JSON string
        dataType: 'json',
        success: function(response) {
            if (response.success) {
                alert(response.message);
                $('#contact-form')[0].reset();
            } else {
                alert('Error: ' + response.message);
            }
        },
        error: function(xhr, status, error) {
            alert('An error occurred: ' + error);
        },
        complete: function() {
            submitBtn.prop('disabled', false).html('send <i class="fas fa-paper-plane"></i>');
        }
    });
});
    });

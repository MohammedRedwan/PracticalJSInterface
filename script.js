$(document).ready(function() {

    $('#submitBtn').on('click', function() {
        const name = document.getElementById('name').value;
        const address = document.getElementById('address').value;
        const phone = document.getElementById('phone').value;
        
        const errorDiv = document.getElementById('errorMessages');
        const outputDiv = document.getElementById('outputDisplay');
        
        errorDiv.innerHTML = '';
        outputDiv.innerHTML = '';
        
        let errors = [];
        
        const nameRegex = /^[A-Za-z\s]+$/;
        if (!nameRegex.test(name)) {
            errors.push("Name must contain only letters and spaces.");
        }
        
        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(phone)) {
            errors.push("Phone number must be exactly 10 digits with area code, e.g (416) 555-5555");
        }     
        
        if (errors.length > 0) {
            errorDiv.innerHTML = errors.join('<br>');
        } else {
            
            const transformedPhone = phone.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3'); 
            
            outputDiv.innerHTML = `
                <strong>Name:</strong> ${name}<br>
                <strong>Address:</strong> ${address}<br>
                <strong>Phone:</strong> ${transformedPhone}
            `;
        }
    });

    const clockElement = document.getElementById('clock');

    function padZero(num) {
        return num < 10 ? '0' + num : num;
    }

    function updateTime() {
        const now = new Date();
        const hh = padZero(now.getHours());
        const mm = padZero(now.getMinutes());
        const ss = padZero(now.getSeconds());
        
        clockElement.textContent = `${hh}:${mm}:${ss}`;
    }

    setInterval(updateTime, 1000);
    
    updateTime();

    const $modal = $('#imageModal');
    const $modalContent = $('#modalContent');

    $('#clickableImage').on('click', function() {
        $modal.css('display', 'flex').hide().fadeIn(400); 

        const startWidth = $(this).width();
        
        $modalContent.css('width', startWidth + 'px');
        
        $modalContent.animate({
            width: '80vw'
        }, 1000);
    });

    $('#closeIcon').on('click', function(e) {
        e.stopPropagation(); 
        
        $modalContent.animate({
            width: '300px'
        }, 800, function() {
            $modal.fadeOut(200);
        });
    });

});
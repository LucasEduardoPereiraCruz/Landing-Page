$(document).ready(function(){
    $('#mobile-btn').on('click', function(){
        $('#mobile-competicoes').toggleClass('active');

        const icon = $('#mobile-btn').find('i');
        icon.toggleClass('fa-bars');
        icon.toggleClass('fa-xmark');
    });
});
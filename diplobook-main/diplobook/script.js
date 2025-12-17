const side_bar =  document.querySelector('.side_bar');
const content_box = document.querySelector('.content_box');
const bar_sidebar = document.querySelector('.bar_sidebar');
const bar_header = document.querySelector('.bar_header');

bar_header.addEventListener('click', () => {
    side_bar.classList.toggle('sidebar_toggle');
    content_box.classList.toggle('contentbox_toggle')
    
})
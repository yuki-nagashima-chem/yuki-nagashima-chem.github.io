const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>nav.classList.toggle('open'));}

// Load optional publication illustrations, including when opened locally.
document.querySelectorAll('.paper-image[data-image]').forEach((figure) => {
    const extensions = ['png', 'jpg', 'jpeg', 'webp', 'svg'];
    const image = new Image();
    let index = 0;
    image.alt = 'Illustration for publication ' + figure.dataset.image;
    image.onload = () => {
        figure.replaceChildren(image);
        figure.classList.add('has-image');
    };
    image.onerror = () => {
        if (++index < extensions.length) load();
    };
    function load() {
        image.src = 'images/publications/' + figure.dataset.image + '.' + extensions[index];
    }
    load();
});

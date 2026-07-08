/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close')

// menu show
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu')
    })
}
// menu hidden
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    })
}
/*=============== ADD SHADOW HEADER ===============*/
const shadowHeader = () => {
    const header = document.getElementById('header')
    // Add a class if the button offset is greater than 50 of the 
    this.scrollY >= 50 ? header.classList.add('shadow-header')
        : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowHeader)

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const LinkAction = () => {
    const navMenu = document.getElementById('nav-menu')
    // when we click on each nav__link, we remove the show-menu close
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', LinkAction))


// =====================FAQS==================//    
const faqItems = document.querySelectorAll('.faq__item')

faqItems.forEach(item => {

    const header = item.querySelector('.faq__header')

    header.addEventListener('click', () => {

        item.classList.toggle('active')

        const answer = item.querySelector('.faq__answer')
        const icon = item.querySelector('.faq__icon')

        if (item.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + 'px'
            icon.classList.replace('ri-add-line', 'ri-subtract-line')
        } else {
            answer.style.maxHeight = null
            icon.classList.replace('ri-subtract-line', 'ri-add-line')
        }

    })

})
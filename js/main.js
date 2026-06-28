$(document).ready(function(){
  $('.slider').slick({
    // setting-name: setting-value
     dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay : true,
    autoplayspeed : 1000,
    arrows : true,
    prevArrow : '.prev',
    nextArrow : '.next',
    responsive: [
      {
        breakpoint: 1250,
        settings : {
          prevArrow : false,
          nextArrow : false,
        }
      },
      {
        breakpoint: 995,
        settings : {
          prevArrow : false,
          nextArrow : false,
          slidesToShow : 2
        }
      },
      {
        breakpoint: 600,
        settings : {
          prevArrow : false,
          nextArrow : false,
          slidesToShow : 1
        }
      }
    ]

  });
});



const toTop = document.querySelector('.fa-arrow-up')
const nav = document.querySelector('nav')
const menulest = document.querySelector('nav ul')
const menuToggler = document.querySelector('.fa-bars')
const shoppingCart = document.querySelector('.cart')
const closeCart = document.querySelector('.fa-circle-xmark')
const openCart = document.querySelector('.fa-cart-shopping')


window.onscroll = function(){
  
  if( scrollY >= 800){
    toTop.style.display = 'flex'
  }else{
    toTop.style.display = 'none'
  }
  if(scrollY > 0){
    nav.style.boxShadow = '2px 2px 5px 1px var(--main-color)'

  }else{
    nav.style.boxShadow =  '2px 2px 5px 1px gray'
  }
}

toTop.addEventListener('click' , function(){
  window.scrollTo({
    top : 0 ,
    behavior: "smooth"
  })
})

menuToggler.addEventListener('click' , function(){
  this.classList.toggle('open')
  menulest.classList.toggle('active')
})

openCart.addEventListener('click' , function(){
  shoppingCart.classList.add('open')
})
closeCart.addEventListener('click' , function(){
  shoppingCart.classList.remove('open')
})
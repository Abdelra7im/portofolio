// $(document).ready(function(){
//   $('.slider').slick({
//     // setting-name: setting-value
//      dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay : true,
//     autoplayspeed : 1000,
//     arrows : true,
//     prevArrow : '.prev',
//     nextArrow : '.next',
//     responsive: [
//       {
//         breakpoint: 1250,
//         settings : {
//           prevArrow : false,
//           nextArrow : false,
//         }
//       },
//       {
//         breakpoint: 995,
//         settings : {
//           prevArrow : false,
//           nextArrow : false,
//           slidesToShow : 2
//         }
//       },
//       {
//         breakpoint: 600,
//         settings : {
//           prevArrow : false,
//           nextArrow : false,
//           slidesToShow : 1
//         }
//       }
//     ]

//   });
// });



const toTop = document.querySelector('.fa-arrow-up')
const nav = document.querySelector('nav')
const menulest = document.querySelector('nav ul')
const menuToggler = document.querySelector('.fa-bars')
const shoppingCart = document.querySelector('.card')
const closeCart = document.querySelector('.fa-circle-xmark')
const openCart = document.querySelector('.fa-cart-shopping')
const productsContainer = document.querySelector('.coontainerap .products-5 ')


// window.onscroll = function(){
  
//   if( scrollY >= 800){
//     toTop.style.display = 'flex'
//   }else{
//     toTop.style.display = 'none'
//   }
//   if(scrollY > 0){
//     nav.style.boxShadow = '2px 2px 5px 1px var(--main-color)'

//   }else{
//     nav.style.boxShadow =  '2px 2px 5px 1px gray'
//   }
// }

// toTop.addEventListener('click' , function(){
//   window.scrollTo({
//     top : 0 ,
//     behavior: "smooth"
//   })
// })

// menuToggler.addEventListener('click' , function(){
//   this.classList.toggle('open')
//   menulest.classList.toggle('active')
// })

// openCart.addEventListener('click' , function(){
//   shoppingCart.classList.add('open')
// })
// closeCart.addEventListener('click' , function(){
//   shoppingCart.classList.remove('open')
// })

const products = [
    {
        id:1 ,
        img:"imags/icone.png" ,
        name:'products one' ,
        price:45 ,
    },
    {
        id:2 ,
        img:"imags/jars.jpg" ,
        name:'products two' ,
        price:45 ,
    },
    {
        id:3 ,
        img:"imags/plate-2.png" ,
        name:'products three' ,
        price:45 ,
    },
    {
        id:4 ,
        img:"imags/plate-3.png" ,
        name:'products fpur' ,
        price:45 ,
    },
    {
        id:5 ,
        img:"imags/plate-1.png" ,
        name:'products five' ,
        price:45 ,
    },
    {
        id:6 ,
        img:"imags/salad-table.jpg" ,
        name:'products six' ,
        price:45 ,
    },
    {
        id:7 ,
        img:"imags/yogurt.png" ,
        name:'products seven' ,
        price:45 ,
    },
    {
        id:8 ,
        img:"imags/cupcake.png" ,
        name:'products eight' ,
        price:45 ,
    },
    {
        id:9 ,
        img:"imags/food-table.jpg" ,
        name:'products nine' ,
        price:45 ,
    },
    {
        id:10 ,
        img:"imags/coffee.jpg" ,
        name:'products ten' ,
        price:50 ,
    },
]
function setItemsOnHtml(){
    let items = ''
    for(let i = 0 ; i < products.length ; i++){
        items += `
         <div class="container-5">
                <div>
                    <img src="${products[i].img}" alt="">
                </div>
                <div class="card-details">
                    <b>title: ${products[i].name}</b>
                    <p>$${products[i].price}</p>
                    <button>Add To Cart</button>
                </div>
            </div>
            `
    }
    productsContainer.innerHTML = items
}
 setItemsOnHtml()

 
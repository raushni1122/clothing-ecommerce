const bar = document.getElementById('bar');
const close = document.getElementById('close')
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active'); 
    })
}
if (close) {
   close.addEventListener('click', () => {
       nav.classList.remove('active'); 
  })
}
var MainImg = document.getElementById("MainImg");
    var smallimg = document.getElementsByClassName("small-img");

    smallimg[0].onclick = function() {
        MainImg.src = smallimg[0].src;
    }
    smallimg[1].onclick = function() {
        MainImg.src = smallimg[1].src;
    }
    smallimg[2].onclick = function() {
        MainImg.src = smallimg[2].src;
    }
    smallimg[3].onclick = function() {
        MainImg.src = smallimg[3].src;
    }
       smallimg[4].onclick = function() {
        MainImg.src = smallimg[4].src;
    }
//===============================notification=====================================
 function addToCart(name, price, image) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

   let existingItem = cart.find(item => item.name === name && item.image === image);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // Notification
    let notification = document.createElement("div");
    notification.innerText = `${name} added to cart ✅`;
    notification.style.cssText = `
        position: fixed; top: 20px; right: 20px;
        background: #28a745; color: white;
        padding: 10px 20px; border-radius: 5px;
        box-shadow: 0 0 10px rgba(0,0,0,0.3);
        z-index: 9999;
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
}
//<button class="button2">Add To Cart</button>   
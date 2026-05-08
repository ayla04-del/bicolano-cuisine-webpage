/* =========================
   OPEN/CLOSE STATUS
========================= */

function restaurantStatus() {

  const status = document.getElementById("status");

  if (!status) return;

  const hour = new Date().getHours();

  if(hour >= 9 && hour < 22){
    status.innerHTML = "🟢 OPEN NOW";
  }
  else{
    status.innerHTML = "🔴 CLOSED NOW";
  }
}

restaurantStatus();



/* =========================
   MENU TABS
========================= */

function showMenu(menuId, element){

  const menus =
  document.querySelectorAll('.menu-content');

  menus.forEach(menu => {
    menu.classList.remove('active');
  });

  document
  .getElementById(menuId)
  .classList.add('active');

  const buttons =
  document.querySelectorAll('.tab-btn');

  buttons.forEach(button => {
    button.classList.remove('active');
  });

  element.classList.add('active');
}



/* =========================
   CART SYSTEM
========================= */

let cart = [];

function toggleCart(){

  document
  .getElementById("cart")
  .classList.toggle("active");
}

function addToCart(name, price){

  const existingItem =
  cart.find(item => item.name === name);

  if(existingItem){

    existingItem.quantity++;

  } else {

    cart.push({
      name:name,
      price:price,
      quantity:1
    });

  }

  updateCart();

  showCartPopup(name);

}

/* =========================
   CART POPUP MESSAGE
========================= */

function showCartPopup(productName){

  const popup =
  document.getElementById("cart-popup");

  popup.innerHTML =
  `✅ ${productName} added to your cart!`;

  popup.classList.add("show");

  setTimeout(() => {

    popup.classList.remove("show");

  }, 2500);

}



function updateCart(){

  const cartItems =
  document.getElementById("cart-items");

  const cartTotal =
  document.getElementById("cart-total");

  const cartCount =
  document.getElementById("cart-count");

  if(!cartItems || !cartTotal || !cartCount) return;

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach((item,index)=>{

    total += item.price * item.quantity;
    count += item.quantity;

    cartItems.innerHTML += `

      <div class="cart-item">

        <h4>${item.name}</h4>

        <p>₱${item.price}</p>

        <div class="quantity-controls">

          <button onclick="changeQuantity(${index},-1)">
          -
          </button>

          <span>${item.quantity}</span>

          <button onclick="changeQuantity(${index},1)">
          +
          </button>

        </div>

      </div>

    `;
  });

  cartTotal.innerHTML = total;
  cartCount.innerHTML = count;
}



function changeQuantity(index, change){

  cart[index].quantity += change;

  if(cart[index].quantity <= 0){

    cart.splice(index,1);

  }

  updateCart();
}



/* =========================
   PRINT RECEIPT
========================= */

function printReceipt(){

  if(cart.length === 0){

    alert("Cart is empty!");
    return;
  }

  let receipt = `

===== GARDEN OF SPICE =====

`;

  let total = 0;

  cart.forEach(item => {

    receipt += `
${item.name}
₱${item.price} x ${item.quantity}

`;

    total += item.price * item.quantity;
  });

  receipt += `

----------------------------
TOTAL: ₱${total}

Thank You For Ordering!

`;

  const printWindow =
  window.open('', '', 'width=400,height=600');

  printWindow.document.write(`

    <pre style="
      font-size:18px;
      font-family:monospace;
      padding:20px;
    ">
${receipt}
    </pre>

  `);

  printWindow.document.close();

  printWindow.print();
}

/* =========================
   OPEN/CLOSE BUTTON
========================= */

let isOpen = true;

window.onload = function(){

  const status =
  document.getElementById("status");

  if(status){

    status.innerHTML =
    "🟢 OPEN NOW";

    status.style.color =
    "limegreen";

  }

};

function toggleStatus(){

  const status =
  document.getElementById("status");

  if(!status) return;

  if(isOpen){

    status.innerHTML =
    "🔴 CLOSED NOW";

    status.style.color =
    "red";

    isOpen = false;

  }

  else{

    status.innerHTML =
    "🟢 OPEN NOW";

    status.style.color =
    "limegreen";

    isOpen = true;

  }

}


/* =========================
   CONTACT FORM POPUP
========================= */

const contactForm =
document.getElementById("contactForm");

const popup =
document.getElementById("popup");

if(contactForm){

  contactForm.addEventListener(
    "submit",
    function(event){

      event.preventDefault();

      if(popup){
        popup.style.display = "flex";
      }

      contactForm.reset();

    }
  );
}



/* =========================
   CLOSE POPUP
========================= */

function closePopup(){

  const popup =
  document.getElementById("popup");

  if(popup){
    popup.style.display = "none";
  }
}

/* =========================

const feedbackForm =
document.getElementById("feedbackForm");

const popup =
document.getElementById("popup");



/* =========================
   STAR RATING
========================= */

function rate(value){

  document.getElementById("rating").value = value;

  const stars =
  document.querySelectorAll(".stars span");

  stars.forEach((star,index)=>{

    if(index < value){
      star.classList.add("active-star");
    }

    else{
      star.classList.remove("active-star");
    }

  });

}



/* =========================
   FEEDBACK SUBMIT
========================= */

feedbackForm.addEventListener("submit", function(event){

  event.preventDefault();

  const rating =
  document.getElementById("rating").value;

  if(rating == ""){

    alert("Please select a star rating.");

    return;

  }

  popup.style.display = "flex";

  feedbackForm.reset();

  document.querySelectorAll(".stars span")
  .forEach(star => {
    star.classList.remove("active-star");
  });

});



/* =========================
   CLOSE POPUP
========================= */

function closePopup(){

  popup.style.display = "none";

}

/* =========================
   GALLERY POPUP
========================= */

function showGalleryPopup(title, description){

  document.getElementById("galleryTitle").innerHTML = title;

  document.getElementById("galleryDescription").innerHTML = description;

  document.getElementById("galleryPopup").style.display = "flex";
}

function closeGalleryPopup(){

  document.getElementById("galleryPopup").style.display = "none";
}


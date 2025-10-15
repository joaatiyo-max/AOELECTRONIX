// Renombramos para que el nombre refleje el conteo de ítems en el carrito
let cartItemCount = 0; 
// 1. Obtener el elemento del badge que definiste en el HTML
const cartBadge = document.getElementById('cart-badge'); 

// 2. Definir la función para mostrar/ocultar y actualizar el número del badge
function updateCartBadge() {
    if (cartItemCount > 0) {
        cartBadge.textContent = cartItemCount;
        cartBadge.classList.remove('hidden-badge'); // Muestra la bolita
    } else {
        cartBadge.textContent = '0';
        cartBadge.classList.add('hidden-badge'); // Oculta la bolita
    }
}

// Tu función original, ahora modificada para actualizar el badge
function buttonClicked() {
    // Incrementa el contador de items
    cartItemCount += 1; 
    
    // Llama a la nueva función para que actualice la notificación
    updateCartBadge();
    
    // (Tu línea original para mostrar el conteo en un div, si aún la usas)
    document.getElementById("mainDiv").textContent =
      "Clics en \"Comprar\": " + cartItemCount;
}

// 3. Ocultar el badge al inicio: Ejecuta la función al cargar la página.
// Esto asegura que si el carrito inicia en 0 (como debe ser), el badge esté oculto.
document.addEventListener('DOMContentLoaded', updateCartBadge);

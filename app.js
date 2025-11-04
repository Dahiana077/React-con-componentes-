// Carrito con almacenamiento y efectos visuales
const carrito = {
  items: JSON.parse(localStorage.getItem("carritoItems")) || [],
  total: 0,

  agregar(nombre, precio) {
    this.items.push({ nombre, precio });
    this.guardar();
    this.mostrarToast(`${nombre} agregado al carrito 🛒`);
    this.actualizar();
  },

  eliminar(index) {
    this.items.splice(index, 1);
    this.guardar();
    this.actualizar();
  },

  vaciar() {
    if (this.items.length === 0) return;
    if (confirm("¿Deseas vaciar el carrito?")) {
      this.items = [];
      this.guardar();
      this.actualizar();
    }
  },

  calcularTotal() {
    this.total = this.items.reduce((sum, item) => sum + item.precio, 0);
  },

  guardar() {
    localStorage.setItem("carritoItems", JSON.stringify(this.items));
  },

  actualizar() {
    const lista = document.getElementById("lista-carrito");
    const totalElemento = document.getElementById("total");
    lista.innerHTML = "";

    this.calcularTotal();

    this.items.forEach((item, index) => {
      const li = document.createElement("li");
      li.textContent = `${item.nombre} - $${item.precio.toFixed(2)}`;

      const btnEliminar = document.createElement("button");
      btnEliminar.textContent = "❌";
      btnEliminar.classList.add("btn-eliminar");
      btnEliminar.addEventListener("click", () => this.eliminar(index));

      li.appendChild(btnEliminar);
      lista.appendChild(li);
    });

    totalElemento.textContent = this.total.toFixed(2);
  },

  mostrarToast(mensaje) {
    const toast = document.getElementById("toast");
    toast.textContent = mensaje;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
  }
};

// Inicialización
document.addEventListener("DOMContentLoaded", () => {
  carrito.actualizar();
  document.getElementById("vaciar-carrito").addEventListener("click", () => carrito.vaciar());
});

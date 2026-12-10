/* In-memory mock data store (stands in for the Hono proxy + Airtable).
   Seed data follows docs/002-prd-v1.1.0.md: prices in PHP, products and services in one list.
   Real build: GET /api/catalog and POST /api/orders (docs/350-api-contract-v1.1.0.md). */
(function () {
  var catalog = [
    { id: "SVC-001", name: "Essential Cleaning", type: "service", price: 499, img: "assets/products/photo-clean.jpg", active: true },
    { id: "SVC-002", name: "Surgical Deep Clean", type: "service", price: 699, img: "assets/products/photo-deepclean.jpg", active: true },
    { id: "SVC-003", name: "Suede and Nubuck Restoration", type: "service", price: 899, img: "assets/products/photo-deepclean.jpg", active: true },
    { id: "SVC-004", name: "Unyellowing Treatment", type: "service", price: 599, img: "assets/products/photo-clean.jpg", active: true },
    { id: "SVC-010", name: "Single-Layer Sole Full Reglue", type: "service", price: 1299, img: "assets/products/photo-repair.jpg", active: true },
    { id: "SVC-011", name: "Midsole Repaint and Touch-up", type: "service", price: 749, img: "assets/products/photo-repair.jpg", active: true },
    { id: "PRD-101", name: "Waterproof Protector Spray", type: "product", price: 350, img: "assets/products/photo-care.jpg", active: true },
    { id: "PRD-102", name: "Replacement Laces (white)", type: "product", price: 150, img: "assets/products/photo-care.jpg", active: true }
  ];

  var store = {
    catalog: catalog,
    orders: [
      { ref: "SS-0412", name: "Carla Mendoza", total: 1198, items: 2, when: "Today, 9:14 AM" },
      { ref: "SS-0413", name: "Joaquin Dela Cruz", total: 699, items: 1, when: "Today, 10:02 AM" }
    ],
    nextOrder: 414,
    getItem: function (id) {
      for (var i = 0; i < catalog.length; i++) if (catalog[i].id === id) return catalog[i];
      return null;
    },
    addOrder: function (order) {
      order.ref = "SS-" + String(store.nextOrder++).padStart(4, "0");
      store.orders.unshift({ ref: order.ref, name: order.name, total: order.total, items: order.items, when: "Just now" });
      return order;
    }
  };

  window.POCStore = store;
})();

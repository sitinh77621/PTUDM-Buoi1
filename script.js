// Câu 1: Constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: Mảng products (ít nhất 6 sản phẩm, 2 danh mục)
const products = [
    new Product(1, "iPhone 15", 35000000, 10, "Phone", true),
    new Product(2, "Samsung S24", 28000000, 0, "Phone", false),
    new Product(3, "MacBook Pro", 42000000, 5, "Laptop", true),
    new Product(4, "Chuột Logitech", 1200000, 30, "Accessories", true),
    new Product(5, "Tai nghe Sony", 5500000, 0, "Accessories", true),
    new Product(6, "Bàn phím cơ", 2500000, 20, "Accessories", true)
];

const output = document.getElementById("output");

// Hàm in kết quả
function print(title, data) {
    output.innerHTML += `
        <div class="box">
            <h2>${title}</h2>
            <pre>${data}</pre>
        </div>
    `;
}

// Câu 3: Mảng mới chỉ chứa name, price
const namePriceList = products.map(p => ({
    name: p.name,
    price: p.price
}));
print("Câu 3: Name & Price", JSON.stringify(namePriceList, null, 2));

// Câu 4: Sản phẩm còn hàng (quantity > 0)
const inStock = products.filter(p => p.quantity > 0);
print("Câu 4: Sản phẩm còn hàng", JSON.stringify(inStock, null, 2));

// Câu 5: Có ít nhất 1 sản phẩm giá > 30.000.000?
const hasExpensive = products.some(p => p.price > 30000000);
print("Câu 5: Có SP giá > 30 triệu?", hasExpensive);

// Câu 6: Tất cả Accessories có đang bán?
const accessoriesAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);
print("Câu 6: Accessories đều đang bán?", accessoriesAvailable);

// Câu 7: Tổng giá trị kho hàng
const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
print("Câu 7: Tổng giá trị kho", totalValue.toLocaleString() + " VNĐ");

// Câu 8: for...of duyệt mảng
let listForOf = "";
for (let p of products) {
    listForOf += `${p.name} - ${p.category} - ${p.isAvailable}\n`;
}
print("Câu 8: for...of", listForOf);

// Câu 9: for...in in tên thuộc tính & giá trị
let listForIn = "";
for (let key in products[0]) {
    listForIn += `${key}: ${products[0][key]}\n`;
}
print("Câu 9: for...in (1 sản phẩm)", listForIn);

// Câu 10: Tên sản phẩm đang bán & còn hàng
const sellingAndInStock = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);
print("Câu 10: SP đang bán & còn hàng", JSON.stringify(sellingAndInStock, null, 2));

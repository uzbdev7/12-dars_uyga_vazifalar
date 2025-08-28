// id, name va price xususiyatlariga ega Product deb nomlangan class yozing.
//  Har safar yangi product kiritilganda qiymati bittaga oshib boruvchi static productCount xususiyatini qoâ€™shing.
//  Mahsulotlarning umumiy narxini hisoblab beruvchi totalPrice metodini yarating.
//  Product classidan CareProduct deb nomlangan voris class yarating va unga kafolat muddati uchun warrantyPeriod xususiyatini qo'shing. 
//  Voris class uchun kafolat muddatini hisobga oluvchi totalPrice metodini qayta yozing.
//  Bunda agar kafolat muddatiga 5 kun qolgan bo'lsa 10%, 4 kun qolgan bo'lsa 20%, 3 kun qolgan bo'lsa 30%,
//  2 kun qolgan bo'lsa 40% va 1 kun qolgan bo'lsa 50% narxda hisoblashni amalga oshiring

class Product{
    static productCount = 0
    constructor(id,name,price){
        this.id = id
        this.name = name
        this.price = price
        Product.productCount++
    }
    totalPrice(){
         return this.price
    }
}

class CareProduct extends Product{
    constructor(name,id,price,garrantyPeriod){
        super(name,id,price)
        this.garrantyPeriod = garrantyPeriod
    }

    totalPrice() {

    let discount = 0;
    if (this.garrantyPeriod >= 1 && this.garrantyPeriod <= 5){
        discount = (6 - this.garrantyPeriod) * 0.1;
    }

    return this.price * (1 - discount);
    }

}
let p1 = new Product(1, "Laptop", 5000);
let p2 = new CareProduct(2, "IPhone X", 3000, 5);
let p3 = new CareProduct(3, "Holodilnik", 2000, 2);
let p4 = new CareProduct(4, "Televizor", 1000, 4);

console.log(p1.totalPrice());
console.log(p2.totalPrice()); 
console.log(p3.totalPrice());
console.log(p4.totalPrice());

console.log(Product.productCount);

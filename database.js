class Database {

    constructor() {

        this.myMap = new Map(); 
    }

    createOne(obj) {

        if (!this.myMap.has(obj.id)) {
            this.myMap.set(obj.id, obj);
            console.log("Yangi user qo'shildi:", obj);
        } else {
            console.log("Bu id mavjud!");
        }
    }

    createMany(arr) {

        arr.forEach(person => this.createOne(person));
    }

    findAll() {

        return Array.from(this.myMap.values());
    }

    findOne(id) {

        return this.myMap.get(id) || null;
    }


    updateOne(id, newData) {

        if (this.myMap.has(id)) {

            let oldData = this.myMap.get(id);
            let updated = { ...oldData, ...newData };

            this.myMap.set(id, updated);

            console.log("Yangilangandagi holat:", updated);

        } else {
            console.log("Bunday id topilmadi!");
        }
    }

    updateMany(newData) {
        
        this.myMap.forEach((value, key) => {
            let updated = { ...value, ...newData };
            this.myMap.set(key, updated);
        });
        
        console.log("Hamma  ma'lumotlar yangilandi");
    }


    deleteOne(id) {

        if (this.myMap.delete(id)) {
            console.log("O'chirildi:", id);
        } else {
            console.log("Bunday id yo'q");
        }
    }

    deleteMany() {

        this.myMap.clear();
        console.log("Hamma ma'lumot o'chirildi");
    }
}


let db = new Database();

db.createOne({ id: 1, name: "Axror", age: 20, course: "JS", nationality: "UZ" });
db.createMany([
    { id: 2, name: "Nodir", age: 22, course: "Python", nationality: "UZ" },
    { id: 3, name: "Soli", age: 21, course: "Java", nationality: "UZ" }
]);

console.log("Hammasini topish:", db.findAll());
console.log("Bittasini topish:", db.findOne(2));

db.updateOne(2, { age: "18" });
db.updateOne(1, { course: ".Net" });
console.log("Ozgargandan keyingi holat:", db.findAll());

db.updateMany({ nationality: "USA" });
console.log("Malumotla ozgarganidan keyin:", db.findAll());

db.deleteOne(1);
console.log("Bittasinin ochirilgandan keyin:", db.findAll());

db.deleteMany();
console.log("Hammasini ochirilgandan keyin:", db.findAll());

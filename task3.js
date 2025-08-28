class Universitet{
    constructor(name){
        this.name = name
        this.departments = []
        console.log(`Universitet:${this.name}`)
        
    }

    addDepartment(department){
        if(this.departments.includes(department)){
            console.log(`${department} nomli bo'lim mavjud.`)
        }else{
            this.departments.push(department)
        }
    }

    deleteDepartment(department) {
        let index = this.departments.indexOf(department)
        if(index !== -1){
            this.departments.splice(index,1)
        }else{
            console.log("Bunday bo'lim mavjud emas.")
        }
    }
    showDepartment(){
        console.log(this.departments)
    }

}

let d1 = new Universitet("TATU")
d1.addDepartment("Software Engineer")
d1.addDepartment("Cybersecurity")
d1.addDepartment("Computer Science")
d1.addDepartment("Mathematics")
d1.addDepartment("Physical")
d1.addDepartment("UX Design")

d1.showDepartment()

d1.deleteDepartment("Physical")
d1.deleteDepartment("Mathematic")

d1.showDepartment()

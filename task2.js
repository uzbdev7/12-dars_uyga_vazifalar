class  Point{
    constructor(x,y){
        this.x = x
        this.y = y
    }
    static distance(a1,a2){
       return Math.sqrt(Math.pow(a2.x - a1.x, 2) + Math.pow(a2.y - a1.y, 2))
    };
}
let p1 = new Point(5, 5);
let p2 = new Point(9, 8);
console.log(Point.distance(p1, p2));
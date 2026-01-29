// a) Print the current date and time in the console.
let current_date=new Date()
console.log(current_date)

// b) Print only the current year, month, day, hour, minute, and second separately.
let new_date= new Date();
let year=new_date.getFullYear();
console.log(year);
let month=new_date.getMonth();
console.log(month);
let day=new_date.getDay();
console.log(day);
let hour=new_date.getHours();
console.log(hour);
let minute=new_date.getMinutes();
console.log(minute);
let second=new_date.getSeconds();
console.log(second);


// a) Create a Date object and set it to your birthday. Print it.
let d=new Date()
let birthday=new Date("9 july 2005")
let HBD= d-birthday
let diffrence= Math.floor(HBD/(1000*60*60*24*365))
console.log("congratulation you've been: ",diffrence)

// b) Update the Date object to one week later from your birthday and print it.
let x=new Date()
let bornday= new Date("9 july 2005")
// hum ia a ko date object banaruhe hain isliye sare date object wale function kerenge ok
let a= new Date(bornday) 
a.setDate(a.getDate()+7)
console.log("your remainder a week later birthday: ",a.toDateString())


// a) Calculate the difference in days between today and your next birthday.
let b= new Date()
let today_date= new Date("9 july 2026")
let diffrence_calculation= today_date-b
let today_til_next_birthday = Math.ceil(diffrence_calculation/(1000*60*60*24))
console.log(today_til_next_birthday)

// b) Convert your age in milliseconds into years, months, and days.
let f=new Date()
let my_birthday3=new Date("9 july 2005")
let my_HBD3= f-my_birthday3
console.log("your birthday in millisecond ",my_HBD3)


let c=new Date()
let my_birthday=new Date("9 july 2005")
let my_HBD= c-my_birthday
let diffrence4= Math.floor(my_HBD/(1000*60*60*24*365))
console.log("your age in year",diffrence4)

let s=new Date()
let my_birthday1=new Date("9 july 2005")
let my_HBD1= s-my_birthday1
let diffrence1= Math.floor(my_HBD1/(1000*60*60*24*30))
console.log("your birthday in month ",diffrence1)

let n=new Date()
let my_birthday2=new Date("9 july 2005")
let my_HBD2= n-my_birthday
let diffrence2= Math.floor(my_HBD2/(1000*60*60*24))
console.log("your birthday in days",diffrence2)

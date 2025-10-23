

const exp=require("express");
const app=exp();
const port=3000;

const path=require("path");
let books=[{
    "id":1,
    "title":"Atomic Habits",
    "author":"James Clear",
    "available":true
},
{
    "id":2,
    "title":"Deep Work",
     "author":"Cal Newport",
     "available":false
     }
];
app.use(exp.urlencoded({extended:true}));
app.use(exp.static("public"));
app.use(exp.json());
app.set("view engine","ejs");
app.listen(port,()=>{
    console.log("app is listening");
});

app.get("/books",(req,res)=>{
    res.render("index",{books});
});
app.get("/books/new",(req,res)=>{
    res.render("new");
});
app.post("/books",(req,res)=>{
    let {id,title,author,available}=req.body;
    books.push({id,title,author,available});
    res.redirect("/books");
});
 app.get("/books/:id",(req,res)=>{
    const { id }=req.params;
    const book=books.find((p)=> p.id==id);
    res.render("show",{book});
});


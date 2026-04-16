import express from 'express';
const app=express();
// app.get('/',(req,res)=>{
//     res.send("Server is ready");
// });

app.use(express.static('dist'))

// add 5 jokes

app.get('/api/jokes',(req,res)=>{
    const jokes=[
        {
            id:1,
            title:'first Jokes',
            content:'this a first Jokes'
        },
        {
            id:2,
            title:'second Jokes',
            content:'this a second Jokes'
        },
        {
            id:3,
            title:'third Jokes',
            content:'this a third Jokes'
        },
        {
            id:4,
            title:'fourth Jokes',
            content:'this a fourth Jokes'
        },
        {
            id:5,
            title:'fifth Jokes',
            content:'this a fifth Jokes'
        },
    ];
    res.send(jokes)
})
const port=process.env.PORT ||3000;

app.listen(port,()=>{
    console.log(`serve at http://localhost${port}`);
})
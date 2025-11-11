const express = require('express')
const app = express()
const sql = require('mysql')
const connection = sql.createConnection({
    host :'localhost',
    user :'root',
    password : '',
    database :'student628'
})
connection.connect((error)=>{
    if(error)throw error
    console.log('connection successful');
})
app.set('view engine','ejs');

app.get('/',async(req,res)=>{
    var qry = `SELECT * FROM user`

    connection.query(qry,(error,data)=>{
        if(error) throw error
        res.render('home.ejs',{data,editData:null})
    })
})


app.get('/createData',async(req,res)=>{
    const {id,name,surname} = req.query

    var qry = ''

    if(id != '')
    {
        qry = `UPDATE user SET name='${name}',surname='${surname}' WHERE id=${id}`
    }
    else
    {
        qry = `INSERT INTO user (name,surname) VALUES ('${name}','${surname}')`
    }
    connection.query(qry,(error)=>{
        if(error)throw error
        console.log('success');
        
    })
    res.redirect('/')
})
app.get('/deleteData/:id',(req,res)=>{
    const deleteId = req.params.id

    var qry = `DELETE FROM user WHERE id = '${deleteId}'`

    connection.query(qry,(error)=>{
        if(error)throw error
        res.redirect('/')
    })
})

app.get('/editData/:id',(req,res)=>{
    const editId = req.params.id

    var qry = `SELECT * FROM user WHERE id=${editId}`
    var qry1 = `SELECT * FROM user`

    connection.query(qry,(error,editData)=>{
        connection.query(qry1,(error,data)=>{
            if(error)throw error
            res.render('home.ejs',{editData:editData[0],data})
        })
    })
})



app.listen(3000)
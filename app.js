const express = require('express')
const data = require('./data.json')
const app = express()
const port = 3000

app.use(express.json())

// show work
app.get('/', (req, res) => res.send(data))

// add work
app.post('/additem' , (req, res) => {

    let item = req.body;
    data.push(item);
    console.log("item successfully add" , data);
    
})

// delete work
app.delete('/deleteitem/:id', (req, res) => {
//   console.log("req params", req.params.id);

  let index = data.findIndex((item)=> item.id == req.params.id)
  data.splice(index,1);

  res.send(data);

  console.log("item add successfully" , data);
  

});


// edit work
app.put('/edititem/:id', (req , res)=>{
 
   
    let updatadata = req.body;
    let index = data.findIndex((item)=>item.id ==req.params.id);

    data[index]= {
        ...data[index],
        ...updatadata
    }

    res.send(data);



    console.log("item edit successfully" , data);
    
})




app.listen(port, () => console.log(`Example app listening on port ${port}!`))
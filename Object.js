     
       let text= ' THis is String '  // String

       let arr = ["Sid",26,'Bhopal']  // Array
            //   arr[1]
    //    key:value , => object 
       let mydata= { 
               
                name : 'Sid' ,
                age: 26 ,
                city:"Bhopal",
                fruits: ["Apple","Mango","Banana"]   
          
        }
       console.log(mydata.fruits[1]);
       


   // console.log(mydata.name) // acces object element
    //  mydata.fees=50000  // to insert an element
    // mydata.age=27     // to update an element
    // delete mydata.age // delete from object

    console.log(mydata)

    
    

    let detail= {

           myname:"Sid",
           mycity:"Bhopal",
           myage:26
    }

    let {myname,mycity,myage} =detail // Destructuring
    console.log(myname);
    
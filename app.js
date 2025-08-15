const mysql2 = require('mysql2');
const connection=mysql2.createConnection({
    host:'localhost',
    user:'root',
    password:'Namratahk92!',
    database:'democlass'
})
connection.connect(function(err){
    if(err) throw err;
    return;
})
console.log(`connection successful`);
connection.query("delete from employee name,city,exp,salary,department,emp_id where department=IT",function(error,results,fields){
    if(error) throw error;
    console.log(results);

    connection.end();
})
let transaction = {
    amount: 1001,
    balance: 1000
};

let = {amount,balance} = transaction

let checktransaction = new Promise((resolve,reject) =>{
    setTimeout(()=>{
    if(amount <= balance){
        resolve("Transaction approved")
    }
    else{
        reject("Insufficient balance")
    }
    },2000);
})
checktransaction
                .then(result1 =>{
                   console.log(result1) 
                })
                .catch(result2 =>{
                   console.log(result2)
                })
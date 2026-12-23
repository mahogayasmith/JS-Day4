// localStorage.setItem("name","mahoga")
// localStorage.setItem("country","Sri lanka")

// localStorage.getItem("name")
// console.log(localStorage.getItem("name"))

// localStorage.removeItem("name")

// let customer={
//     name : "kamal perera",
//     age : 25

// }

// let stringCustomer=JSON.stringify(customer);

// localStorage.setItem("Customer",stringCustomer)
// console.log(localStorage.getItem("Customer"))

// let getCustomer=JSON.parse(localStorage.getItem("Customer"))
// console.log(getCustomer);

// let customerList = [
//     {
//         name:"Kamal Perera",
//         age : 25
//     },
//     {
//         name:"Nimal Perera",
//         age: 30
//     }

// ]

// let customerlist=JSON.stringify(customerList);
// console.log(customerList);

// localStorage.setItem("customer",customerlist)
// console.log(JSON.parse(localStorage.getItem("customer")));

let customersList=JSON.parse(localStorage.getItem("customersList")) || [];

function addCustomerOnAction(){
    let customer={
        id : document.getElementById("txtId").value,
        name : document.getElementById("txtName").value,
        age : document.getElementById("txtAge").value,
        adddress: document.getElementById("txtAddress").value
    }
    customersList.push(customer);
    localStorage.setItem("customerList",JSON.stringify(customersList));
   loadCustomerOnAction();
}

function clearCustomerOnAction(){
    customersList=[]
    localStorage.clear();
}

function deleteCustomerOnAction(){
   let id=document.getElementById("txtId").value;

   let index= customersList.findIndex(c=>c.id===id);

   if(index!== -1){
        customersList.splice(index,1);
        localStorage.setItem("customerList",JSON.stringify(customersList));
        loadCustomerOnAction();
    }else{
        alert("Customer not found !");
    }


}

function updateCustomerOnAction(){
    let id=document.getElementById("txtId").value;

    let customer=customersList.find(cus=> cus.id===id);

        if(customer){

            customer.name= document.getElementById("txtName").value;
            customer.age=document.getElementById("txtAge").value;
            customer.adddress=document.getElementById("txtAddress").value;

            localStorage.setItem("customerList",JSON.stringify(customersList));
            loadCustomerOnAction();
        }else{
            alert("custrtomer not found...");
        }

}

function searchCustomerOnAction(){
        let id=document.getElementById("txtId").value;

        let customer=customersList.find(cus=> cus.id===id);

        if(customer){

            document.getElementById("txtName").value=customer.name;
            document.getElementById("txtAge").value=customer.age;
            document.getElementById("txtAddress").value=customer.adddress;
        }else{
            alert("custrtomer not found...");
        }


}
function loadCustomerOnAction(){
    let tblBody="";

    customersList.forEach(customer => {
        tblBody+=`
        <tr>
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.age}</td>
            <td>${customer.adddress}</td>
        
        </tr>
        
        `
    });
    document.getElementById("tblCustomer").innerHTML=tblBody;


}
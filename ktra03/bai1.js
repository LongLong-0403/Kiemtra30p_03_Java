let revernues = [1500,2800,1200,-500,3200]; 
function check(){
    let has = revernues.some(ob =>ob<0); 
    if(has){
        console.log("có đơn hàng âm:true");
        
    }else{
        console.log("có đơn hàng âm:flase");
    }

    let hasAll = revernues.every(ob => ob>500); 
        
        if(hasAll){
            console.log("tất cả lớn hơn 500: true");
        }else{
            console.log("tất cả lớn hơn 500: false");
        }
}
check(); 

function netProfit(){
    let result = revernues.map((ob)=>{
        return ob-ob*(10/100);
    }); 
    console.log(result);
    
}
netProfit(); 
custName="sriram";
itemname="chinapen";
itemprice=90;
itemqty=5;
totalprice=itemprice*itemqty;
discount=10
dicountprice=(discount/100)*totalprice;
totalpricefinal=totalprice-dicountprice;
taxamt=18;
taxfinal=(taxamt/100)*totalpricefinal;
taxfinalamt=totalpricefinal-taxfinal;
console.log(`totalprice is:${totalprice} 
             discountprice is:${dicountprice}
             totalpricefinla is:${totalpricefinal} 
             taxfinal is:${taxfinalamt}`)  
function studentMarks(maths,science,social){
    let total=maths+science+social;
    let avg=total/3;
    console.log(`${total} ${avg}`);
    return {total,avg};
}
let result=studentMarks(50,60,70);
console.log(`total is ${result.total} ${result.avg}`);
console.log(result);
let {total,avg}=studentMarks(50,60,70);
console.log(` total ${total} avg is ${avg}`)
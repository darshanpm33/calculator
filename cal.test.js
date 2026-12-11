function add(a,b)
{
    return a+b;
}

function sub(a,b)
{
    return a-b;
}

function mul(a,b)
{
    return a*b;
}

function div(a,b)
{
    return a/b;
}

function per(a,b)
{
    return (a/b)*100;
}


test("Testing the Addition Function", ()=>{
    expect(add(10,20)).toBe(30);
});


test("Testing the subtraction Function", ()=>{
    expect(sub(20,10)).toBe(10);
});


test("Testing the Multiplication Function", ()=>{
    expect(mul(10,20)).toBe(200);
});


test("Testing the division Function", ()=>{
    expect(div(10,10)).toBe(1);
});



test("Testing the percent Function", ()=>{
    expect(per(250,500)).toBe(50);
});
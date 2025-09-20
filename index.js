function isSubmit(e)
{
    e.preventDefault();
    var price = document.getElementById("price").value;
    var quantity = document.getElementById("quantity").value;

    document.getElementById("result").innerHTML = price*quantity;
    return false;
}
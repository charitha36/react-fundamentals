//import "./ProductCard.css"
function ProductCard(product) {
    const title={
    fontSize:'30px',
    color:'black',
    fontWeight:'bold',
}
const price={
    fontSize:'30px',
    color:'blue',
    fontWeight:'bold',
}
const style1={
    fontSize:'30px',
    fontWeight:'bold',
    color:'green',
}
const style2={
    fontSize:'30px',
    fontWeight:'bold',
    color:'brown',
}
const result={
     fontize:'30px',
    fontWeight:'bold',
    color:'green',
}
const borders={
    margin: '100px',
    padding:'20px',
    borderRadius: '10px',
    borderWidth: '10px',
    border: '10px solid',
}
    return (
        <div className="borders">
            <p className="title">{product.productName}</p>
            <p className="price">{product.price}</p>
            <p>{result==true?"in stock":"out of stock"}</p>

        </div>
    )
}
export default ProductCard;
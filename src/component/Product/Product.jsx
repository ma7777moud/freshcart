
import { Link } from 'react-router-dom';
import UseApi from '../../Hooks/UseApi';

export default function Product() {
  let {data ,isLoading} =UseApi("products");
  if(isLoading){
    return  <div className="flex bg-black justify-center items-center h-screen">
    <span className="loader"></span>
   </div>
  }
  return <>
      <div className="flex flex-wrap">
        {data?.data?.data?.map((product) => {
          let { _id, title, imageCover, price, category, ratingsAverage } = product
          let { name } = category
          return <div key={_id} className="lg:w-2/12 md:w-3/12 sm:w-6/12 w-full px-3 mb-3 ">
            <Link to={`/productDetails/${_id}`}>
            <div className="item group overflow-hidden hover:border hover:border-blue-700 p-2">
              <img src={imageCover} alt={title} className="w-full" />
              <h5 className="text-color">{name}</h5>
              <h2 className="">{title.split(" ").slice(0, 2).join(" ")}</h2>
              <div className="flex justify-between">
                <span>{price}EGP</span>
                <span><i className="fa-solid fa-star text-color">{ratingsAverage}</i></span>
              </div>
              <button className="btn duration-500 translate-y-20 group-hover:translate-y-0">Add To Cart</button>
            </div>
            </Link>
          </div>
        })}
      </div>
  </>
}

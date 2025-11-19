
import Slider from 'react-slick'
import UseApi from '../../Hooks/UseApi'

export default function CategorySlider() {
let {data, isLoading} =UseApi("categories");
 if(isLoading){
  <div className="flex bg-black justify-center items-center h-screen">
    <span className="loader"></span>
   </div>
 }
  return (
    <div className='my-5'>
        <Slider  slidesToShow={6} infinite autoplay speed={500} slidesToScroll={3}>
     {data?.data?.data?.map((category)=>{
        return <div key={category._id}>
            <img src={category.image} className='h-48 w-full' alt="" />
            <h5>{category.name}</h5>
        </div>
     })}
    </Slider>
    </div>
  )
}

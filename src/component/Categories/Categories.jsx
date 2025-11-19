
import UseApi from '../../Hooks/UseApi'

export default function Categories() {
 let {data,isLoading}= UseApi("categories");
 if(isLoading){
  return <div className="flex bg-black justify-center items-center h-screen">
    <span className="loader"></span>
   </div>
}
  return <>
 <div className='flex flex-wrap '>
   {data?.data?.data?.map((category)=>{
        return <div key={category._id} className='w-3/12'>
            <img src={category.image} className='w-full h-60 rounded-xl' alt="" />
            <h5 className='text-center'>{category.name}</h5>
        </div>
     })}
 </div>
  </>
}

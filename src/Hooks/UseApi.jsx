import { useQuery } from '@tanstack/react-query'
import axios from 'axios'


export default function UseApi(endpoint) {
    function getAllApi(){
        return axios.get(`https://ecommerce.routemisr.com/api/v1/${endpoint}`)
    }
    let req =useQuery({
        queryKey:[endpoint],
        queryFn:getAllApi
    })
  return req
}

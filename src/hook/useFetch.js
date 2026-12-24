import axiosPublic from "@/service/axios"
import { useEffect, useState } from "react"

const useFetch = (path) => {

    const [data, setData] = useState([])
    const [error, setError] = useState({})
    const [refetchState , setRefetchState] = useState(false)
    const [loading , setLoading] = useState(true)

    const refetch = () => {
        setRefetchState(!refetchState)
    }


    useEffect(() => {
        setLoading(true)
        axiosPublic.get(path)
        .then(res =>  {
            setData(res.data)
           
        })
        .catch(err => setError(err))
        .finally(() => setLoading(false))
    }, [refetchState])



    return { data, error , loading , refetch }
}

export default useFetch
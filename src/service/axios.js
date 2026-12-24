import axios from "axios";

const axiosPublic = axios.create({
    baseURL : "http://localhost:3001"
})

export default axiosPublic
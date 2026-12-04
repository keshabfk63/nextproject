import axios from "axios"
const axiosClient=axios.create({
    baseURL:process.env.NEXT_PUBLIC_API_URL,
    timeout:30000,
    withCredentials:true,
    timeoutErrorMessage:"server timeout...",
    headers:{
        "Content-Type":"application/json"
    },
    responseType:"json",
})

//interceptors
axiosClient.interceptors.response.use((response)=>response.data,(error)=>{throw error.response? error.response:{code:error.code,message:error.message}})
export default axiosClient;
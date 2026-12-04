"use client"
import { useEffect, useState, type ReactNode } from "react";
import AuthContext from "../context/AuthContext";
import { ICredentials, IUserProfile } from "../types/AuthTypes";
import axiosClient from "../http/apiConfig";

export default function AuthProvider({children}:Readonly<{children:ReactNode}>){
    const [loggedInUser,setLoggedInUser]=useState<IUserProfile|null>(null);
    const [loading,setLoading]=useState<boolean>(true);


    const login= async (data:ICredentials)=>{
        try{
            const response=await axiosClient.post("user/login",data);
            console.log("Login sucessfull",response.data)
            return await getLoggedInUser();
            }catch(exception){
            throw exception;
        }

    };
    const getLoggedInUser=async ():Promise<IUserProfile|void>=>{
        try {
            const response=await axiosClient.get("user/profile") as unknown as {data:IUserProfile};
            console.log(response.data);
            setLoggedInUser(response.data);
            return response.data;
        } catch (exception) {
            setLoggedInUser(null);
            console.log(exception);
            }finally{
                setLoading(false);
            }
    }
    const logout=async ()=>{
        try {
        await axiosClient.post("user/logout");
    } catch (exception) {
        console.log(exception);
    }finally{setLoggedInUser(null)}
    }
    useEffect(()=>{
        getLoggedInUser();
    },[]);

    return(<AuthContext.Provider
    
    value={{
        loggedInUser:loggedInUser,
        login:login,
        getLoggedInUser:getLoggedInUser,
        logout:logout
    }}
    >{!loading && children}</AuthContext.Provider>)
}
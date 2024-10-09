import React from "react";
import axios, { AxiosRequestConfig } from "axios";


enum ServerEvents{

    //IPO
  ONGOING_IPO = "ONGOING_IPO",
  UPCOMING_IPO = "UPCOMING_IPO",
  APPLY_IPO = "APPLY_IPO",


}

enum ServerMethods {
    POST,
    GET,
    PUT,
    DELETE,
  }

interface ServerProps {
    endpoint: string;
    method: ServerMethods;
    body?: object;
    //header?: AxiosRequestConfig<object>;
    header?: { [key: string]: string };
  }

const connectMainWebsite = async (props: ServerProps) => {
    let url = `https://adityatrading.in${props.endpoint}`;
    let data;
    if (props.method == ServerMethods.GET) {
      data = await axios.get(url, props.header);
    } else {
      data = await axios.post(url, props.body, props.header);
    }
  
    console.log(data.status);
  
    if (data.status == 200) {
      let res = data.data;
      console.log(res);
      let isSuccess =
        res.status == "success" || res.type == "success" ? true : false;
      return {
        isSuccess: isSuccess,
        data: res.data ?? res,
        message: res?.message,
      };
    } else {
      return {
        isSuccess: false,
        data: "",
        message: "Server Error",
      };
    }
  };


  const connectXts = async (props: ServerProps) => {
    let url = `https://developers.symphonyfintech.in${props.endpoint}`;
    let data;
    console.log(props.header);
    console.log(url);
    if (props.method == ServerMethods.GET) {
      data = await axios.get(url, props.header);
    } else {
      data = await axios.post(url, props.body, props.header);
    }
  
    console.log(data);
  
    if (data.status == 200) {
      let res = data.data;
  
      let isSuccess =
        res.status == "success" || res.type == "success" ? true : false;
      return {
        isSuccess: isSuccess,
        data: res.data ?? res,
        message: res?.description,
      };
    } else {
      return {
        isSuccess: false,
        data: "",
        message: "Server Error",
      };
    }
  };
  
  const connectServer = async (props: ServerProps) => {
    let url = `https://server.adityatrading.in${props.endpoint}`;
    let data;
    const config = { withCredentials: true }; 
  
    try {
      console.log("Hit link ----- ", url);
      console.log("Received Data --- ", data);
      console.log("get-------");
      console.log(props.endpoint);
  
      if (props.method === ServerMethods.GET) {
        data = await axios.get(url, config);
      } else if (props.method === ServerMethods.POST) {
        data = await axios.post(url, props.body, config);
      } else if (props.method === ServerMethods.PUT) {
        data = await axios.put(url, props.body, config);
      } else if (props.method === ServerMethods.DELETE) {
        data = await axios.delete(url, { ...config, data: props.body });
      }
  
      console.log(url);
      console.log(data);
  
      if (data?.status === 200) {
        let res = data.data;
        let isSuccess =
          res.status === "success" || res.type === "success" ? true : false;
        console.log(isSuccess);
        return {
          isSuccess: isSuccess,
          data: res.data ?? res,
          message: res?.message,
        };
      } else {
        return {
          isSuccess: false,
          data: "",
          message: "Server Error",
        };
      }
    } catch (error) {
      console.error("Error connecting to server:", error);
      return {
        isSuccess: false,
        data: null,
        message: error || "Server Error",
      };
    }
  };


  export const getOngoingIpo = async (
    clientCode: string
  ): Promise<
    { resStatus: number; data: IPOResponse["data"] } | { error: string }
  > => {
    let url = "https://server.adityatrading.in/ipo/ONGOING_IPO/";
  
    try {
      let response = await axios.get(url, { withCredentials: true });
      console.log("Url hit --- ", url);
      console.log("OngoingIPO data Incoming-- ");
      console.log(response.data);
  
      if (response.data && response.data.status === "success") {
        return {
          resStatus: response.status,
          data: response.data.data || [],
        };
      } else {
        console.error(
          "Error in response:",
          response.data.message || "Unknown error"
        );
        return { error: response.data.message || "Unknown error" };
      }
    } catch (e) {
      console.error("Error fetching ongoing IPO:", e);
      return { error: e instanceof Error ? e.message : "An error occurred" };
    }
  };
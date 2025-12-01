
import base_url from "./base_url";
import commonApi from "./commonApi";


export const registerApi = async (data) => {

    return await commonApi(`${base_url}/register`,"POST","", data)

}
export const loginApi = async (data) => {

    return await commonApi(`${base_url}/login`,"POST","",data)
}
export const getUsersApi = async () => {

    return await commonApi(`${base_url}/users`,"GET","")
}


export const addProductApi = async (data) => {
  
    return await commonApi(`${base_url}/addproduct`,"POST","",data)

}
export const getProductApi = async () => {
    

    return await commonApi(`${base_url}/getproduct`,"GET","")

}
export const deleteProductApi = async (id) => {
    

    return await commonApi(`${base_url}/deleteproduct/${id}`,"DELETE","")

}




export const placeOrderApi = async (data) => {
  const header = {
    Authorization: `Bearer ${sessionStorage.getItem("token")}`,
    "Content-Type": "application/json",
  };

  return await commonApi(`${base_url}/placeorder`, "POST", header, data);
};
export const getUserOrderApi = async () => {
     const header = {
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        "Content-Type": "application/json",
    };
    return await commonApi(`${base_url}/getuserorders`,"GET",header)

}
export const deleteOrderApi = async (id) => {
     const header = {
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        "Content-Type": "application/json",
    };
    return await commonApi(`${base_url}/deleteorder/${id}`,"DELETE",header)

}
export const getAllOrderApi = async () => {
     
    return await commonApi(`${base_url}/getallorders`,"GET")

}


export const addtoCartApi = async (data) => {
  return await commonApi(
    `${base_url}/addtocart`,
    "POST",
    {
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      "Content-Type": "application/json",
    },
    data
  );
};

export const reduceCartApi = async (data) => {
  return await commonApi(
    `${base_url}/reducecart`,
    "POST",
    {
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      "Content-Type": "application/json",
    },
    data
  );
};

export const getCartApi = async () => {
  return await commonApi(
    `${base_url}/getcart`,
    "GET",
    {
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      "Content-Type": "application/json",
    }
  );
};

export const deleteCartApi = async (id) => {
  return await commonApi(
    `${base_url}/removeitem/${id}`,
    "DELETE",
    {
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      "Content-Type": "application/json",
    }
  );
};


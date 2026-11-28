const { expect } = require('@playwright/test')
class APIUtils
{

    constructor(apiContext,loginPayload){
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }


    async getToken(){
        const loginResponse = await this.apiContext.post('https://www.rahulshettyacademy.com/api/ecom/auth/login',
        {
            data: this.loginPayload
        });
        expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log('This is the token: /n'+token);
        return token;
    }


    async createOrder(orderPayload){
        let response = {};
        response.token = await this.getToken();
        const orderResponse = await this.apiContext.post('https://www.rahulshettyacademy.com/api/ecom/order/create-order',
        {
            data: orderPayload,
            headers: {
                    'Authorization' :  response.token,
                    'Content-Type' : 'application/json'
            }
        });
        const orderResponseJson = await orderResponse.json();
        const orderId = orderResponseJson.orders[0];
        response.orderId = orderId;
        console.log('This is the order: '+orderId);
        return response;
    }


}

module.exports = {APIUtils}


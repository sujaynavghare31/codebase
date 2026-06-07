import {test,expect, request}  from '@playwright/test'


test('get api testing', async() =>{

    const c = await request.newContext();

    const response = await c.get('https://fake-json-api.mock.beeceptor.com/users/2')

    const staus2 = await response.status()
    console.log(await response.json())
    //console.log(" status codeeee is", await response.status() )
    expect(staus2).toBe(200)

})

test.only('post_api_check' , async() =>
{

    // const p = await request.newContext();

    // const response2 = await p.post("https://dummy.restapiexample.com/api/v1/create",
    //     {
    //     form :
    //     {
    //         "name":"sujay","salary":"3500000","age":"29"
    //     }
    //     }
    //     )

    //    // console.log(await response2.json())

    //    const responseBody = await response2.json();
    //     const userId = responseBody.data.id;

      console.log("*****************************************")

            const d = await request.newContext();

    const response1 = await d.get('https://dummy.restapiexample.com/api/v1/employee/7551')
    const rawBody = await response1.text();
    const staus2 = await response1.status()
    console.log(await rawBody)
    //console.log(" status codeeee is", await response.status() )
   // expect(staus2).toBe(200)
})
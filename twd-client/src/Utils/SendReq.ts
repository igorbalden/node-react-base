
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function sendReq(reqUrl: string, reqMethod: string, reqData: string): Promise<any> {
  
  return await fetch(reqUrl, {
    method: reqMethod,
    mode: 'cors',
    headers: {
      'Content-Type': 'application/json'
    },
    body: reqData
  })
  .then((res) => {
    return res.json();
  })
}

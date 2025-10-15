const client = require('./client')

async function init() {
    // await client.set("msg:6","hello this is new World")
    // await client.expire("msg:6",20)
    
    const res = await client.get("msg:3");
    console.log('res->', res);
}
init();

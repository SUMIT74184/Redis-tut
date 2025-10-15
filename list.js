const client = require('./client')


async function init(){
    const result=await client.lpush('messages',"new_era")
    console.log('result->',result);
}
init()
import clientPromise from "@/lib/mongodb";

export async function POST(req) {
    const body = await req.json();
    const client=  await clientPromise;
    const db = client.db("shortly");
    const collection =db.collection("url");


    //checl if the url already exists 
   const doc=await collection.findOne({shorturl:body.shorturl})
   if(doc){
    return  Response.json({ success: false, error:true, message: "Short URL already exists" })
   }

    const result= await collection.insertOne({
        url:body.url,
        shorturl:body.shorturl
    })

    return  Response.json({ success: true, error:false, message: "URL saved successfully" })
}